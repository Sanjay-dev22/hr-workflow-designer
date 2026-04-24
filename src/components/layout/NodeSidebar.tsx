import { NODE_TYPES_LIST } from "@/components/nodes/registry";
import type { WorkflowNodeType } from "@/types/workflow";
import { Workflow } from "lucide-react";

export function NodeSidebar() {
  const onDragStart = (event: React.DragEvent, nodeType: WorkflowNodeType) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="flex h-full w-64 flex-col border-r border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Workflow className="h-5 w-5 text-primary" />
        <h1 className="text-sm font-semibold">HR Workflow Designer</h1>
      </div>

      <div className="px-4 py-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Node Palette
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Drag nodes onto the canvas
        </p>
      </div>

      <div className="flex flex-col gap-2 px-3 pb-4">
        {NODE_TYPES_LIST.map((def) => (
          <div
            key={def.type}
            draggable
            onDragStart={(e) => onDragStart(e, def.type)}
            className="group cursor-grab rounded-md border border-border bg-background p-3 transition-all hover:border-primary hover:shadow-[var(--shadow-node)] active:cursor-grabbing"
          >
            <div className="flex items-center gap-2">
              <div
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: `var(${def.colorVar})` }}
              />
              <span className="text-sm font-medium">{def.label}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{def.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-auto border-t border-border px-4 py-3">
        <p className="text-xs text-muted-foreground">
          Tip: Click a node to configure. Press Backspace to delete.
        </p>
      </div>
    </aside>
  );
}
