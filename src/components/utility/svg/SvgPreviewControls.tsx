"use client";

import { Maximize, Scan, ZoomIn, ZoomOut } from "lucide-react";
import { SVG_ZOOM } from "@/config/limits";
import { SVG_BACKGROUNDS, type SvgBackground } from "@/config/svg-preview";
import { svgPreviewCopy } from "@/content/svg-preview";
import { cn } from "@/lib/utils/cn";
import { stepZoom, type SvgZoom } from "@/lib/svg/svg-zoom";
import { Button } from "@/components/ui/Button";
import { svgBackgrounds, svgPaneFooter, svgSwatch } from "@/components/utility/svg/svg-preview-styles";

type SvgPreviewControlsProps = {
  percent: number;
  zoom: SvgZoom;
  background: SvgBackground;
  disabled: boolean;
  onZoom: (zoom: SvgZoom) => void;
  onBackground: (background: SvgBackground) => void;
};

export function SvgPreviewControls({ percent, zoom, background, disabled, onZoom, onBackground }: SvgPreviewControlsProps) {
  return (
    <div className={svgPaneFooter}>
      <div className="flex items-center gap-0.5">
        <Button
          variant="icon"
          size="sm"
          aria-label={svgPreviewCopy.zoomOut}
          title={svgPreviewCopy.zoomOut}
          onClick={() => onZoom(stepZoom(percent, -1))}
          disabled={disabled || percent <= SVG_ZOOM.min}
        >
          <ZoomOut className="size-4" aria-hidden />
        </Button>
        <span className="w-12 text-center text-[13px] font-semibold tabular-nums" aria-live="polite">
          {svgPreviewCopy.zoom(percent)}
        </span>
        <Button
          variant="icon"
          size="sm"
          aria-label={svgPreviewCopy.zoomIn}
          title={svgPreviewCopy.zoomIn}
          onClick={() => onZoom(stepZoom(percent, 1))}
          disabled={disabled || percent >= SVG_ZOOM.max}
        >
          <ZoomIn className="size-4" aria-hidden />
        </Button>
        <Button
          variant="icon"
          size="sm"
          aria-label={svgPreviewCopy.zoomReset}
          title={svgPreviewCopy.zoomReset}
          onClick={() => onZoom(SVG_ZOOM.default)}
          disabled={disabled}
          className={cn(zoom === SVG_ZOOM.default && "bg-fill text-foreground")}
        >
          <Scan className="size-4" aria-hidden />
        </Button>
        <Button
          variant="icon"
          size="sm"
          aria-label={svgPreviewCopy.fit}
          title={svgPreviewCopy.fit}
          onClick={() => onZoom("fit")}
          disabled={disabled}
          className={cn(zoom === "fit" && "bg-fill text-foreground")}
        >
          <Maximize className="size-4" aria-hidden />
        </Button>
      </div>
      <div role="radiogroup" aria-label={svgPreviewCopy.backgroundsLabel} className="ml-auto flex items-center gap-1.5">
        {SVG_BACKGROUNDS.map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={option === background}
            aria-label={svgPreviewCopy.backgrounds[option]}
            title={svgPreviewCopy.backgrounds[option]}
            onClick={() => onBackground(option)}
            className={cn(svgSwatch(option === background), svgBackgrounds[option])}
          />
        ))}
      </div>
    </div>
  );
}
