import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockApi } from "@/services/mockApi";
import type { AutomatedNodeData, AutomationAction } from "@/types/workflow";

interface Props {
  data: AutomatedNodeData;
  onChange: (patch: Partial<AutomatedNodeData>) => void;
  errors: string[];
}

export function AutomatedNodeForm({ data, onChange, errors }: Props) {
  const [actions, setActions] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    mockApi.getAutomations().then((list) => {
      if (active) {
        setActions(list);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const selected = actions.find((a) => a.id === data.actionId);

  const updateParam = (key: string, value: string) => {
    onChange({ parameters: { ...data.parameters, [key]: value } });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
        />
      </div>

      <div className="space-y-1.5">
        <Label>Action *</Label>
        <Select
          value={data.actionId}
          onValueChange={(v) => onChange({ actionId: v, parameters: {} })}
          disabled={loading}
        >
          <SelectTrigger>
            <SelectValue placeholder={loading ? "Loading..." : "Select action"} />
          </SelectTrigger>
          <SelectContent>
            {actions.map((a) => (
              <SelectItem key={a.id} value={a.id}>
                {a.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selected && selected.params.length > 0 && (
        <div className="space-y-3 rounded-md border border-border bg-muted/30 p-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Parameters
          </p>
          {selected.params.map((p) => (
            <div key={p} className="space-y-1.5">
              <Label htmlFor={`param-${p}`} className="text-xs">
                {p}
              </Label>
              <Input
                id={`param-${p}`}
                value={data.parameters[p] ?? ""}
                onChange={(e) => updateParam(p, e.target.value)}
                className="h-8"
              />
            </div>
          ))}
        </div>
      )}

      {errors.length > 0 && (
        <ul className="space-y-1 text-xs text-destructive">
          {errors.map((e) => (
            <li key={e}>• {e}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
