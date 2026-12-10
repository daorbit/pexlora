import { LoaderCircle } from "lucide-react";
import { formKitCopy } from "@/content/form-kit";
import type { FormKitSlot } from "@/hooks/useFormKit";
import { Badge } from "@/components/ui/Badge";

export function FormKitSlotStatus({ slot }: { slot?: FormKitSlot }) {
  const { slots: copy } = formKitCopy;
  if (!slot || slot.status === "waiting") return <Badge>{copy.needed}</Badge>;
  if (slot.status === "working") {
    return (
      <Badge tone="accent">
        <LoaderCircle className="size-3 animate-spin" aria-hidden />
        {copy.working}
      </Badge>
    );
  }
  const passed = slot.status === "done" && slot.result?.checks.every((check) => check.ok);
  return <Badge tone={passed ? "success" : "warning"}>{passed ? copy.ready : copy.problem}</Badge>;
}
