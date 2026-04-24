import { useWorkflowStore } from "@/store/workflowStore";
import { NODE_SCHEMAS } from "@/components/nodes/schemas";

/**
 * Returns true if the given node currently has validation errors
 * (used to render a red border / warning badge on the node card).
 */
export function useValidationForNode(nodeId: string): boolean {
  return useWorkflowStore((s) => {
    const node = s.nodes.find((n) => n.id === nodeId);
    if (!node) return false;
    const def = NODE_SCHEMAS[node.type];
    return def.validate(node.data).length > 0;
  });
}
