import type { ComponentType } from "react";
import type { NodeProps } from "@xyflow/react";
import type { WorkflowNodeType } from "@/types/workflow";
import { StartNode } from "./StartNode";
import { TaskNode } from "./TaskNode";
import { ApprovalNode } from "./ApprovalNode";
import { AutomatedNode } from "./AutomatedNode";
import { EndNode } from "./EndNode";
import { NODE_SCHEMAS, NODE_SCHEMAS_LIST, type NodeSchema } from "./schemas";

export type NodeDefinition = NodeSchema & {
  component: ComponentType<NodeProps>;
};

const COMPONENTS: Record<WorkflowNodeType, ComponentType<NodeProps>> = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};

export const NODE_REGISTRY: Record<WorkflowNodeType, NodeDefinition> = Object.fromEntries(
  (Object.keys(NODE_SCHEMAS) as WorkflowNodeType[]).map((key) => [
    key,
    { ...NODE_SCHEMAS[key], component: COMPONENTS[key] },
  ]),
) as Record<WorkflowNodeType, NodeDefinition>;

export const NODE_TYPES_LIST: NodeDefinition[] = NODE_SCHEMAS_LIST.map((s) => ({
  ...s,
  component: COMPONENTS[s.type],
}));

export const reactFlowNodeTypes = COMPONENTS;
