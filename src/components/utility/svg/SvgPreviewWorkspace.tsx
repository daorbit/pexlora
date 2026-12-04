"use client";

import { useMemo, useState } from "react";
import { SVG_MIME_TYPE, SVG_PANES, type SvgPane } from "@/config/svg-preview";
import { svgPreviewCopy } from "@/content/svg-preview";
import { useFileInput } from "@/hooks/useFileInput";
import { useOptimizeEstimate } from "@/hooks/useOptimizeEstimate";
import { useSvgDocument } from "@/hooks/useSvgDocument";
import { useSvgSource } from "@/hooks/useSvgSource";
import { findColors } from "@/lib/svg/svg-colors";
import { cn } from "@/lib/utils/cn";
import { Segmented } from "@/components/ui/Segmented";
import { SvgCodeEditor, type EditorCursor } from "@/components/utility/svg/SvgCodeEditor";
import { SvgCodeFooter } from "@/components/utility/svg/SvgCodeFooter";
import { SvgCodeToolbar } from "@/components/utility/svg/SvgCodeToolbar";
import { SvgColorStrip } from "@/components/utility/svg/SvgColorStrip";
import { SvgEmptyState } from "@/components/utility/svg/SvgEmptyState";
import { SvgOutputPane } from "@/components/utility/svg/SvgOutputPane";
import { svgFrame } from "@/components/utility/svg/svg-preview-styles";

const paneOptions = SVG_PANES.map((value) => ({ value, label: svgPreviewCopy.panes[value] }));

const paneClass = (active: boolean) =>
  cn("relative h-[min(72svh,640px)] min-h-[420px] min-w-0 flex-col lg:flex lg:h-[640px]", active ? "flex" : "hidden");

export function SvgPreviewWorkspace() {
  const source = useSvgSource();
  const document = useSvgDocument(source.text);
  const [pane, setPane] = useState<SvgPane>("code");
  const [wrap, setWrap] = useState(true);
  const [colorsOpen, setColorsOpen] = useState(false);
  const [cursor, setCursor] = useState<EditorCursor>({ line: 1, column: 1 });
  const { open, inputProps, isDragging, dropProps } = useFileInput(source.openFiles, `.svg,${SVG_MIME_TYPE}`);
  const colors = useMemo(() => findColors(source.text), [source.text]);
  const estimate = useOptimizeEstimate(document);
  const empty = !source.text;
  const editable = document.status === "valid";
  const downloadName = source.fileName ?? svgPreviewCopy.fileName;

  return (
    <div className="flex flex-col gap-3 text-left" {...dropProps}>
      <input {...inputProps} multiple={false} />
      <Segmented label={svgPreviewCopy.paneLabel} value={pane} options={paneOptions} onChange={setPane} className="self-center lg:hidden" />
      <div className={cn(svgFrame, "grid grid-cols-1 lg:grid-cols-2")}>
        <section aria-label={svgPreviewCopy.codeLabel} className={cn(paneClass(pane === "code"), "lg:border-r lg:border-separator")}>
          <SvgCodeToolbar
            size={document.status === "valid" ? document.size : null}
            colors={colors}
            colorsOpen={colorsOpen}
            estimate={estimate}
            disabled={!editable}
            onRotate={source.rotate}
            onFlip={source.flip}
            onToggleColors={() => setColorsOpen(!colorsOpen)}
            onOptimize={source.optimize}
            onPrettify={source.prettify}
          />
          {colorsOpen && editable && (
            <div className="border-b border-separator">
              <SvgColorStrip colors={colors} onChange={source.recolor} />
            </div>
          )}
          <div className="relative flex min-h-0 flex-1 flex-col">
            <SvgCodeEditor value={source.text} wrap={wrap} onChange={source.setText} onCursor={setCursor} />
            {empty && <SvgEmptyState onText={source.loadText} onOpen={open} dragging={isDragging} />}
          </div>
          <SvgCodeFooter
            text={source.text}
            fileName={downloadName}
            cursor={cursor}
            wrap={wrap}
            onWrap={setWrap}
            onClear={source.clear}
            onOpen={open}
          />
        </section>
        <section aria-label={svgPreviewCopy.previewLabel} className={paneClass(pane === "preview")}>
          <SvgOutputPane document={document} fileName={source.fileName} downloadName={downloadName} />
        </section>
      </div>
      <p className="text-center text-xs text-tertiary">{svgPreviewCopy.privacy}</p>
    </div>
  );
}
