"use client";

import { useCallback } from "react";
import { Download, ImagePlus, RefreshCw, X } from "lucide-react";
import { formKitCopy } from "@/content/form-kit";
import type { FormKitSlot } from "@/hooks/useFormKit";
import { useFileDrop } from "@/hooks/useFileDrop";
import { useFilePicker } from "@/hooks/useFilePicker";
import { FORM_KIT_ACCEPT, type FormKitRule } from "@/lib/form-kit/rules";
import { cn } from "@/lib/utils/cn";
import { formatBytes } from "@/lib/utils/format-bytes";
import { saveFiles } from "@/lib/utils/save-file";
import { Button } from "@/components/ui/Button";
import { useDownloadGate } from "@/components/workspace/DownloadGate";
import { workspaceCard } from "@/components/workspace/layouts/styles";
import { FormKitChecks } from "@/components/utility/form-kit/FormKitChecks";
import { FormKitSlotStatus } from "@/components/utility/form-kit/FormKitSlotStatus";
import { ImagePreviewTile } from "@/components/utility/form-kit/ImagePreviewTile";

type FormKitSlotCardProps = {
  rule: FormKitRule;
  slot?: FormKitSlot;
  onFile: (file: File) => void;
  onRemove: () => void;
};

export function FormKitSlotCard({ rule, slot, onFile, onRemove }: FormKitSlotCardProps) {
  const { slots: copy } = formKitCopy;
  const pick = useCallback((files: File[]) => onFile(files[0]), [onFile]);
  const { open, inputProps } = useFilePicker(pick, FORM_KIT_ACCEPT);
  const { isDragging, dropProps } = useFileDrop(pick, slot?.status !== "working", false);
  const result = slot?.status === "done" ? slot.result : undefined;
  const needsTip = result?.checks.some((check) => !check.ok);
  const guardDownload = useDownloadGate();

  return (
    <article
      {...dropProps}
      className={cn(
        workspaceCard,
        "flex flex-col gap-3 p-4 ring-2 ring-transparent transition-[box-shadow,background-color] sm:p-5",
        isDragging && "bg-accent-soft ring-foreground",
        result && "motion-safe:animate-done-flash",
      )}
    >
      <input {...inputProps} multiple={false} />
      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 className="truncate text-sm font-semibold">{rule.label}</h3>
          <p className="font-mono text-xs text-secondary tabular-nums">
            {copy.pixels(rule.width, rule.height)} · {copy.kbRange(rule.minKb, rule.maxKb)}
          </p>
        </div>
        <FormKitSlotStatus slot={slot} />
      </header>

      {slot ? (
        <div className="grid grid-cols-[88px_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[112px_minmax(0,1fr)]">
          <ImagePreviewTile blob={result?.blob ?? slot.file} alt={copy.preview(rule.label)} />
          <div className="flex min-w-0 flex-col gap-2.5">
            {result && (
              <>
                <p className="text-[13px] font-semibold tabular-nums">{copy.output(copy.pixels(result.width, result.height), formatBytes(result.blob.size))}</p>
                <FormKitChecks checks={result.checks} />
                {needsTip && <p className="text-xs text-tertiary">{copy.tips[rule.kind]}</p>}
              </>
            )}
            {slot.status === "waiting" && <p className="text-[13px] text-secondary">{copy.fixRule}</p>}
            {slot.status === "error" && <p className="text-[13px] text-danger" role="alert">{slot.error}</p>}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={open}
          className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border-strong px-4 py-6 text-center transition-colors hover:bg-fill"
        >
          <ImagePlus className="size-6 text-secondary" aria-hidden />
          <span className="text-sm font-semibold">{copy.add(rule.label)}</span>
          <span className="text-xs text-tertiary">{copy.tips[rule.kind]}</span>
        </button>
      )}

      {slot && (
        <footer className="flex flex-wrap items-center gap-2 border-t border-separator pt-3">
          {result && (
            <Button size="sm" onClick={() => guardDownload(() => saveFiles([result], result.name))}>
              <Download className="size-3.5" aria-hidden />
              {formKitCopy.save.one}
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={open} disabled={slot.status === "working"}>
            <RefreshCw className="size-3.5" aria-hidden />
            {copy.replace}
          </Button>
          <Button variant="icon" size="sm" aria-label={copy.remove(rule.label)} onClick={onRemove} className="ml-auto">
            <X className="size-4" aria-hidden />
          </Button>
        </footer>
      )}
    </article>
  );
}
