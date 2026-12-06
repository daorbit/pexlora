"use client";

import { useClientCheck } from "@/hooks/useClientCheck";
import { canSaveToPhotos } from "@/lib/utils/save-file";

export function useCanSaveToPhotos() {
  return useClientCheck(canSaveToPhotos);
}
