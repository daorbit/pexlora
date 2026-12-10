"use client";

import { Download, Wrench } from "lucide-react";
import { photoCheckerCopy } from "@/content/photo-checker";
import type { PhotoChecker } from "@/hooks/usePhotoChecker";
import { cn } from "@/lib/utils/cn";
import { saveFiles } from "@/lib/utils/save-file";
import { Button } from "@/components/ui/Button";
import { useDownloadGate } from "@/components/workspace/DownloadGate";

const bigButton = "h-13 w-full rounded-2xl";

export function PhotoCheckerActions({ checker, className }: { checker: PhotoChecker; className?: string }) {
  const { file, measured, problems, result, stale, fixing, limitsError, fix } = checker;
  const idleLabel = result ? photoCheckerCopy.fixAgain : measured && problems === 0 ? photoCheckerCopy.cleanCopy : photoCheckerCopy.fix;
  const guardDownload = useDownloadGate();
  const showSave = result && !stale;

  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {showSave ? (
        <Button
          size="xl"
          onClick={() => guardDownload(() => saveFiles([result], photoCheckerCopy.zipName))}
          className={cn(bigButton, "motion-safe:animate-pop")}
        >
          <Download className="size-4.5" aria-hidden />
          {photoCheckerCopy.save}
        </Button>
      ) : (
        <Button
          size="xl"
          loading={fixing}
          disabled={!file || !measured || Boolean(limitsError)}
          onClick={fix}
          className={cn(bigButton, "transition-transform motion-safe:active:scale-[0.98]")}
        >
          {!fixing && <Wrench className="size-4.5" aria-hidden />}
          {fixing ? photoCheckerCopy.fixing : idleLabel}
        </Button>
      )}
    </div>
  );
}
