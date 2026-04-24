import { Button } from "@/components/ui/button";
import { X, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import type { SimulationResult } from "@/types/workflow";
import { cn } from "@/lib/utils";

interface Props {
  result: SimulationResult | null;
  onClose: () => void;
}

export function SimulationPanel({ result, onClose }: Props) {
  if (!result) return null;

  return (
    <div className="absolute bottom-4 right-4 z-10 flex w-96 flex-col rounded-lg border border-border bg-card shadow-[var(--shadow-panel)]">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-2">
          {result.ok ? (
            <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
          ) : (
            <XCircle className="h-4 w-4 text-destructive" />
          )}
          <h3 className="text-sm font-semibold">
            {result.ok ? "Simulation Result" : "Validation Failed"}
          </h3>
        </div>
        <Button size="icon" variant="ghost" className="h-7 w-7" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="max-h-80 overflow-y-auto px-4 py-3">
        {result.errors.length > 0 && (
          <div className="mb-3 space-y-1 rounded-md border border-destructive/30 bg-destructive/5 p-3">
            {result.errors.map((e, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-destructive">
                <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{e}</span>
              </div>
            ))}
          </div>
        )}

        {result.steps.length > 0 && (
          <ol className="space-y-2">
            {result.steps.map((step, i) => (
              <li
                key={`${step.nodeId}-${i}`}
                className="flex gap-3 rounded-md border border-border bg-background p-2.5"
              >
                <div
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white",
                  )}
                  style={{ background: `var(--node-${step.nodeType})` }}
                >
                  {i + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-xs font-medium">{step.title}</span>
                    {step.status === "warning" && (
                      <AlertTriangle className="h-3 w-3 text-[var(--warning)]" />
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">{step.message}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
