"use client";

import { useState } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { routes } from "@/config/site";
import { SVG_MIME_TYPE } from "@/config/svg-preview";
import { svgPreviewCopy } from "@/content/svg-preview";
import { FORMAT_EXTENSIONS, FORMAT_LABELS, FORMAT_MIME_TYPES } from "@/lib/image/formats";
import { DEFAULT_TOOL_OPTIONS, type SvgRasterOptions } from "@/lib/image/options";
import { toast } from "@/lib/toast/store";
import { withExtension } from "@/lib/utils/file-name";
import { saveFiles } from "@/lib/utils/save-file";
import { textLinkClass } from "@/components/ui/text-link-styles";
import { Button } from "@/components/ui/Button";
import { SvgOptionsBar } from "@/components/workspace/options/SvgOptionsBar";

type SvgImageExportProps = { text: string; fileName: string };

export function SvgImageExport({ text, fileName }: SvgImageExportProps) {
  const [options, setOptions] = useState<SvgRasterOptions>(DEFAULT_TOOL_OPTIONS.svg);
  const [saving, setSaving] = useState(false);
  const label = FORMAT_LABELS[options.format];

  const save = async () => {
    setSaving(true);
    try {
      const { rasterizeSvg } = await import("@/lib/files/vector/svg-rasterize");
      const { buffer } = await rasterizeSvg(new File([text], fileName, { type: SVG_MIME_TYPE }), options);
      const blob = new Blob([buffer], { type: FORMAT_MIME_TYPES[options.format] });
      const name = withExtension(fileName, FORMAT_EXTENSIONS[options.format]);
      await saveFiles([{ blob, name }], name);
    } catch {
      toast.error(svgPreviewCopy.pngFailed);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto p-4">
      <SvgOptionsBar options={options} onChange={setOptions} disabled={saving} />
      <Button size="md" onClick={save} loading={saving} className="w-full sm:w-auto sm:self-start">
        {!saving && <Download className="size-4" aria-hidden />}
        {svgPreviewCopy.pngSave(label)}
      </Button>
      <p className="text-[13px] text-secondary">
        {svgPreviewCopy.pngNote}{" "}
        <Link href={routes.svgToImage} className={textLinkClass}>
          {svgPreviewCopy.pngLink}
        </Link>
      </p>
    </div>
  );
}
