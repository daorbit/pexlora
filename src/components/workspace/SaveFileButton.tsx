"use client";

import { Check, Download, Share } from "lucide-react";
import { saveCopy } from "@/content/workspace";
import { useCanSaveToPhotos } from "@/hooks/useCanSaveToPhotos";
import { useTimedFlag } from "@/hooks/useTimedFlag";
import { cn } from "@/lib/utils/cn";
import { isGalleryMedia, saveFiles, type SavableFile } from "@/lib/utils/save-file";
import { Button } from "@/components/ui/Button";
import { useDownloadGate } from "@/components/workspace/DownloadGate";

export function SaveFileButton({ file, className }: { file: SavableFile; className?: string }) {
  const toPhotos = useCanSaveToPhotos() && isGalleryMedia(file.blob.type);
  const guardDownload = useDownloadGate();
  const [saved, showSaved] = useTimedFlag();
  const Icon = saved ? Check : toPhotos ? Share : Download;

  const save = () =>
    guardDownload(async () => {
      if (await saveFiles([file], file.name)) showSaved();
    });

  return (
    <Button size="sm" className={cn("min-w-28", className)} onClick={save}>
      <Icon className={cn("size-3.5", saved && "motion-safe:animate-pop")} aria-hidden />
      <span aria-live="polite">{saved ? saveCopy.saved : toPhotos ? saveCopy.photos : saveCopy.download}</span>
    </Button>
  );
}
