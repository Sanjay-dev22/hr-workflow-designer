import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Play,
  Undo2,
  Redo2,
  Download,
  Upload,
  RotateCcw,
} from "lucide-react";
import { useWorkflowStore } from "@/store/workflowStore";
import { mockApi } from "@/services/mockApi";
import type { SimulationResult, WorkflowExport } from "@/types/workflow";
import { toast } from "sonner";

interface Props {
  onSimulationResult: (result: SimulationResult | null) => void;
}

export function Toolbar({ onSimulationResult }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [running, setRunning] = useState(false);

  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const undo = useWorkflowStore((s) => s.undo);
  const redo = useWorkflowStore((s) => s.redo);
  const past = useWorkflowStore((s) => s.past.length);
  const future = useWorkflowStore((s) => s.future.length);
  const loadWorkflow = useWorkflowStore((s) => s.loadWorkflow);
  const reset = useWorkflowStore((s) => s.reset);

  const runSimulation = async () => {
    setRunning(true);
    onSimulationResult(null);
    try {
      const result = await mockApi.simulate(nodes, edges);
      onSimulationResult(result);
      if (!result.ok) toast.error("Workflow has validation errors");
      else toast.success("Simulation complete");
    } finally {
      setRunning(false);
    }
  };

  const exportJson = () => {
    const data: WorkflowExport = {
      version: 1,
      nodes,
      edges,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `workflow-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as WorkflowExport;
      if (!parsed.nodes || !parsed.edges) throw new Error("Invalid file");
      loadWorkflow(parsed.nodes, parsed.edges);
      toast.success("Workflow imported");
    } catch {
      toast.error("Failed to import workflow");
    }
  };

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-card px-4">
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={undo}
          disabled={past === 0}
          title="Undo (Ctrl+Z)"
        >
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={redo}
          disabled={future === 0}
          title="Redo (Ctrl+Shift+Z)"
        >
          <Redo2 className="h-4 w-4" />
        </Button>
        <div className="mx-2 h-5 w-px bg-border" />
        <Button variant="ghost" size="sm" onClick={() => fileRef.current?.click()}>
          <Upload className="mr-1.5 h-4 w-4" /> Import
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) importJson(f);
            e.target.value = "";
          }}
        />
        <Button variant="ghost" size="sm" onClick={exportJson}>
          <Download className="mr-1.5 h-4 w-4" /> Export
        </Button>
        <Button variant="ghost" size="sm" onClick={reset}>
          <RotateCcw className="mr-1.5 h-4 w-4" /> Reset
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">
          {nodes.length} nodes · {edges.length} edges
        </span>
        <Button onClick={runSimulation} disabled={running} size="sm">
          <Play className="mr-1.5 h-4 w-4" />
          {running ? "Running..." : "Run Workflow"}
        </Button>
      </div>
    </header>
  );
}
