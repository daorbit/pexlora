"use client";

import { useState } from "react";
import { PenLine } from "lucide-react";
import { formKitCopy } from "@/content/form-kit";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";

export function FormKitDeclaration({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const { declaration } = formKitCopy;

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-fill p-3.5 sm:p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <PenLine className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />
          <div className="flex flex-col gap-0.5">
            <p className="text-sm font-semibold">{declaration.found}</p>
            <p className="text-[13px] text-secondary">{declaration.detail}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? declaration.hide : declaration.show}
          </Button>
          {open && <CopyButton value={text} label={declaration.copy} />}
        </div>
      </div>
      {open && (
        <p className="rounded-lg bg-surface p-3 text-sm leading-relaxed whitespace-pre-line motion-safe:animate-fade-up">{text}</p>
      )}
    </div>
  );
}
