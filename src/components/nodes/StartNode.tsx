import type { NodeProps } from "@xyflow/react";
import { Play } from "lucide-react";
import { BaseNode } from "./BaseNode";
import { useValidationForNode } from "@/hooks/useValidationForNode";
import type { StartNodeData } from "@/types/workflow";

export function StartNode({ id, data, selected }: NodeProps) {
  const d = data as StartNodeData;
  const hasError = useValidationForNode(id);
  return (
    <BaseNode
      title="Start"
      subtitle={d.title}
      icon={<Play className="h-3 w-3" />}
      colorVar="--node-start"
      selected={selected}
      hasError={hasError}
      showTarget={false}
    >
      {d.metadata.length > 0 && (
        <div className="mt-1 text-xs text-muted-foreground">
          {d.metadata.length} metadata field{d.metadata.length === 1 ? "" : "s"}
        </div>
      )}
    </BaseNode>
  );
}
