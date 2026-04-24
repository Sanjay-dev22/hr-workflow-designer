import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { KeyValueEditor } from "./KeyValueEditor";
import type { TaskNodeData } from "@/types/workflow";

interface Props {
  data: TaskNodeData;
  onChange: (patch: Partial<TaskNodeData>) => void;
  errors: string[];
}

export function TaskNodeForm({ data, onChange, errors }: Props) {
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
        <Label htmlFor="desc">Description</Label>
        <Textarea
          id="desc"
          rows={3}
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="assignee">Assignee</Label>
        <Input
          id="assignee"
          value={data.assignee}
          onChange={(e) => onChange({ assignee: e.target.value })}
          placeholder="username or email"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="due">Due date</Label>
        <Input
          id="due"
          type="date"
          value={data.dueDate}
          onChange={(e) => onChange({ dueDate: e.target.value })}
        />
      </div>
      <KeyValueEditor
        label="Custom fields"
        items={data.customFields}
        onChange={(customFields) => onChange({ customFields })}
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
