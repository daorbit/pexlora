"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <div className="flex break-inside-avoid flex-col border-b border-separator sm:mb-12 sm:gap-4 sm:border-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="flex h-13 items-center justify-between text-left text-xs font-semibold tracking-[0.12em] text-primary uppercase focus-visible:outline-2 focus-visible:outline-ring sm:pointer-events-none sm:h-auto"
      >
        {title}
        <ChevronDown
          className={cn("size-4 text-secondary transition-transform sm:hidden", open && "rotate-180")}
          aria-hidden
        />
      </button>
      <ul
        id={listId}
        className={cn(
          "grid grid-cols-2 gap-x-4 gap-y-3 pb-5 sm:flex sm:flex-col sm:gap-3 sm:pb-0",
          !open && "max-sm:hidden",
        )}
      >
        {children}
      </ul>
    </div>
  );
}
