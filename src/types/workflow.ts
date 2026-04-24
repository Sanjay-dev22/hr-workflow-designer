import type { Node, Edge } from "@xyflow/react";

export type WorkflowNodeType = "start" | "task" | "approval" | "automated" | "end";

export interface KeyValue {
  id: string;
  key: string;
  value: string;
}

export interface StartNodeData extends Record<string, unknown> {
  title: string;
  metadata: KeyValue[];
}

export interface TaskNodeData extends Record<string, unknown> {
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: KeyValue[];
}

export interface ApprovalNodeData extends Record<string, unknown> {
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
}

export interface AutomatedNodeData extends Record<string, unknown> {
  title: string;
  actionId: string;
  parameters: Record<string, string>;
}

export interface EndNodeData extends Record<string, unknown> {
  title: string;
  endMessage: string;
  summary: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;

export type WorkflowNode = Node<WorkflowNodeData> & { type: WorkflowNodeType };
export type WorkflowEdge = Edge;

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationStep {
  nodeId: string;
  nodeType: WorkflowNodeType;
  title: string;
  status: "success" | "warning" | "error";
  message: string;
  timestamp: number;
}

export interface SimulationResult {
  ok: boolean;
  steps: SimulationStep[];
  errors: string[];
}

export interface ValidationIssue {
  level: "error" | "warning";
  nodeId?: string;
  message: string;
}

export interface WorkflowExport {
  version: 1;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  exportedAt: string;
}
