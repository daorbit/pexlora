"use client";

import { CircleCheck, LoaderCircle, RotateCcw, TriangleAlert } from "lucide-react";
import { formKitCopy } from "@/content/form-kit";
import { photoCheckerCopy } from "@/content/photo-checker";
import type { PhotoChecker } from "@/hooks/usePhotoChecker";
import { cn } from "@/lib/utils/cn";
import { formatBytes } from "@/lib/utils/format-bytes";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { UpsellAlert } from "@/components/ui/UpsellAlert";
import { workspaceCard } from "@/components/workspace/layouts/styles";
import { PhotoCheckerColumn } from "@/components/utility/photo-checker/PhotoCheckerColumn";

const { verdict } = photoCheckerCopy;

function Verdict({ checker }: { checker: PhotoChecker }) {
  const { checks, problems } = checker;
  if (!checks) {
    return (
      <p className="flex items-center gap-2 text-sm font-semibold">
        <LoaderCircle className="size-4 animate-spin" aria-hidden />
        {verdict.checking}
      </p>
    );
  }
  const ready = problems === 0;
  const Icon = ready ? CircleCheck : TriangleAlert;
  return (
    <div role="status" className="flex items-start gap-2.5">
      <Icon className={cn("mt-0.5 size-5 shrink-0", ready ? "text-success" : "text-warning")} aria-hidden />
      <div className="flex flex-col gap-0.5">
        <p className="text-base font-semibold">{ready ? verdict.ready : verdict.problems(problems)}</p>
        <p className="text-[13px] text-secondary">{ready ? verdict.readyNote : verdict.problemsNote}</p>
      </div>
    </div>
  );
}

function RulesLine({ checker }: { checker: PhotoChecker }) {
  const { ruleName, limits } = checker;
  const { slots } = formKitCopy;

  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl bg-fill px-3 py-2 text-[13px] text-secondary">
      <span className="min-w-0">
        {photoCheckerCopy.rulesLine(ruleName, slots.pixels(limits.width, limits.height), slots.kbRange(limits.minKb, limits.maxKb))}
      </span>
      <a href={`#${photoCheckerCopy.settingsId}`} className="font-semibold text-foreground underline decoration-primary underline-offset-4 lg:hidden">
        {photoCheckerCopy.changeRules}
      </a>
    </p>
  );
}

const fileMeta = (width: number, height: number, bytes: number) =>
  photoCheckerCopy.fileMeta(formKitCopy.slots.pixels(width, height), formatBytes(bytes));

export function PhotoCheckerReport({ checker }: { checker: PhotoChecker }) {
  const { file, measured, checks, result, stale, unreadable, notice, clear } = checker;
  if (!file) return null;

  return (
    <section className={cn(workspaceCard, "flex flex-col gap-4 p-4 sm:p-5 lg:flex-1")}>
      <header className="flex flex-wrap items-start justify-between gap-3">
        {unreadable ? <Alert message={verdict.unreadable} /> : <Verdict checker={checker} />}
        <Button variant="secondary" size="sm" onClick={clear}>
          <RotateCcw className="size-3.5" aria-hidden />
          {photoCheckerCopy.replace}
        </Button>
      </header>
      <RulesLine checker={checker} />
      <UpsellAlert message={notice?.message ?? null} upsell={notice?.upsell ?? null} />
      {!unreadable && (
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          <PhotoCheckerColumn
            title={photoCheckerCopy.original}
            blob={file}
            meta={measured ? fileMeta(measured.width, measured.height, measured.bytes) : undefined}
            checks={checks}
          />
          {result && (
            <PhotoCheckerColumn
              title={photoCheckerCopy.fixed}
              blob={result.blob}
              meta={fileMeta(result.width, result.height, result.blob.size)}
              checks={result.checks}
            >
              {stale && <p className="text-[13px] text-warning">{photoCheckerCopy.stale}</p>}
            </PhotoCheckerColumn>
          )}
        </div>
      )}
    </section>
  );
}
