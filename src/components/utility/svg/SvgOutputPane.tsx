"use client";

import { useRef, useState } from "react";
import { SVG_ZOOM } from "@/config/limits";
import { SVG_OUTPUTS, type SvgBackground, type SvgOutput } from "@/config/svg-preview";
import { svgPreviewCopy } from "@/content/svg-preview";
import { useElementSize } from "@/hooks/useElementSize";
import type { SvgDocumentState } from "@/hooks/useSvgDocument";
import { fitPercent, type SvgZoom } from "@/lib/svg/svg-zoom";
import { cn } from "@/lib/utils/cn";
import { Segmented } from "@/components/ui/Segmented";
import { SvgComponentOutput } from "@/components/utility/svg/SvgComponentOutput";
import { SvgDataUriOutput } from "@/components/utility/svg/SvgDataUriOutput";
import { SvgImageExport } from "@/components/utility/svg/SvgImageExport";
import { SvgPreviewCanvas } from "@/components/utility/svg/SvgPreviewCanvas";
import { SvgPreviewControls } from "@/components/utility/svg/SvgPreviewControls";
import { svgPaneHeader } from "@/components/utility/svg/svg-preview-styles";

const outputOptions = SVG_OUTPUTS.map((value) => ({ value, label: svgPreviewCopy.outputs[value] }));

type SvgOutputPaneProps = {
  document: SvgDocumentState;
  fileName: string | null;
  downloadName: string;
};

export function SvgOutputPane({ document, fileName, downloadName }: SvgOutputPaneProps) {
  const [output, setOutput] = useState<SvgOutput>("preview");
  const [zoom, setZoom] = useState<SvgZoom>("fit");
  const [background, setBackground] = useState<SvgBackground>("checker");
  const areaRef = useRef<HTMLDivElement>(null);
  const area = useElementSize(areaRef);
  const valid = document.status === "valid";
  const percent = !valid ? SVG_ZOOM.default : zoom === "fit" ? fitPercent(document.size, area) : zoom;
  const showPreview = output === "preview" || !valid;

  return (
    <>
      <div className={svgPaneHeader}>
        <Segmented
          label={svgPreviewCopy.outputsLabel}
          value={output}
          options={outputOptions}
          onChange={setOutput}
          layout="chips"
          className="w-full sm:w-auto"
        />
      </div>
      <div className={cn("min-h-0 flex-1 flex-col", showPreview ? "flex" : "hidden")}>
        <SvgPreviewCanvas areaRef={areaRef} document={document} percent={percent} background={background} />
        <SvgPreviewControls
          percent={percent}
          zoom={zoom}
          background={background}
          disabled={!valid}
          onZoom={setZoom}
          onBackground={setBackground}
        />
      </div>
      {valid && (output === "react" || output === "react-native") && (
        <SvgComponentOutput text={document.text} fileName={fileName} target={output} />
      )}
      {valid && output === "png" && <SvgImageExport text={document.text} fileName={downloadName} />}
      {valid && output === "data-uri" && <SvgDataUriOutput text={document.text} />}
    </>
  );
}
