"use client";

import { useOverlayLock } from "@/hooks/useOverlayLock";

export function useModalDismiss(onClose: () => void) {
  useOverlayLock(true, onClose);
}
