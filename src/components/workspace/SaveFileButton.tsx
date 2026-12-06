"use client";

import { Download, Share } from "lucide-react";
import { saveCopy } from "@/content/workspace";
import { useCanSaveToPhotos } from "@/hooks/useCanSaveToPhotos";
import { isGalleryMedia, saveFiles, type SavableFile } from "@/lib/utils/save-file";
import { Button } from "@/components/ui/Button";
import { useDownloadGate } from "@/components/workspace/DownloadGate";

export function SaveFileButton({ file, className }: { file: SavableFile; className?: string }) {
  const toPhotos = useCanSaveToPhotos() && isGalleryMedia(file.blob.type);
  const guardDownload = useDownloadGate();
  const Icon = toPhotos ? Share : Download;

  return (
    <Button size="sm" className={className} onClick={() => guardDownload(() => saveFiles([file], file.name))}>
      <Icon className="size-3.5" aria-hidden />
      {toPhotos ? saveCopy.photos : saveCopy.download}
    </Button>
  );
}
