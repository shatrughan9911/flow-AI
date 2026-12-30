import type { Edge, Node } from "@xyflow/react";

export type BlockCategory = "trigger" | "ai" | "action";
export type BlockStatus = "idle" | "waiting" | "running" | "done";

export interface BlockDefinition {
  key: string;
  category: BlockCategory;
  label: string;
  shortHint: string;
}

export interface FlowNodeData extends Record<string, unknown> {
  label: string;
  category: BlockCategory;
  blockKey: string;
  shortHint: string;
  status: BlockStatus;
}

export const BLOCK_CATALOG: BlockDefinition[] = [
  // Triggers
  { key: "email", category: "trigger", label: "Email", shortHint: "Inbox trigger" },
  { key: "form", category: "trigger", label: "Form", shortHint: "Web intake" },
  { key: "invoice", category: "trigger", label: "Invoice", shortHint: "PDF arrival" },

  // AI Steps
  { key: "read", category: "ai", label: "Read", shortHint: "Extract fields" },
  { key: "classify", category: "ai", label: "Classify", shortHint: "Detect intent" },
  { key: "summarize", category: "ai", label: "Summarize", shortHint: "Draft brief" },

  // Actions
  { key: "crm", category: "action", label: "CRM", shortHint: "Sync record" },
  { key: "sheet", category: "action", label: "Sheet", shortHint: "Update row" },
  { key: "notify", category: "action", label: "Notify", shortHint: "Alert team" },
  { key: "approve", category: "action", label: "Approve", shortHint: "Route sign-off" },
];

export interface WorkflowTemplate {
  id: string;
  name: string;
  serviceMatch: string;
  nodes: Node<FlowNodeData>[];
  edges: Edge[];
}

export const WORKFLOW_TEMPLATES: WorkflowTemplate[] = [
  {
    id: "invoice-processing",
    name: "Invoice processing",
    serviceMatch: "HR, Payroll & Finance Automation",
    nodes: [
      {
        id: "inv-1",
        type: "flowNode",
        position: { x: 20, y: 90 },
        data: {
          label: "Invoice",
          category: "trigger",
          blockKey: "invoice",
          shortHint: "PDF arrival",
          status: "idle",
        },
      },
      {
        id: "inv-2",
        type: "flowNode",
        position: { x: 230, y: 90 },
        data: {
          label: "Read",
          category: "ai",
          blockKey: "read",
          shortHint: "Extract fields",
          status: "idle",
        },
      },
      {
        id: "inv-3",
        type: "flowNode",
        position: { x: 440, y: 25 },
        data: {
          label: "Sheet",
          category: "action",
          blockKey: "sheet",
          shortHint: "Update row",
          status: "idle",
        },
      },
      {
        id: "inv-4",
        type: "flowNode",
        position: { x: 440, y: 155 },
        data: {
          label: "Approve",
          category: "action",
          blockKey: "approve",
          shortHint: "Route sign-off",
          status: "idle",
        },
      },
    ],
    edges: [
      { id: "e-inv-1-2", source: "inv-1", target: "inv-2", type: "circuit" },
      { id: "e-inv-2-3", source: "inv-2", target: "inv-3", type: "circuit" },
      { id: "e-inv-2-4", source: "inv-2", target: "inv-4", type: "circuit" },
    ],
  },
  {
    id: "lead-follow-up",
    name: "Lead follow-up",
    serviceMatch: "CRM & Business Management",
    nodes: [
      {
        id: "lead-1",
        type: "flowNode",
        position: { x: 20, y: 90 },
        data: {
          label: "Form",
          category: "trigger",
          blockKey: "form",
          shortHint: "Web intake",
          status: "idle",
        },
      },
      {
        id: "lead-2",
        type: "flowNode",
        position: { x: 230, y: 90 },
        data: {
          label: "Classify",
          category: "ai",
          blockKey: "classify",
          shortHint: "Detect intent",
          status: "idle",
        },
      },
      {
        id: "lead-3",
        type: "flowNode",
        position: { x: 440, y: 25 },
        data: {
          label: "CRM",
          category: "action",
          blockKey: "crm",
          shortHint: "Sync record",
          status: "idle",
        },
      },
      {
        id: "lead-4",
        type: "flowNode",
        position: { x: 440, y: 155 },
        data: {
          label: "Notify",
          category: "action",
          blockKey: "notify",
          shortHint: "Alert team",
          status: "idle",
        },
      },
    ],
    edges: [
      { id: "e-lead-1-2", source: "lead-1", target: "lead-2", type: "circuit" },
      { id: "e-lead-2-3", source: "lead-2", target: "lead-3", type: "circuit" },
      { id: "e-lead-2-4", source: "lead-2", target: "lead-4", type: "circuit" },
    ],
  },
  {
    id: "support-tickets",
    name: "Support tickets",
    serviceMatch: "AI & Intelligent Automation",
    nodes: [
      {
        id: "sup-1",
        type: "flowNode",
        position: { x: 20, y: 90 },
        data: {
          label: "Email",
          category: "trigger",
          blockKey: "email",
          shortHint: "Inbox trigger",
          status: "idle",
        },
      },
      {
        id: "sup-2",
        type: "flowNode",
        position: { x: 220, y: 90 },
        data: {
          label: "Summarize",
          category: "ai",
          blockKey: "summarize",
          shortHint: "Draft brief",
          status: "idle",
        },
      },
      {
        id: "sup-3",
        type: "flowNode",
        position: { x: 420, y: 25 },
        data: {
          label: "CRM",
          category: "action",
          blockKey: "crm",
          shortHint: "Sync record",
          status: "idle",
        },
      },
      {
        id: "sup-4",
        type: "flowNode",
        position: { x: 420, y: 155 },
        data: {
          label: "Notify",
          category: "action",
          blockKey: "notify",
          shortHint: "Alert team",
          status: "idle",
        },
      },
    ],
    edges: [
      { id: "e-sup-1-2", source: "sup-1", target: "sup-2", type: "circuit" },
      { id: "e-sup-2-3", source: "sup-2", target: "sup-3", type: "circuit" },
      { id: "e-sup-2-4", source: "sup-2", target: "sup-4", type: "circuit" },
    ],
  },
];
