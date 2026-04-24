import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { KeyValueEditor } from "./KeyValueEditor";
import type { StartNodeData } from "@/types/workflow";

interface Props {
  data: StartNodeData;
  onChange: (patch: Partial<StartNodeData>) => void;
  errors: string[];
}

export function StartNodeForm({ data, onChange, errors }: Props) {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Workflow start"
        />
      </div>
      <KeyValueEditor
        label="Metadata"
        items={data.metadata}
        onChange={(metadata) => onChange({ metadata })}
      />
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
