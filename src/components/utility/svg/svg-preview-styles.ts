import type { SvgBackground } from "@/config/svg-preview";
import type { SvgTokenKind } from "@/lib/svg/svg-highlight";
import { cn } from "@/lib/utils/cn";

export const svgFrame = "overflow-hidden rounded-[22px] border border-separator bg-surface";

export const svgPaneHeader = "flex min-h-12 flex-wrap items-center gap-1 border-b border-separator px-2.5 py-1.5";

export const svgPaneFooter = "flex flex-wrap items-center gap-2 border-t border-separator px-3 py-2.5";

export const svgBackgrounds: Record<SvgBackground, string> = {
  checker: "checkerboard",
  white: "bg-white",
  light: "bg-[#e7e5dd]",
  dark: "bg-[#2a2c26]",
  black: "bg-black",
};

export const svgTokenClasses: Record<SvgTokenKind, string> = {
  tag: "text-danger",
  attr: "text-warning",
  value: "text-success",
  punct: "text-tertiary",
  comment: "text-tertiary",
  text: "text-foreground",
};

export function svgEditorText(wrap: boolean) {
  return cn(
    "py-3 pr-4 pl-13 font-mono text-[13px] leading-6 [tab-size:2]",
    wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre",
  );
}

export const svgSwatch = (active: boolean) =>
  cn(
    "size-7 shrink-0 rounded-lg border transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    active ? "border-foreground ring-2 ring-primary" : "border-border-strong",
  );

export const svgCodeBlock = (wrap: boolean) =>
  cn(
    "notranslate min-h-0 flex-1 overflow-auto px-4 py-3 font-mono text-[12.5px] leading-6 text-foreground",
    wrap ? "whitespace-pre-wrap break-all" : "whitespace-pre",
  );
