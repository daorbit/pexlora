"use client";

import { Download } from "lucide-react";
import { formKitCopy } from "@/content/form-kit";
import type { FormKit } from "@/hooks/useFormKit";
import { cn } from "@/lib/utils/cn";
import { saveFiles } from "@/lib/utils/save-file";
import { Button } from "@/components/ui/Button";
import { SaveToDriveButton } from "@/components/drive/SaveToDriveButton";
import { useDownloadGate } from "@/components/workspace/DownloadGate";
import { mobileActionBar, workspaceCard } from "@/components/workspace/layouts/styles";

export function FormKitSaveBar({ kit }: { kit: FormKit }) {
  const { uploads, ready } = kit;
  const guardDownload = useDownloadGate();
  if (!uploads.length) return null;
  const { save } = formKitCopy;

  return (
    <div className={cn(ready.length > 0 && mobileActionBar, "lg:static lg:mx-0 lg:block lg:bg-transparent lg:p-0 lg:backdrop-blur-none")}>
      <div className={cn(workspaceCard, "flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5")}>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold tabular-nums">{save.progress(ready.length, uploads.length)}</p>
            <p className="text-xs text-tertiary max-sm:hidden">{save.note}</p>
          </div>
          <progress
            value={ready.length}
            max={uploads.length}
            aria-label={save.progress(ready.length, uploads.length)}
            className="h-1.5 w-full appearance-none overflow-hidden rounded-full [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-fill [&::-webkit-progress-value]:bg-primary [&::-webkit-progress-value]:transition-[width] [&::-webkit-progress-value]:duration-500"
          />
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <SaveToDriveButton size="lg" files={ready} className="max-sm:w-full" />
          <Button
            size="lg"
            disabled={!ready.length}
            onClick={() => guardDownload(() => saveFiles(ready, `${save.zipName}.zip`), ready.length)}
            className="max-sm:w-full"
          >
            <Download className="size-4" aria-hidden />
            {save.all(ready.length)}
          </Button>
        </div>
      </div>
    </div>
  );
}
