"use client";

import { useEffect, useRef } from "react";

const MIN_REMAINING_MS = 1000;

export function usePausableTimeout(onDone: () => void, duration: number, paused: boolean) {
  const remaining = useRef(duration);

  useEffect(() => {
    if (paused) return;
    const started = performance.now();
    const timer = window.setTimeout(onDone, remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(MIN_REMAINING_MS, remaining.current - (performance.now() - started));
    };
  }, [onDone, paused]);
}
