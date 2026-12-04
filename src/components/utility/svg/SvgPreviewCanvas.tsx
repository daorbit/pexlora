"use client";

import type { RefObject } from "react";
import { FileWarning } from "lucide-react";
import type { SvgBackground } from "@/config/svg-preview";
import { svgPreviewCopy } from "@/content/svg-preview";
import type { SvgDocumentState } from "@/hooks/useSvgDocument";
import { cn } from "@/lib/utils/cn";
import { svgBackgrounds } from "@/components/utility/svg/svg-preview-styles";

type SvgPreviewCanvasProps = {
  areaRef: RefObject<HTMLDivElement | null>;
  document: SvgDocumentState;
  percent: number;
  background: SvgBackground;
};

export function SvgPreviewCanvas({ areaRef, document, percent, background }: SvgPreviewCanvasProps) {
  const valid = document.status === "valid";
  const width = valid ? Math.max(1, (document.size.width * percent) / 100) : 0;
  const height = valid ? Math.max(1, (document.size.height * percent) / 100) : 0;

  return (
    <div ref={areaRef} className={cn("relative flex min-h-0 flex-1 overflow-auto p-6", svgBackgrounds[background])}>
      {valid && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="m-auto shrink-0"
          role="img"
          aria-label={svgPreviewCopy.previewLabel}
        >
          <image href={document.uri} width={width} height={height} preserveAspectRatio="none" />
        </svg>
      )}
      {document.status === "invalid" && (
        <div className="m-auto flex max-w-xs flex-col items-center gap-2 rounded-2xl bg-surface p-5 text-center">
          <FileWarning className="size-6 text-danger" aria-hidden />
          <p className="text-sm font-semibold">{svgPreviewCopy.invalid}</p>
          <p className="text-[13px] text-secondary">{svgPreviewCopy.invalidAction}</p>
        </div>
      )}
    </div>
  );
}
