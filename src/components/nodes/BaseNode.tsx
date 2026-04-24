import { Handle, Position } from "@xyflow/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BaseNodeProps {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  colorVar: string;
  selected?: boolean;
  hasError?: boolean;
  showSource?: boolean;
  showTarget?: boolean;
  children?: ReactNode;
}

export function BaseNode({
  title,
  subtitle,
  icon,
  colorVar,
  selected,
  hasError,
  showSource = true,
  showTarget = true,
  children,
}: BaseNodeProps) {
  return (
    <div
      className={cn(
        "min-w-[200px] rounded-lg border bg-card text-card-foreground shadow-[var(--shadow-node)] transition-all",
        selected ? "ring-2 ring-primary" : "ring-0",
        hasError ? "border-destructive" : "border-border",
      )}
    >
      {showTarget && <Handle type="target" position={Position.Top} />}
      <div
        className="flex items-center gap-2 rounded-t-lg px-3 py-2 text-xs font-semibold text-white"
        style={{ background: `var(${colorVar})` }}
      >
        <span className="flex h-5 w-5 items-center justify-center">{icon}</span>
        <span className="uppercase tracking-wide">{title}</span>
        {hasError && (
          <span className="ml-auto rounded-full bg-destructive px-1.5 py-0.5 text-[10px]">!</span>
        )}
      </div>
      {(subtitle || children) && (
        <div className="px-3 py-2 text-sm">
          {subtitle && <div className="font-medium text-foreground">{subtitle}</div>}
          {children}
        </div>
      )}
      {showSource && <Handle type="source" position={Position.Bottom} />}
    </div>
  );
}
