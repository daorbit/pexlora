import Link from "next/link";
import { routes } from "@/config/site";
import { resultCopy } from "@/content/workspace";
import { formatBytes, formatKilobytes } from "@/lib/utils/format-bytes";

type TargetMissedNoteProps = { targetBytes: number; smallestBytes: number; pdf?: boolean };

export function TargetMissedNote({ targetBytes, smallestBytes, pdf = false }: TargetMissedNoteProps) {
  return (
    <span className="text-danger">
      {resultCopy.targetMissedHint(formatKilobytes(targetBytes / 1024), formatBytes(smallestBytes))}{" "}
      <Link href={pdf ? routes.splitPdf : routes.resize} className="font-medium underline underline-offset-2">
        {pdf ? resultCopy.trySplit : resultCopy.tryResize}
      </Link>
    </span>
  );
}
