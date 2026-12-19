"use client";

import { useJourneyTracing } from "@/hooks/useJourneyTracing";

export function JourneyTracer() {
  useJourneyTracing();
  return null;
}
