"use client";

import { useCallback, useState } from "react";
import { SVG_PREVIEW_MAX_MB } from "@/config/limits";
import { SVG_MIME_TYPE } from "@/config/svg-preview";
import { svgPreviewCopy, svgSample, svgSampleName } from "@/content/svg-preview";
import { optimizeSvg } from "@/lib/svg/svg-optimize";
import { flipSvg, prettifySvg, rotateSvg, type SvgFlip } from "@/lib/svg/svg-format";
import { replaceColor } from "@/lib/svg/svg-colors";
import { toast } from "@/lib/toast/store";
import { byteSize } from "@/hooks/useOptimizeEstimate";
import { formatBytes } from "@/lib/utils/format-bytes";

const MAX_BYTES = SVG_PREVIEW_MAX_MB * 1024 * 1024;


const isSvgFile = (file: File) => file.type === SVG_MIME_TYPE || /\.svg$/i.test(file.name);

export function useSvgSource() {
  const [text, setText] = useState(svgSample);
  const [fileName, setFileName] = useState<string | null>(svgSampleName);

  const apply = useCallback(
    (change: (current: string) => string) => {
      try {
        setText(change(text));
      } catch {
        toast.error(svgPreviewCopy.invalid);
      }
    },
    [text],
  );

  const openFiles = useCallback(async (files: File[]) => {
    const file = files.find(isSvgFile);
    const error = !file ? svgPreviewCopy.notSvg : file.size > MAX_BYTES ? svgPreviewCopy.tooLarge : null;
    if (error || !file) {
      toast.error(error ?? svgPreviewCopy.notSvg);
      return;
    }
    setText(await file.text());
    setFileName(file.name);
  }, []);

  const optimize = useCallback(() => {
    try {
      const next = optimizeSvg(text);
      const before = byteSize(text);
      const after = byteSize(next);
      const saved = Math.max(0, Math.round((1 - after / before) * 100));
      const previous = text;
      setText(next);
      toast.undo(`${svgPreviewCopy.optimized(saved)} · ${formatBytes(before)} to ${formatBytes(after)}`, () => setText(previous));
    } catch {
      toast.error(svgPreviewCopy.invalid);
    }
  }, [text]);

  const clear = useCallback(() => {
    const previous = { text, fileName };
    setText("");
    setFileName(null);
    toast.undo(svgPreviewCopy.cleared, () => {
      setText(previous.text);
      setFileName(previous.fileName);
    });
  }, [text, fileName]);

  return {
    text,
    fileName,
    setText,
    clear,
    openFiles,
    optimize,
    prettify: () => apply(prettifySvg),
    rotate: () => apply(rotateSvg),
    flip: (flip: SvgFlip) => apply((current) => flipSvg(current, flip)),
    recolor: (key: string, next: string) => setText((current) => replaceColor(current, key, next)),
    loadText: (value: string) => {
      setText(value);
      setFileName(null);
    },
  };
}
