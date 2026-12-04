"use client";

import { useMemo } from "react";
import type { SvgDocumentState } from "@/hooks/useSvgDocument";
import { optimizeSvg } from "@/lib/svg/svg-optimize";

export type OptimizeEstimate = { before: number; after: number; saved: number };

export const byteSize =(text: string) => new Blob([text]).size;

export function useOptimizeEstimate(document: SvgDocumentState): OptimizeEstimate | null {
  const text = document.status === "valid" ? document.text : null;

  return useMemo(() => {
    if (!text) return null;
    try {
      const before = byteSize(text);
      const after = byteSize(optimizeSvg(text));
      return { before, after, saved: Math.max(0, Math.round((1 - after / before) * 100)) };
    } catch {
      return null;
    }
  }, [text]);
}
