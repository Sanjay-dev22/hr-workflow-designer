import type { NodeProps } from "@xyflow/react";
import { CheckSquare } from "lucide-react";
import { BaseNode } from "./BaseNode";
import { useValidationForNode } from "@/hooks/useValidationForNode";
import type { TaskNodeData } from "@/types/workflow";

export function TaskNode({ id, data, selected }: NodeProps) {
  const d = data as TaskNodeData;
  const hasError = useValidationForNode(id);
  return (
    <BaseNode
      title="Task"
      subtitle={d.title}
      icon={<CheckSquare className="h-3 w-3" />}
      colorVar="--node-task"
      selected={selected}
      hasError={hasError}
    >
      {d.assignee && (
        <div className="mt-1 text-xs text-muted-foreground">@{d.assignee}</div>
      )}
    </BaseNode>
  );
}
