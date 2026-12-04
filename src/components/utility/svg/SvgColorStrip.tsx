"use client";

import { svgPreviewCopy } from "@/content/svg-preview";
import { toHexColor } from "@/lib/svg/css-color";
import type { SvgColor } from "@/lib/svg/svg-colors";

type SvgColorStripProps = {
  colors: SvgColor[];
  onChange: (key: string, next: string) => void;
};

export function SvgColorStrip({ colors, onChange }: SvgColorStripProps) {
  if (!colors.length) return <p className="px-4 py-2.5 text-[13px] text-tertiary">{svgPreviewCopy.noColors}</p>;

  return (
    <ul className="flex flex-wrap gap-2 px-3 py-2.5">
      {colors.map((color, index) => (
        <li key={index}>
          <label
            title={svgPreviewCopy.changeColor(color.value)}
            className="flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-separator bg-background pr-2.5 pl-1 text-[12.5px] focus-within:outline-2 focus-within:outline-ring hover:border-border-strong"
          >
            <svg viewBox="0 0 20 20" className="size-6 shrink-0" aria-hidden>
              <rect x="0.5" y="0.5" width="19" height="19" rx="5" fill={color.value} className="stroke-border-strong" />
            </svg>
            <span translate="no" className="notranslate font-mono">
              {color.value}
            </span>
            <input
              type="color"
              aria-label={svgPreviewCopy.changeColor(color.value)}
              value={toHexColor(color.value) ?? "#000000"}
              onChange={(event) => onChange(color.key, event.target.value)}
              className="sr-only"
            />
          </label>
        </li>
      ))}
    </ul>
  );
}
