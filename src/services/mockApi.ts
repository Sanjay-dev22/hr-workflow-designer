import type {
  AutomationAction,
  WorkflowNode,
  WorkflowEdge,
  SimulationResult,
  SimulationStep,
} from "@/types/workflow";
import { validateWorkflow } from "@/utils/validation";

const AUTOMATIONS: AutomationAction[] = [
  { id: "send_email", label: "Send Email", params: ["to", "subject"] },
  { id: "generate_doc", label: "Generate Document", params: ["template", "recipient"] },
  { id: "create_ticket", label: "Create Ticket", params: ["system", "priority"] },
  { id: "post_slack", label: "Post to Slack", params: ["channel", "message"] },
];

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const mockApi = {
  async getAutomations(): Promise<AutomationAction[]> {
    await delay(150);
    return AUTOMATIONS;
  },

  async simulate(
    nodes: WorkflowNode[],
    edges: WorkflowEdge[],
  ): Promise<SimulationResult> {
    await delay(250);

    const issues = validateWorkflow(nodes, edges);
    const errors = issues.filter((i) => i.level === "error").map((i) => i.message);
    if (errors.length) {
      return { ok: false, steps: [], errors };
    }

    // Topological walk from start
    const start = nodes.find((n) => n.type === "start");
    if (!start) return { ok: false, steps: [], errors: ["Missing start node"] };

    const adj = new Map<string, string[]>();
    nodes.forEach((n) => adj.set(n.id, []));
    edges.forEach((e) => adj.get(e.source)?.push(e.target));

    const steps: SimulationStep[] = [];
    const visited = new Set<string>();
    const queue: string[] = [start.id];

    while (queue.length) {
      const id = queue.shift()!;
      if (visited.has(id)) continue;
      visited.add(id);
      const node = nodes.find((n) => n.id === id);
      if (!node) continue;

      const data = node.data as Record<string, unknown>;
      const title = (data.title as string) ?? node.type;
      let message = "";
      const status: SimulationStep["status"] = "success";

      switch (node.type) {
        case "start":
          message = `Workflow started: "${title}"`;
          break;
        case "task":
          message = `Task "${title}" assigned to ${data.assignee || "(unassigned)"}`;
          break;
        case "approval":
          message = `Awaiting approval from ${data.approverRole}`;
          break;
        case "automated":
          message = `Executed automation: ${data.actionId}`;
          break;
        case "end":
          message = `Workflow ended: ${data.endMessage || "complete"}`;
          break;
      }

      steps.push({
        nodeId: id,
        nodeType: node.type,
        title,
        status,
        message,
        timestamp: Date.now() + steps.length,
      });

      (adj.get(id) ?? []).forEach((next) => queue.push(next));
    }

    // Warn about unreachable nodes
    const unreachable = nodes.filter((n) => !visited.has(n.id));
    unreachable.forEach((n) => {
      steps.push({
        nodeId: n.id,
        nodeType: n.type,
        title: (n.data as { title?: string }).title ?? n.id,
        status: "warning",
        message: `Node not reachable from Start`,
        timestamp: Date.now() + steps.length,
      });
    });

    return { ok: true, steps, errors: [] };
  },
};
