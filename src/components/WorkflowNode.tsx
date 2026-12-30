"use client";

import React from "react";
import { Handle, Position, useReactFlow, type NodeProps, type Node } from "@xyflow/react";
import {
  Bell,
  Bot,
  Check,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  FormInput,
  Loader2,
  Mail,
  Sparkles,
  Tags,
  Users,
  X,
} from "lucide-react";
import type { FlowNodeData } from "@/data/workflowTemplates";

const BLOCK_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  email: Mail,
  form: FormInput,
  invoice: FileText,
  read: Bot,
  classify: Tags,
  summarize: Sparkles,
  crm: Users,
  sheet: FileSpreadsheet,
  notify: Bell,
  approve: CheckCircle2,
};

const CATEGORY_LABEL: Record<FlowNodeData["category"], string> = {
  trigger: "Trigger",
  ai: "AI Step",
  action: "Action",
};

export function WorkflowNode({ id, data, selected }: NodeProps<Node<FlowNodeData>>) {
  const { deleteElements } = useReactFlow();
  const Icon = BLOCK_ICONS[data.blockKey] ?? Sparkles;
  const status = data.status ?? "idle";

  const isRunning = status === "running";
  const isDone = status === "done";
  const isWaiting = status === "waiting";

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    void deleteElements({ nodes: [{ id }] });
  };

  return (
    <div
      className={`group relative min-w-[164px] rounded-2xl border bg-white px-3.5 py-3 transition-all duration-200 ${
        isRunning
          ? "scale-[1.03] border-[#159B68] shadow-[0_0_0_4px_rgba(21,155,104,0.18),0_16px_32px_-12px_rgba(21,155,104,0.45)]"
          : isDone
          ? "border-[#159B68]/75 shadow-[0_10px_24px_-14px_rgba(21,155,104,0.28)]"
          : selected
          ? "border-[#159B68] shadow-[0_12px_28px_-14px_rgba(23,34,28,0.2)]"
          : "border-[#E7ECE9] shadow-[0_8px_22px_-14px_rgba(23,34,28,0.14)] hover:border-[#159B68]/45"
      }`}
    >
      {/* Input Handle (all blocks except triggers can also receive, keep on all for flexible connecting) */}
      <Handle
        type="target"
        position={Position.Left}
        aria-label={`Connect into ${data.label}`}
        className="!h-3 !w-3 !border-2 !border-white !bg-[#159B68]"
      />

      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
              isRunning || isDone
                ? "bg-[#159B68] text-white"
                : data.category === "ai"
                ? "bg-[#17221C] text-[#B9E8D1]"
                : "bg-[#B9E8D1]/45 text-[#159B68]"
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[10px] font-semibold tracking-wider text-[#65736B] uppercase">
              {CATEGORY_LABEL[data.category]}
            </p>
            <p className="font-heading text-[13.5px] leading-tight font-bold text-[#17221C]">
              {data.label}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDelete}
          aria-label={`Delete ${data.label} block`}
          className="flex h-5 w-5 items-center justify-center rounded-full text-[#65736B] opacity-70 transition-colors hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"
        >
          <X className="h-3 w-3" />
        </button>
      </div>

      {/* Live Execution Status Badge */}
      <div className="mt-2.5 flex items-center justify-between border-t border-[#E7ECE9] pt-2 text-[11px]">
        <span className="text-[#65736B]">{data.shortHint}</span>
        {isWaiting && (
          <span className="rounded-full bg-[#F5F8F6] px-2 py-0.5 text-[10px] font-semibold text-[#65736B]">
            Waiting
          </span>
        )}
        {isRunning && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#159B68]/15 px-2 py-0.5 text-[10px] font-semibold text-[#159B68]">
            <Loader2 className="h-2.5 w-2.5 animate-spin" />
            Running
          </span>
        )}
        {isDone && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#B9E8D1]/65 px-2 py-0.5 text-[10px] font-semibold text-[#17221C]">
            <Check className="h-2.5 w-2.5 text-[#159B68]" />
            Done
          </span>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        aria-label={`Connect from ${data.label}`}
        className="!h-3 !w-3 !border-2 !border-white !bg-[#159B68]"
      />
    </div>
  );
}
