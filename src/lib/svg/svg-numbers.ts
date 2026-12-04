import { SVG_NUMBER_PRECISION } from "@/config/limits";

const DECIMAL = /-?\d*\.\d+(?:e[-+]?\d+)?/gi;

export function formatNumber(value: number) {
  const rounded = Number(value.toFixed(SVG_NUMBER_PRECISION));
  return String(Object.is(rounded, -0) ? 0 : rounded).replace(/^(-?)0\./, "$1.");
}

export function roundNumbers(text: string) {
  return text.replace(DECIMAL, (match) => formatNumber(Number(match)));
}

export function tidyList(text: string) {
  return text.replace(/\s*,\s*/g, ",").replace(/\s+/g, " ").trim();
}

export function tidyPathData(text: string) {
  return tidyList(roundNumbers(text)).replace(/\s*([a-df-zA-DF-Z])\s*/g, "$1");
}
