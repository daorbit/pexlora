"use client";

import { useClientCheck } from "@/hooks/useClientCheck";
import { canCopyImages, isCopyableImage } from "@/lib/utils/copy-image";
import { canShareToApps, type SavableFile } from "@/lib/utils/save-file";
import { CopyImageButton } from "@/components/workspace/CopyImageButton";
import { SaveFileButton } from "@/components/workspace/SaveFileButton";
import { ShareFileButton } from "@/components/workspace/ShareFileButton";

type ResultFileActionsProps = { file: SavableFile; saveClassName?: string };

export function ResultFileActions({ file, saveClassName }: ResultFileActionsProps) {
  const canShare = useClientCheck(canShareToApps);
  const canCopy = useClientCheck(canCopyImages) && isCopyableImage(file.blob.type);

  return (
    <>
      {canCopy && <CopyImageButton file={file} />}
      {canShare && <ShareFileButton file={file} />}
      <SaveFileButton file={file} className={saveClassName} />
    </>
  );
}
