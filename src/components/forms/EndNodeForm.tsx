import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import type { EndNodeData } from "@/types/workflow";

interface Props {
  data: EndNodeData;
  onChange: (patch: Partial<EndNodeData>) => void;
  errors: string[];
}

export function EndNodeForm({ data, onChange, errors }: Props) {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="msg">End message</Label>
        <Textarea
          id="msg"
          rows={3}
          value={data.endMessage}
          onChange={(e) => onChange({ endMessage: e.target.value })}
        />
      </div>
      <div className="flex items-center justify-between rounded-md border border-border p-3">
        <div>
          <Label htmlFor="summary" className="text-sm">
            Generate summary
          </Label>
          <p className="text-xs text-muted-foreground">
            Include a recap when workflow ends
          </p>
        </div>
        <Switch
          id="summary"
          checked={data.summary}
          onCheckedChange={(c) => onChange({ summary: c })}
        />
      </div>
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
