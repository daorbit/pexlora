"use client";

import { Download, Eraser, Upload, WrapText } from "lucide-react";
import { svgPreviewCopy } from "@/content/svg-preview";
import { cn } from "@/lib/utils/cn";
import { downloadBlob } from "@/lib/utils/download";
import { SVG_MIME_TYPE } from "@/config/svg-preview";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import type { EditorCursor } from "@/components/utility/svg/SvgCodeEditor";
import { svgPaneFooter } from "@/components/utility/svg/svg-preview-styles";

type SvgCodeFooterProps = {
  text: string;
  fileName: string;
  cursor: EditorCursor;
  wrap: boolean;
  onWrap: (wrap: boolean) => void;
  onClear: () => void;
  onOpen: () => void;
};

export function SvgCodeFooter({ text, fileName, cursor, wrap, onWrap, onClear, onOpen }: SvgCodeFooterProps) {
  const empty = !text;

  return (
    <div className={svgPaneFooter}>
      <span className="hidden font-mono text-xs text-tertiary tabular-nums sm:inline">{svgPreviewCopy.cursor(cursor.line, cursor.column)}</span>
      <Button
        variant="icon"
        size="sm"
        aria-pressed={wrap}
        title={svgPreviewCopy.wrap}
        aria-label={svgPreviewCopy.wrap}
        onClick={() => onWrap(!wrap)}
        className={cn(wrap && "bg-fill text-foreground")}
      >
        <WrapText className="size-4" aria-hidden />
      </Button>
      <Button variant="icon" size="sm" title={svgPreviewCopy.clear} aria-label={svgPreviewCopy.clear} onClick={onClear} disabled={empty}>
        <Eraser className="size-4" aria-hidden />
      </Button>
      <div className="ml-auto flex flex-wrap items-center gap-2">
        <Button variant="primary" size="sm" onClick={onOpen}>
          <Upload className="size-3.5" aria-hidden />
          {svgPreviewCopy.upload}
        </Button>
        {!empty && (
          <>
            <CopyButton value={text} label={svgPreviewCopy.copy} />
            <Button variant="secondary" size="sm" onClick={() => downloadBlob(new Blob([text], { type: SVG_MIME_TYPE }), fileName)}>
              <Download className="size-3.5" aria-hidden />
              {svgPreviewCopy.download}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
