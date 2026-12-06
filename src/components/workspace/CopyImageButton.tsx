"use client";

import { Copy } from "lucide-react";
import { resultActionsCopy } from "@/content/workspace";
import { toast } from "@/lib/toast/store";
import { copyImage } from "@/lib/utils/copy-image";
import type { SavableFile } from "@/lib/utils/save-file";
import { Button } from "@/components/ui/Button";
import { useDownloadGate } from "@/components/workspace/DownloadGate";

export function CopyImageButton({ file }: { file: SavableFile }) {
  const guardDownload = useDownloadGate();

  const onCopy = () =>
    guardDownload(async () => {
      try {
        await copyImage(file.blob);
        toast.success(resultActionsCopy.copied);
      } catch {
        toast.error(resultActionsCopy.copyFailed);
      }
    });

  return (
    <Button variant="icon" size="sm" aria-label={resultActionsCopy.copy(file.name)} onClick={onCopy}>
      <Copy className="size-4" aria-hidden />
    </Button>
  );
}
