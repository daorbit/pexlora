"use client";

import { Share2 } from "lucide-react";
import { resultActionsCopy } from "@/content/workspace";
import { toast } from "@/lib/toast/store";
import { shareFiles, type SavableFile } from "@/lib/utils/save-file";
import { Button } from "@/components/ui/Button";
import { useDownloadGate } from "@/components/workspace/DownloadGate";

export function ShareFileButton({ file }: { file: SavableFile }) {
  const guardDownload = useDownloadGate();

  const onShare = () =>
    guardDownload(async () => {
      if ((await shareFiles([file])) === "failed") toast.error(resultActionsCopy.shareFailed);
    });

  return (
    <Button variant="icon" size="sm" aria-label={resultActionsCopy.share(file.name)} onClick={onShare}>
      <Share2 className="size-4" aria-hidden />
    </Button>
  );
}
