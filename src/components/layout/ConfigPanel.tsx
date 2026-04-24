import { Button } from "@/components/ui/button";
import { Trash2, X } from "lucide-react";
import { useWorkflowStore } from "@/store/workflowStore";
import { NODE_REGISTRY } from "@/components/nodes/registry";
import { StartNodeForm } from "@/components/forms/StartNodeForm";
import { TaskNodeForm } from "@/components/forms/TaskNodeForm";
import { ApprovalNodeForm } from "@/components/forms/ApprovalNodeForm";
import { AutomatedNodeForm } from "@/components/forms/AutomatedNodeForm";
import { EndNodeForm } from "@/components/forms/EndNodeForm";
import type {
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
  WorkflowNodeData,
} from "@/types/workflow";

export function ConfigPanel() {
  const selectedId = useWorkflowStore((s) => s.selectedNodeId);
  const node = useWorkflowStore((s) =>
    s.nodes.find((n) => n.id === s.selectedNodeId),
  );
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);
  const deleteNode = useWorkflowStore((s) => s.deleteNode);
  const setSelectedNode = useWorkflowStore((s) => s.setSelectedNode);

  if (!selectedId || !node) {
    return (
      <aside className="flex h-full w-80 flex-col border-l border-border bg-card">
        <div className="border-b border-border px-4 py-3">
          <h2 className="text-sm font-semibold">Inspector</h2>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 text-center">
          <p className="text-sm text-muted-foreground">
            Select a node on the canvas to edit its configuration.
          </p>
        </div>
      </aside>
    );
  }

  const def = NODE_REGISTRY[node.type];
  const errors = def.validate(node.data);
  const onChange = (patch: Partial<WorkflowNodeData>) =>
    updateNodeData(node.id, patch);

  return (
    <aside className="flex h-full w-80 flex-col border-l border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <div
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: `var(${def.colorVar})` }}
          />
          <h2 className="text-sm font-semibold">{def.label} Node</h2>
        </div>
        <Button
          size="icon"
          variant="ghost"
          className="h-7 w-7"
          onClick={() => setSelectedNode(null)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {node.type === "start" && (
          <StartNodeForm
            data={node.data as StartNodeData}
            onChange={onChange}
            errors={errors}
          />
        )}
        {node.type === "task" && (
          <TaskNodeForm
            data={node.data as TaskNodeData}
            onChange={onChange}
            errors={errors}
          />
        )}
        {node.type === "approval" && (
          <ApprovalNodeForm
            data={node.data as ApprovalNodeData}
            onChange={onChange}
            errors={errors}
          />
        )}
        {node.type === "automated" && (
          <AutomatedNodeForm
            data={node.data as AutomatedNodeData}
            onChange={onChange}
            errors={errors}
          />
        )}
        {node.type === "end" && (
          <EndNodeForm
            data={node.data as EndNodeData}
            onChange={onChange}
            errors={errors}
          />
        )}
      </div>

      <div className="border-t border-border px-4 py-3">
        <Button
          variant="destructive"
          size="sm"
          className="w-full"
          onClick={() => deleteNode(node.id)}
        >
          <Trash2 className="mr-2 h-4 w-4" /> Delete node
        </Button>
        <p className="mt-2 text-[10px] text-muted-foreground">ID: {node.id}</p>
      </div>
    </aside>
  );
}
