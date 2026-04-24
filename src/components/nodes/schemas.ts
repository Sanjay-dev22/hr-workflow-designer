import type {
  WorkflowNodeType,
  WorkflowNodeData,
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
} from "@/types/workflow";

export interface NodeSchema {
  type: WorkflowNodeType;
  label: string;
  description: string;
  colorVar: string;
  createDefaultData: () => WorkflowNodeData;
  validate: (data: WorkflowNodeData) => string[];
}

const startDef: NodeSchema = {
  type: "start",
  label: "Start",
  description: "Workflow entry point",
  colorVar: "--node-start",
  createDefaultData: (): StartNodeData => ({ title: "Start", metadata: [] }),
  validate: (data) => {
    const d = data as StartNodeData;
    return d.title?.trim() ? [] : ["Title is required"];
  },
};

const taskDef: NodeSchema = {
  type: "task",
  label: "Task",
  description: "Manual task assignment",
  colorVar: "--node-task",
  createDefaultData: (): TaskNodeData => ({
    title: "New Task",
    description: "",
    assignee: "",
    dueDate: "",
    customFields: [],
  }),
  validate: (data) => {
    const d = data as TaskNodeData;
    const errors: string[] = [];
    if (!d.title?.trim()) errors.push("Title is required");
    return errors;
  },
};

const approvalDef: NodeSchema = {
  type: "approval",
  label: "Approval",
  description: "Requires sign-off",
  colorVar: "--node-approval",
  createDefaultData: (): ApprovalNodeData => ({
    title: "Approval",
    approverRole: "manager",
    autoApproveThreshold: 0,
  }),
  validate: (data) => {
    const d = data as ApprovalNodeData;
    const errors: string[] = [];
    if (!d.title?.trim()) errors.push("Title is required");
    if (!d.approverRole?.trim()) errors.push("Approver role is required");
    return errors;
  },
};

const automatedDef: NodeSchema = {
  type: "automated",
  label: "Automated",
  description: "Runs an automation",
  colorVar: "--node-automated",
  createDefaultData: (): AutomatedNodeData => ({
    title: "Automation",
    actionId: "",
    parameters: {},
  }),
  validate: (data) => {
    const d = data as AutomatedNodeData;
    const errors: string[] = [];
    if (!d.title?.trim()) errors.push("Title is required");
    if (!d.actionId) errors.push("Action must be selected");
    return errors;
  },
};

const endDef: NodeSchema = {
  type: "end",
  label: "End",
  description: "Workflow completion",
  colorVar: "--node-end",
  createDefaultData: (): EndNodeData => ({
    title: "End",
    endMessage: "Workflow complete",
    summary: true,
  }),
  validate: (data) => {
    const d = data as EndNodeData;
    return d.title?.trim() ? [] : ["Title is required"];
  },
};

export const NODE_SCHEMAS: Record<WorkflowNodeType, NodeSchema> = {
  start: startDef,
  task: taskDef,
  approval: approvalDef,
  automated: automatedDef,
  end: endDef,
};

export const NODE_SCHEMAS_LIST: NodeSchema[] = [
  startDef,
  taskDef,
  approvalDef,
  automatedDef,
  endDef,
];
