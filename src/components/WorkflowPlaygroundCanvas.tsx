"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "@xyflow/react/dist/style.css";
import {
  addEdge,
  Background,
  Controls,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Connection,
  type Edge,
  type Node,
} from "@xyflow/react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Play, Plus, RotateCcw, Sparkles } from "lucide-react";
import {
  BLOCK_CATALOG,
  WORKFLOW_TEMPLATES,
  type BlockCategory,
  type BlockDefinition,
  type BlockStatus,
  type FlowNodeData,
} from "@/data/workflowTemplates";
import { WorkflowNode } from "./WorkflowNode";
import { CircuitEdge } from "./CircuitEdge";

interface WorkflowPlaygroundCanvasProps {
  inView: boolean;
  onBuildForMe: (summary: string, suggestedService: string) => void;
}

const NODE_TYPES = { flowNode: WorkflowNode };
const EDGE_TYPES = { circuit: CircuitEdge };

const CATEGORY_BADGE_STYLES: Record<BlockCategory, string> = {
  trigger: "border-[#B9E8D1] bg-[#B9E8D1]/25 text-[#17221C]",
  ai: "border-[#17221C]/20 bg-[#17221C] text-[#B9E8D1]",
  action: "border-[#E7ECE9] bg-[#F5F8F6] text-[#159B68]",
};

function PlaygroundInner({
  inView,
  onBuildForMe,
}: WorkflowPlaygroundCanvasProps) {
  const prefersReduced = useReducedMotion();
  const [activeTemplateId, setActiveTemplateId] = useState<string>(
    WORKFLOW_TEMPLATES[0].id
  );
  const [nodes, setNodes, onNodesChange] = useNodesState<Node<FlowNodeData>>(
    WORKFLOW_TEMPLATES[0].nodes
  );
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(
    WORKFLOW_TEMPLATES[0].edges
  );
  const [isRunning, setIsRunning] = useState(false);
  const [runMessage, setRunMessage] = useState<string>(
    "Ready. Drag or tap blocks, or click Run."
  );

  const timersRef = useRef<number[]>([]);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition, fitView } = useReactFlow();

  useEffect(() => {
    const el = canvasWrapperRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      window.requestAnimationFrame(() => {
        void fitView({ padding: 0.22, duration: 0 });
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [fitView]);

  const clearRunTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearRunTimers();
  }, [clearRunTimers]);

  // Pause simulation cleanly if scrolled off screen
  useEffect(() => {
    if (!inView && isRunning) {
      clearRunTimers();
      setIsRunning(false);
    }
  }, [inView, isRunning, clearRunTimers]);

  const applyTemplate = useCallback(
    (templateId: string) => {
      clearRunTimers();
      setIsRunning(false);
      const tpl =
        WORKFLOW_TEMPLATES.find((t) => t.id === templateId) ??
        WORKFLOW_TEMPLATES[0];
      setActiveTemplateId(tpl.id);
      setNodes(tpl.nodes.map((n) => ({ ...n, data: { ...n.data, status: "idle" } })));
      setEdges(tpl.edges.map((e) => ({ ...e, data: { active: false } })));
      setRunMessage(`Loaded "${tpl.name}" template.`);
      window.requestAnimationFrame(() => {
        void fitView({ padding: 0.25, duration: prefersReduced ? 0 : 280 });
      });
    },
    [clearRunTimers, fitView, prefersReduced, setEdges, setNodes]
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) =>
        addEdge(
          {
            ...connection,
            type: "circuit",
            data: { active: false },
          },
          eds
        )
      );
    },
    [setEdges]
  );

  const addBlock = useCallback(
    (block: BlockDefinition, position?: { x: number; y: number }) => {
      clearRunTimers();
      setIsRunning(false);

      const id = `node-${block.key}-${Date.now().toString(36).slice(-4)}`;
      const maxY =
        nodes.length > 0
          ? Math.max(...nodes.map((n) => n.position.y))
          : 0;
      const columnOffset = (nodes.length % 2) * 210;
      const autoPos = {
        x: 60 + columnOffset,
        y: nodes.length > 0 ? maxY + 125 : 60,
      };

      const newNode: Node<FlowNodeData> = {
        id,
        type: "flowNode",
        position: position ?? autoPos,
        data: {
          label: block.label,
          category: block.category,
          blockKey: block.key,
          shortHint: block.shortHint,
          status: "idle",
        },
      };

      setNodes((nds) => [...nds, newNode]);
      setRunMessage(`Added "${block.label}" block. Connect handles to link steps.`);
      window.requestAnimationFrame(() => {
        void fitView({ padding: 0.22, duration: prefersReduced ? 0 : 240 });
      });
    },
    [clearRunTimers, fitView, nodes, prefersReduced, setNodes]
  );

  const onDragStart = (e: React.DragEvent, block: BlockDefinition) => {
    e.dataTransfer.setData("application/flow-block", JSON.stringify(block));
    e.dataTransfer.effectAllowed = "move";
  };

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const raw = e.dataTransfer.getData("application/flow-block");
      if (!raw) return;
      try {
        const block = JSON.parse(raw) as BlockDefinition;
        const pos = screenToFlowPosition({ x: e.clientX, y: e.clientY });
        addBlock(block, pos);
      } catch {
        // Ignore invalid drag payload
      }
    },
    [addBlock, screenToFlowPosition]
  );

  const handleRunSimulation = () => {
    if (nodes.length === 0) {
      setRunMessage("Add at least one block to run the simulation.");
      return;
    }

    clearRunTimers();
    setIsRunning(true);
    setRunMessage("Running simulation...");

    // Compute execution waves via topological BFS starting from root/trigger nodes
    const incomingCount = new Map<string, number>();
    const adj = new Map<string, string[]>();
    nodes.forEach((n) => {
      incomingCount.set(n.id, 0);
      adj.set(n.id, []);
    });
    edges.forEach((e) => {
      if (incomingCount.has(e.target) && adj.has(e.source)) {
        incomingCount.set(e.target, (incomingCount.get(e.target) ?? 0) + 1);
        adj.get(e.source)!.push(e.target);
      }
    });

    const waves: string[][] = [];
    const visited = new Set<string>();
    // Start from trigger nodes (or root nodes if no trigger is present)
    const triggerRoots = nodes
      .filter((n) => n.data.category === "trigger" && (incomingCount.get(n.id) ?? 0) === 0)
      .map((n) => n.id);
    let frontier =
      triggerRoots.length > 0
        ? triggerRoots
        : nodes
            .filter((n) => (incomingCount.get(n.id) ?? 0) === 0)
            .map((n) => n.id);

    if (frontier.length === 0) {
      frontier = [nodes[0].id];
    }

    while (frontier.length > 0) {
      waves.push(frontier);
      frontier.forEach((id) => visited.add(id));
      const nextSet = new Set<string>();
      frontier.forEach((id) => {
        (adj.get(id) ?? []).forEach((targetId) => {
          if (!visited.has(targetId)) {
            nextSet.add(targetId);
          }
        });
      });
      frontier = Array.from(nextSet);
    }

    const unlinkedCount = nodes.filter((n) => !visited.has(n.id)).length;

    const setStatuses = (
      statusMap: Record<string, BlockStatus>,
      activeEdgeIds: Set<string>
    ) => {
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          data: {
            ...n.data,
            status: statusMap[n.id] ?? n.data.status,
          },
        }))
      );
      setEdges((eds) =>
        eds.map((e) => ({
          ...e,
          data: {
            active: activeEdgeIds.has(e.id),
            reducedMotion: Boolean(prefersReduced),
          },
        }))
      );
    };

    // Initialize all nodes to waiting
    const initialStatuses: Record<string, BlockStatus> = {};
    nodes.forEach((n) => {
      initialStatuses[n.id] = "waiting";
    });
    setStatuses(initialStatuses, new Set());

    const stepMs = prefersReduced ? 120 : 680;
    const completed = new Set<string>();

    waves.forEach((waveIds, waveIdx) => {
      const startTimer = window.setTimeout(() => {
        const nextStatus: Record<string, BlockStatus> = {};
        nodes.forEach((n) => {
          if (completed.has(n.id)) nextStatus[n.id] = "done";
          else if (waveIds.includes(n.id)) nextStatus[n.id] = "running";
          else nextStatus[n.id] = "waiting";
        });

        const activeEdges = new Set<string>();
        edges.forEach((e) => {
          if (waveIds.includes(e.source) || waveIds.includes(e.target)) {
            if (completed.has(e.source) || waveIds.includes(e.source)) {
              activeEdges.add(e.id);
            }
          }
        });

        setStatuses(nextStatus, activeEdges);
        const names = waveIds
          .map((id) => nodes.find((n) => n.id === id)?.data.label)
          .filter(Boolean)
          .join(", ");
        setRunMessage(`Executing: ${names}...`);
      }, waveIdx * stepMs);

      const doneTimer = window.setTimeout(() => {
        waveIds.forEach((id) => completed.add(id));
        const doneStatus: Record<string, BlockStatus> = {};
        nodes.forEach((n) => {
          doneStatus[n.id] = completed.has(n.id) ? "done" : "waiting";
        });
        const isLast = waveIdx === waves.length - 1;
        setStatuses(doneStatus, new Set());
        if (isLast) {
          setIsRunning(false);
          setRunMessage(
            unlinkedCount > 0
              ? `Connected path complete (${unlinkedCount} unlinked block${
                  unlinkedCount > 1 ? "s" : ""
                } skipped).`
              : "Simulation complete. All connected steps verified."
          );
        }
      }, (waveIdx + 1) * stepMs);

      timersRef.current.push(startTimer, doneTimer);
    });
  };

  const handleBuildForMe = () => {
    const template = WORKFLOW_TEMPLATES.find((t) => t.id === activeTemplateId);
    const nodeNames = new Map(nodes.map((n) => [n.id, `${n.data.label} (${n.data.category})`]));
    const stepsText = nodes
      .map((n) => `${n.data.label} [${n.data.category.toUpperCase()}]`)
      .join(" -> ");
    const connectionsText =
      edges.length > 0
        ? edges
            .map(
              (e) =>
                `${nodeNames.get(e.source) ?? e.source} -> ${
                  nodeNames.get(e.target) ?? e.target
                }`
            )
            .join("; ")
        : "No explicit links yet";

    const summary = `Custom Workflow Request (from Demo Playground):\nBlocks: ${stepsText || "None"}\nConnections: ${connectionsText}`;
    onBuildForMe(summary, template?.serviceMatch ?? "Office & Business Process Automation");
  };

  const groupedCatalog = useMemo(() => {
    return {
      trigger: BLOCK_CATALOG.filter((b) => b.category === "trigger"),
      ai: BLOCK_CATALOG.filter((b) => b.category === "ai"),
      action: BLOCK_CATALOG.filter((b) => b.category === "action"),
    };
  }, []);

  return (
    <div className="overflow-hidden rounded-[2rem] border border-[#E7ECE9] bg-white shadow-[0_26px_60px_-28px_rgba(23,34,28,0.14)]">
      {/* Top Toolbar: Templates + Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7ECE9] bg-[#F5F8F6]/75 px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] font-semibold tracking-[0.12em] text-[#65736B] uppercase">
            Templates:
          </span>
          {WORKFLOW_TEMPLATES.map((tpl) => {
            const active = tpl.id === activeTemplateId;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => applyTemplate(tpl.id)}
                className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-all ${
                  active
                    ? "border-[#159B68] bg-[#159B68] text-white shadow-[0_6px_14px_-6px_rgba(21,155,104,0.55)]"
                    : "border-[#E7ECE9] bg-white text-[#17221C] hover:border-[#159B68]/45"
                }`}
              >
                {tpl.name}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRunSimulation}
            disabled={isRunning}
            className="inline-flex items-center gap-2 rounded-full bg-[#159B68] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(21,155,104,0.55)] transition-all hover:bg-[#118257] disabled:opacity-65"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>{isRunning ? "Running..." : "Run"}</span>
          </button>

          <button
            type="button"
            onClick={() => applyTemplate(activeTemplateId)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E7ECE9] bg-white px-4 py-2 text-[13px] font-semibold text-[#17221C] transition-colors hover:border-[#159B68]/45 hover:bg-[#F5F8F6]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#65736B]" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleBuildForMe}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#17221C] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#159B68]"
          >
            <span>Build this for me</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Split: Block Palette + @xyflow/react Canvas */}
      <div className="grid lg:grid-cols-12">
        {/* Left/Top Palette */}
        <aside
          aria-label="Workflow block palette"
          className="border-b border-[#E7ECE9] bg-[#F5F8F6]/45 p-4 lg:col-span-4 lg:border-r lg:border-b-0 sm:p-5"
        >
          <div className="flex items-center justify-between">
            <p className="font-heading text-[13px] font-bold text-[#17221C]">
              Drag or Tap Blocks
            </p>
            <span className="text-[11px] font-medium text-[#65736B]">
              {nodes.length} blocks • {edges.length} links
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {(
              [
                ["trigger", "Trigger"],
                ["ai", "AI Step"],
                ["action", "Action"],
              ] as const
            ).map(([cat, title]) => (
              <div key={cat}>
                <p className="text-[10.5px] font-semibold tracking-[0.12em] text-[#65736B] uppercase">
                  {title}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {groupedCatalog[cat].map((block) => (
                    <button
                      key={block.key}
                      type="button"
                      draggable
                      onDragStart={(e) => onDragStart(e, block)}
                      onClick={() => addBlock(block)}
                      aria-label={`Add ${block.label} ${title} block`}
                      className={`inline-flex cursor-grab items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[12.5px] font-semibold transition-all active:cursor-grabbing hover:-translate-y-0.5 ${CATEGORY_BADGE_STYLES[cat]}`}
                    >
                      <Plus className="h-3 w-3 opacity-75" />
                      <span>{block.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Live Status Readout */}
          <div
            role="status"
            aria-live="polite"
            className="mt-5 rounded-2xl border border-[#E7ECE9] bg-white px-3.5 py-3 text-[12px] text-[#17221C]"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#159B68]" />
              <span className="font-medium">{runMessage}</span>
            </div>
          </div>
        </aside>

        {/* Right Interactive @xyflow/react Canvas */}
        <div
          ref={canvasWrapperRef}
          className="relative h-[380px] w-full bg-[#FFFFFF] sm:h-[420px] lg:col-span-8"
          onDragOver={onDragOver}
          onDrop={onDrop}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={NODE_TYPES}
            edgeTypes={EDGE_TYPES}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
            fitViewOptions={{ padding: 0.22 }}
            deleteKeyCode={["Backspace", "Delete"]}
            proOptions={{ hideAttribution: true }}
            minZoom={0.32}
            maxZoom={1.5}
          >
            <Background gap={24} size={1} color="#E7ECE9" />
            <Controls showInteractive={false} />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}

export default function WorkflowPlaygroundCanvas(
  props: WorkflowPlaygroundCanvasProps
) {
  return (
    <ReactFlowProvider>
      <PlaygroundInner {...props} />
    </ReactFlowProvider>
  );
}
