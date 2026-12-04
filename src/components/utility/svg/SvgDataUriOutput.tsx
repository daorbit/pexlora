"use client";

import { useMemo, useState } from "react";
import { svgPreviewCopy } from "@/content/svg-preview";
import { DATA_URI_ENCODINGS, cssBackground, svgDataUri, type DataUriEncoding } from "@/lib/svg/svg-data-uri";
import { Segmented } from "@/components/ui/Segmented";
import { SvgCodeBlock } from "@/components/utility/svg/SvgCodeBlock";

const encodingOptions = DATA_URI_ENCODINGS.map((value) => ({ value, label: svgPreviewCopy.encodings[value] }));

export function SvgDataUriOutput({ text }: { text: string }) {
  const [encoding, setEncoding] = useState<DataUriEncoding>("url");
  const uri = useMemo(() => svgDataUri(text, encoding), [text, encoding]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="px-4 pt-3">
        <Segmented label={svgPreviewCopy.encodingLabel} value={encoding} options={encodingOptions} onChange={setEncoding} size="sm" />
      </div>
      <SvgCodeBlock label={svgPreviewCopy.dataUri} value={uri} wrap />
      <SvgCodeBlock label={svgPreviewCopy.css} value={cssBackground(uri)} wrap />
    </div>
  );
}
