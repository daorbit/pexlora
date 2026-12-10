"use client";

import { useEffect, useState } from "react";

export type ImagePreview = { url: string; width: number; height: number };

type PreviewState = { file: Blob; preview: ImagePreview | null };

export function useImagePreviewStatus(file?: Blob | null) {
  const [state, setState] = useState<PreviewState | null>(null);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => setState({ file, preview: { url, width: image.naturalWidth, height: image.naturalHeight } });
    image.onerror = () => setState({ file, preview: null });
    image.src = url;
    return () => {
      image.onload = null;
      image.onerror = null;
      URL.revokeObjectURL(url);
    };
  }, [file]);

  const current = file && state?.file === file ? state : null;
  return { preview: current?.preview ?? null, failed: Boolean(current && !current.preview) };
}

export function useImagePreview(file?: Blob | null) {
  return useImagePreviewStatus(file).preview;
}
