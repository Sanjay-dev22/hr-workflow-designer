import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Plus, X } from "lucide-react";
import type { KeyValue } from "@/types/workflow";

interface Props {
  label: string;
  items: KeyValue[];
  onChange: (items: KeyValue[]) => void;
}

export function KeyValueEditor({ label, items, onChange }: Props) {
  const update = (id: string, patch: Partial<KeyValue>) =>
    onChange(items.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  const remove = (id: string) => onChange(items.filter((it) => it.id !== id));
  const add = () =>
    onChange([...items, { id: `kv-${Date.now()}`, key: "", value: "" }]);

  return (
    <div className="space-y-2">
      <Label className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </Label>
      <div className="space-y-2">
        {items.map((it) => (
          <div key={it.id} className="flex gap-2">
            <Input
              placeholder="key"
              value={it.key}
              onChange={(e) => update(it.id, { key: e.target.value })}
              className="h-8 text-xs"
            />
            <Input
              placeholder="value"
              value={it.value}
              onChange={(e) => update(it.id, { value: e.target.value })}
              className="h-8 text-xs"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0"
              onClick={() => remove(it.id)}
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
        ))}
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={add}
        className="h-7 w-full text-xs"
      >
        <Plus className="mr-1 h-3 w-3" /> Add field
      </Button>
    </div>
  );
}
