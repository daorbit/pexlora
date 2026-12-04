"use client";

import { useDeferredValue, useMemo } from "react";
import { useHydrated } from "@/hooks/useHydrated";
import { intrinsicSize, parseSvg, type SvgSize } from "@/lib/files/vector/svg-document";
import { svgDataUri } from "@/lib/svg/svg-data-uri";

export type SvgDocumentState =
  | { status: "empty" }
  | { status: "invalid" }
  | { status: "valid"; size: SvgSize; uri: string; text: string };

export function useSvgDocument(text: string): SvgDocumentState {
  const hydrated = useHydrated();
  const deferred = useDeferredValue(hydrated ? text : "");

  return useMemo(() => {
    if (!deferred.trim()) return { status: "empty" };
    try {
      const size = intrinsicSize(parseSvg(deferred));
      return { status: "valid", size, uri: svgDataUri(deferred, "base64"), text: deferred };
    } catch {
      return { status: "invalid" };
    }
  }, [deferred]);
}
