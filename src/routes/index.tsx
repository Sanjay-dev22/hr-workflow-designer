import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { NodeSidebar } from "@/components/layout/NodeSidebar";
import { WorkflowCanvas } from "@/components/layout/WorkflowCanvas";
import { ConfigPanel } from "@/components/layout/ConfigPanel";
import { Toolbar } from "@/components/layout/Toolbar";
import { SimulationPanel } from "@/components/layout/SimulationPanel";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { Toaster } from "@/components/ui/sonner";
import type { SimulationResult } from "@/types/workflow";

export const Route = createFileRoute("/")({
  component: WorkflowDesigner,
  head: () => ({
    meta: [
      { title: "HR Workflow Designer" },
      {
        name: "description",
        content:
          "Visually design and simulate HR workflows with a drag-and-drop canvas, node registry, and dynamic configuration.",
      },
    ],
  }),
});

function WorkflowDesigner() {
  useKeyboardShortcuts();
  const [simResult, setSimResult] = useState<SimulationResult | null>(null);

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-background text-foreground">
      <Toolbar onSimulationResult={setSimResult} />
      <div className="flex flex-1 overflow-hidden">
        <NodeSidebar />
        <main className="relative flex-1 overflow-hidden">
          <WorkflowCanvas />
          <SimulationPanel result={simResult} onClose={() => setSimResult(null)} />
        </main>
        <ConfigPanel />
      </div>
      <Toaster position="top-right" />
    </div>
  );
}
