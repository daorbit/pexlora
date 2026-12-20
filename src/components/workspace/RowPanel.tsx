import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function RowPanel({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("px-2.5 pb-2.5 motion-safe:animate-panel-in", className)}>{children}</div>;
}
