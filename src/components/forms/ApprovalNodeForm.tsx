import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ApprovalNodeData } from "@/types/workflow";

interface Props {
  data: ApprovalNodeData;
  onChange: (patch: Partial<ApprovalNodeData>) => void;
  errors: string[];
}

const ROLES = ["manager", "director", "hr_lead", "finance", "ceo"];

export function ApprovalNodeForm({ data, onChange, errors }: Props) {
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
        <Label>Approver role *</Label>
        <Select
          value={data.approverRole}
          onValueChange={(v) => onChange({ approverRole: v })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            {ROLES.map((r) => (
              <SelectItem key={r} value={r}>
                {r}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="threshold">Auto-approve threshold</Label>
        <Input
          id="threshold"
          type="number"
          min={0}
          value={data.autoApproveThreshold}
          onChange={(e) =>
            onChange({ autoApproveThreshold: Number(e.target.value) || 0 })
          }
        />
        <p className="text-xs text-muted-foreground">
          Requests below this value are auto-approved.
        </p>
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
