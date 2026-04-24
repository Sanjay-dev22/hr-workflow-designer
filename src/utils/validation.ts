import type {
  WorkflowNode,
  WorkflowEdge,
  ValidationIssue,
} from "@/types/workflow";
import { NODE_SCHEMAS } from "@/components/nodes/schemas";

export function detectCycles(nodes: WorkflowNode[], edges: WorkflowEdge[]): boolean {
  const adj = new Map<string, string[]>();
  nodes.forEach((n) => adj.set(n.id, []));
  edges.forEach((e) => adj.get(e.source)?.push(e.target));

  const WHITE = 0,
    GRAY = 1,
    BLACK = 2;
  const color = new Map<string, number>();
  nodes.forEach((n) => color.set(n.id, WHITE));

  const dfs = (u: string): boolean => {
    color.set(u, GRAY);
    for (const v of adj.get(u) ?? []) {
      const c = color.get(v);
      if (c === GRAY) return true;
      if (c === WHITE && dfs(v)) return true;
    }
    color.set(u, BLACK);
    return false;
  };

  for (const n of nodes) {
    if (color.get(n.id) === WHITE && dfs(n.id)) return true;
  }
  return false;
}

export function validateWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  const startNodes = nodes.filter((n) => n.type === "start");
  if (startNodes.length === 0) {
    issues.push({ level: "error", message: "Workflow must have a Start node" });
  } else if (startNodes.length > 1) {
    issues.push({ level: "error", message: "Only one Start node is allowed" });
  }

  const endNodes = nodes.filter((n) => n.type === "end");
  if (endNodes.length === 0) {
    issues.push({ level: "warning", message: "Workflow has no End node" });
  }

  // Start should have no incoming edges
  startNodes.forEach((s) => {
    if (edges.some((e) => e.target === s.id)) {
      issues.push({
        level: "error",
        nodeId: s.id,
        message: "Start node cannot have incoming connections",
      });
    }
  });

  // Disconnected nodes
  if (nodes.length > 1) {
    nodes.forEach((n) => {
      const hasConn = edges.some((e) => e.source === n.id || e.target === n.id);
      if (!hasConn) {
        issues.push({
          level: "warning",
          nodeId: n.id,
          message: `Node "${n.id}" is disconnected`,
        });
      }
    });
  }

  // Cycles
  if (detectCycles(nodes, edges)) {
    issues.push({ level: "error", message: "Workflow contains a cycle" });
  }

  // Per-node field validation via registry
  nodes.forEach((n) => {
    const def = NODE_SCHEMAS[n.type];
    const fieldErrors = def.validate(n.data);
    fieldErrors.forEach((msg) =>
      issues.push({ level: "error", nodeId: n.id, message: `${n.id}: ${msg}` }),
    );
  });

  return issues;
}
