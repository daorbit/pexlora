"use client";

import type { ReactNode } from "react";
import { AlignLeft, ArrowRight, FlipHorizontal2, FlipVertical2, Minimize2, Ruler, RotateCw } from "lucide-react";
import { svgPreviewCopy } from "@/content/svg-preview";
import type { OptimizeEstimate } from "@/hooks/useOptimizeEstimate";
import type { SvgSize } from "@/lib/files/vector/svg-document";
import type { SvgColor } from "@/lib/svg/svg-colors";
import type { SvgFlip } from "@/lib/svg/svg-format";
import { formatNumber } from "@/lib/svg/svg-numbers";
import { formatBytes } from "@/lib/utils/format-bytes";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/Button";
import { SvgColorDots } from "@/components/utility/svg/SvgColorDots";
import { svgPaneHeader } from "@/components/utility/svg/svg-preview-styles";

type SvgCodeToolbarProps = {
  size: SvgSize | null;
  colors: SvgColor[];
  colorsOpen: boolean;
  estimate: OptimizeEstimate | null;
  disabled: boolean;
  onRotate: () => void;
  onFlip: (flip: SvgFlip) => void;
  onToggleColors: () => void;
  onOptimize: () => void;
  onPrettify: () => void;
};

function ToolIcon({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled: boolean; children: ReactNode }) {
  return (
    <Button variant="icon" size="sm" aria-label={label} title={label} onClick={onClick} disabled={disabled} className="text-foreground">
      {children}
    </Button>
  );
}

export function SvgCodeToolbar({
  size,
  colors,
  colorsOpen,
  estimate,
  disabled,
  onRotate,
  onFlip,
  onToggleColors,
  onOptimize,
  onPrettify,
}: SvgCodeToolbarProps) {
  return (
    <div className={svgPaneHeader}>
      <ToolIcon label={svgPreviewCopy.rotate} onClick={onRotate} disabled={disabled}>
        <RotateCw className="size-[18px]" aria-hidden />
      </ToolIcon>
      <ToolIcon label={svgPreviewCopy.flips.horizontal} onClick={() => onFlip("horizontal")} disabled={disabled}>
        <FlipHorizontal2 className="size-[18px]" aria-hidden />
      </ToolIcon>
      <ToolIcon label={svgPreviewCopy.flips.vertical} onClick={() => onFlip("vertical")} disabled={disabled}>
        <FlipVertical2 className="size-[18px]" aria-hidden />
      </ToolIcon>
      <button
        type="button"
        aria-expanded={colorsOpen}
        onClick={onToggleColors}
        disabled={disabled}
        className={cn(
          "inline-flex h-8 items-center gap-2 rounded-xl px-2.5 text-[13px] font-semibold text-foreground transition-colors hover:bg-fill disabled:opacity-40",
          colorsOpen && "bg-fill",
        )}
      >
        <SvgColorDots colors={colors} />
        {svgPreviewCopy.colorsLabel(colors.length)}
      </button>
      {size && (
        <span className="inline-flex items-center gap-1.5 px-2 text-[13px] font-medium text-foreground tabular-nums">
          <Ruler className="size-4 text-secondary" aria-hidden />
          {svgPreviewCopy.size(formatNumber(size.width), formatNumber(size.height))}
        </span>
      )}
      <div className="ml-auto flex items-center gap-1">
        <Button variant="secondary" size="sm" onClick={onOptimize} disabled={disabled}>
          <Minimize2 className="size-3.5" aria-hidden />
          {svgPreviewCopy.optimize}
          {estimate && estimate.saved > 0 && (
            <span className="hidden items-center gap-1 rounded-md bg-success-soft px-1.5 py-0.5 text-[11px] font-semibold text-success tabular-nums sm:inline-flex">
              {formatBytes(estimate.before)}
              <ArrowRight className="size-3" aria-hidden />
              {formatBytes(estimate.after)}
              <span>{svgPreviewCopy.savedPercent(estimate.saved)}</span>
            </span>
          )}
        </Button>
        <Button variant="secondary" size="sm" onClick={onPrettify} disabled={disabled}>
          <AlignLeft className="size-3.5" aria-hidden />
          {svgPreviewCopy.prettify}
        </Button>
      </div>
    </div>
  );
}
