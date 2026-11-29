import { Check, Minus } from "lucide-react";

export function CompareValue({ value }: { value: string | boolean }) {
  if (typeof value === "string") return <>{value}</>;
  if (!value) return <Minus className="size-4 text-secondary" strokeWidth={2.2} aria-label="No" />;
  return <Check className="size-4.5 text-accent-text" strokeWidth={2.6} aria-label="Yes" />;
}
