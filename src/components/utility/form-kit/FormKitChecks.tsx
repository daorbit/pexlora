import { Check, TriangleAlert } from "lucide-react";
import type { FormKitCheck } from "@/lib/form-kit/checks";
import { cn } from "@/lib/utils/cn";

export function FormKitChecks({ checks }: { checks: FormKitCheck[] }) {
  const ordered = [...checks.filter((check) => !check.ok), ...checks.filter((check) => check.ok)];

  return (
    <ul className="flex flex-col gap-1.5">
      {ordered.map((check) => (
        <li key={check.key} className="flex items-start gap-2 text-[13px]">
          <span
            className={cn(
              "mt-px inline-flex size-4.5 shrink-0 items-center justify-center rounded-full",
              check.ok ? "bg-success-soft text-success" : "bg-warning-soft text-warning",
            )}
          >
            {check.ok ? <Check className="size-3" strokeWidth={3} aria-hidden /> : <TriangleAlert className="size-2.5" strokeWidth={3} aria-hidden />}
          </span>
          <span className={check.ok ? "text-foreground" : "text-warning"}>{check.label}</span>
        </li>
      ))}
    </ul>
  );
}
