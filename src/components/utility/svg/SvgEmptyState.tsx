"use client";

import { useState } from "react";
import { ClipboardPaste, Upload } from "lucide-react";
import { svgPreviewCopy, svgSample } from "@/content/svg-preview";
import { cn } from "@/lib/utils/cn";
import { readClipboardText } from "@/lib/utils/text-actions";
import { Button } from "@/components/ui/Button";

type SvgEmptyStateProps = {
  onText: (text: string) => void;
  onOpen: () => void;
  dragging: boolean;
};

export function SvgEmptyState({ onText, onOpen, dragging }: SvgEmptyStateProps) {
  const [pasteFailed, setPasteFailed] = useState(false);

  const paste = async () => {
    const text = await readClipboardText();
    setPasteFailed(!text);
    if (text) onText(text);
  };

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center transition-colors",
        dragging && "bg-accent-soft",
      )}
    >
      <p className="text-[15px] font-semibold">{svgPreviewCopy.emptyTitle}</p>
      <div className="pointer-events-auto flex flex-wrap justify-center gap-2">
        <Button size="md" onClick={paste}>
          <ClipboardPaste className="size-4" aria-hidden />
          {svgPreviewCopy.paste}
        </Button>
        <Button size="md" variant="secondary" onClick={onOpen}>
          <Upload className="size-4" aria-hidden />
          {svgPreviewCopy.upload}
        </Button>
      </div>
      <button
        type="button"
        onClick={() => onText(svgSample)}
        className="pointer-events-auto text-sm font-semibold text-secondary underline-offset-4 hover:text-foreground hover:underline"
      >
        {svgPreviewCopy.sample}
      </button>
      <p className="max-w-xs text-[13px] text-tertiary">{pasteFailed ? svgPreviewCopy.pasteFailed : svgPreviewCopy.emptyNote}</p>
    </div>
  );
}
