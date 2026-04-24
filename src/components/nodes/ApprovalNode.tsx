import type { NodeProps } from "@xyflow/react";
import { ShieldCheck } from "lucide-react";
import { BaseNode } from "./BaseNode";
import { useValidationForNode } from "@/hooks/useValidationForNode";
import type { ApprovalNodeData } from "@/types/workflow";

export function ApprovalNode({ id, data, selected }: NodeProps) {
  const d = data as ApprovalNodeData;
  const hasError = useValidationForNode(id);
  return (
    <BaseNode
      title="Approval"
      subtitle={d.title}
      icon={<ShieldCheck className="h-3 w-3" />}
      colorVar="--node-approval"
      selected={selected}
      hasError={hasError}
    >
      {d.approverRole && (
        <div className="mt-1 text-xs text-muted-foreground">Role: {d.approverRole}</div>
      )}
    </BaseNode>
  );
}
