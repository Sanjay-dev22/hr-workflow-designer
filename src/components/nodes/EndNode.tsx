import type { NodeProps } from "@xyflow/react";
import { Flag } from "lucide-react";
import { BaseNode } from "./BaseNode";
import { useValidationForNode } from "@/hooks/useValidationForNode";
import type { EndNodeData } from "@/types/workflow";

export function EndNode({ id, data, selected }: NodeProps) {
  const d = data as EndNodeData;
  const hasError = useValidationForNode(id);
  return (
    <BaseNode
      title="End"
      subtitle={d.title}
      icon={<Flag className="h-3 w-3" />}
      colorVar="--node-end"
      selected={selected}
      hasError={hasError}
      showSource={false}
    />
  );
}
