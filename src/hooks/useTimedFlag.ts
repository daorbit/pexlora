"use client";

import { useCallback, useEffect, useState } from "react";

export function useTimedFlag(duration = 1600) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => setActive(false), duration);
    return () => window.clearTimeout(timer);
  }, [active, duration]);

  const trigger = useCallback(() => setActive(true), []);

  return [active, trigger] as const;
}
