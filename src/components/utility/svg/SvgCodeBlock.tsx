"use client";

import { Download } from "lucide-react";
import { svgPreviewCopy } from "@/content/svg-preview";
import { downloadText } from "@/lib/utils/text-actions";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { svgCodeBlock } from "@/components/utility/svg/svg-preview-styles";

type SvgCodeBlockProps = {
  label: string;
  value: string;
  fileName?: string;
  wrap?: boolean;
};

export function SvgCodeBlock({ label, value, fileName, wrap = false }: SvgCodeBlockProps) {
  return (
    <section className="flex min-h-0 flex-1 flex-col">
      <header className="flex items-center justify-between gap-2 px-4 pt-3 pb-1">
        <h3 className="text-[13px] font-semibold text-secondary">{label}</h3>
        <div className="flex items-center gap-2">
          <CopyButton value={value} label={svgPreviewCopy.copy} />
          {fileName && (
            <Button variant="secondary" size="sm" onClick={() => downloadText(value, fileName)}>
              <Download className="size-3.5" aria-hidden />
              {svgPreviewCopy.download}
            </Button>
          )}
        </div>
      </header>
      <pre translate="no" className={svgCodeBlock(wrap)}>
        {value}
      </pre>
    </section>
  );
}
