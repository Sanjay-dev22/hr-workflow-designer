import { create } from "zustand";
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  type NodeChange,
  type EdgeChange,
  type Connection,
  type XYPosition,
} from "@xyflow/react";
import type {
  WorkflowNode,
  WorkflowEdge,
  WorkflowNodeType,
  WorkflowNodeData,
} from "@/types/workflow";
import { NODE_SCHEMAS } from "@/components/nodes/schemas";

interface HistorySnapshot {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

interface WorkflowState {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodeId: string | null;
  past: HistorySnapshot[];
  future: HistorySnapshot[];

  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (type: WorkflowNodeType, position: XYPosition) => void;
  updateNodeData: (id: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (id: string) => void;
  setSelectedNode: (id: string | null) => void;
  undo: () => void;
  redo: () => void;
  loadWorkflow: (nodes: WorkflowNode[], edges: WorkflowEdge[]) => void;
  reset: () => void;
}

const MAX_HISTORY = 50;

const initialNodes: WorkflowNode[] = [
  {
    id: "start-1",
    type: "start",
    position: { x: 250, y: 60 },
    data: NODE_SCHEMAS.start.createDefaultData(),
  },
];

function pushHistory(state: WorkflowState): Pick<WorkflowState, "past" | "future"> {
  const snapshot: HistorySnapshot = { nodes: state.nodes, edges: state.edges };
  const past = [...state.past, snapshot].slice(-MAX_HISTORY);
  return { past, future: [] };
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: initialNodes,
  edges: [],
  selectedNodeId: null,
  past: [],
  future: [],

  onNodesChange: (changes) => {
    // Track structural changes (add/remove) for history; ignore drag/dim
    const structural = changes.some((c) => c.type === "remove" || c.type === "add");
    set((state) => ({
      ...(structural ? pushHistory(state) : {}),
      nodes: applyNodeChanges(changes, state.nodes) as WorkflowNode[],
      selectedNodeId: changes.some(
        (c) => c.type === "remove" && c.id === state.selectedNodeId,
      )
        ? null
        : state.selectedNodeId,
    }));
  },

  onEdgesChange: (changes) => {
    const structural = changes.some((c) => c.type === "remove" || c.type === "add");
    set((state) => ({
      ...(structural ? pushHistory(state) : {}),
      edges: applyEdgeChanges(changes, state.edges),
    }));
  },

  onConnect: (connection) => {
    set((state) => ({
      ...pushHistory(state),
      edges: addEdge({ ...connection, animated: true }, state.edges),
    }));
  },

  addNode: (type, position) => {
    const def = NODE_SCHEMAS[type];
    const id = `${type}-${Date.now()}`;
    const newNode: WorkflowNode = {
      id,
      type,
      position,
      data: def.createDefaultData(),
    };
    set((state) => ({
      ...pushHistory(state),
      nodes: [...state.nodes, newNode],
      selectedNodeId: id,
    }));
  },

  updateNodeData: (id, data) => {
    set((state) => ({
      ...pushHistory(state),
      nodes: state.nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...data } as WorkflowNodeData } : n,
      ),
    }));
  },

  deleteNode: (id) => {
    set((state) => ({
      ...pushHistory(state),
      nodes: state.nodes.filter((n) => n.id !== id),
      edges: state.edges.filter((e) => e.source !== id && e.target !== id),
      selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
    }));
  },

  setSelectedNode: (id) => set({ selectedNodeId: id }),

  undo: () => {
    const { past, nodes, edges } = get();
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    set((state) => ({
      nodes: previous.nodes,
      edges: previous.edges,
      past: past.slice(0, -1),
      future: [{ nodes, edges }, ...state.future].slice(0, MAX_HISTORY),
    }));
  },

  redo: () => {
    const { future, nodes, edges } = get();
    if (future.length === 0) return;
    const next = future[0];
    set((state) => ({
      nodes: next.nodes,
      edges: next.edges,
      past: [...state.past, { nodes, edges }].slice(-MAX_HISTORY),
      future: future.slice(1),
    }));
  },

  loadWorkflow: (nodes, edges) =>
    set((state) => ({
      ...pushHistory(state),
      nodes,
      edges,
      selectedNodeId: null,
    })),

  reset: () =>
    set((state) => ({
      ...pushHistory(state),
      nodes: initialNodes,
      edges: [],
      selectedNodeId: null,
    })),
}));
