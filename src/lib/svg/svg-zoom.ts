import { SVG_ZOOM } from "@/config/limits";

export type SvgZoom = number | "fit";

type Size = { width: number; height: number };

const FIT_PADDING = 48;

const clamp = (value: number) => Math.min(SVG_ZOOM.max, Math.max(SVG_ZOOM.min, value));

export function fitPercent(natural: Size, area: Size | null) {
  if (!area) return SVG_ZOOM.default;
  const scale = Math.min((area.width - FIT_PADDING) / natural.width, (area.height - FIT_PADDING) / natural.height);
  return clamp(Math.floor(scale * 100));
}

export function stepZoom(current: number, direction: 1 | -1) {
  const next = direction > 0 ? Math.floor(current / SVG_ZOOM.step + 1) : Math.ceil(current / SVG_ZOOM.step - 1);
  return clamp(next * SVG_ZOOM.step);
}
