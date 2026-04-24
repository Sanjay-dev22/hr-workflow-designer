import type { NodeProps } from "@xyflow/react";
import { Zap } from "lucide-react";
import { BaseNode } from "./BaseNode";
import { useValidationForNode } from "@/hooks/useValidationForNode";
import type { AutomatedNodeData } from "@/types/workflow";

export function AutomatedNode({ id, data, selected }: NodeProps) {
  const d = data as AutomatedNodeData;
  const hasError = useValidationForNode(id);
  return (
    <BaseNode
      title="Automated"
      subtitle={d.title}
      icon={<Zap className="h-3 w-3" />}
      colorVar="--node-automated"
      selected={selected}
      hasError={hasError}
    >
      {d.actionId && (
        <div className="mt-1 text-xs text-muted-foreground">action: {d.actionId}</div>
      )}
    </BaseNode>
  );
}
