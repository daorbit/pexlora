"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { analyticsConfig, analyticsEvents } from "@/config/analytics";
import { isVisitTraced, visitPath } from "@/lib/analytics/journey";
import { readLinkClick } from "@/lib/analytics/link-events";
import { traceAction } from "@/lib/analytics/trace";
import { track, traceClick } from "@/lib/analytics/track";

function onLinkClick(event: MouseEvent) {
  const click = readLinkClick(event);
  if (!click) return;
  const { dest, area, plan } = click;
  if (plan) track(analyticsEvents.planSelect, { plan }, { dest });
  else traceClick(dest, area);
}

export function useJourneyTracing() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    const src = visitPath(pathname);
    window.setTimeout(() => {
      if (!isVisitTraced(pathname)) traceAction(analyticsConfig.pageViewAction, {}, { src, dest: pathname });
    }, 0);
  }, [pathname]);

  useEffect(() => {
    document.addEventListener("click", onLinkClick, true);
    return () => document.removeEventListener("click", onLinkClick, true);
  }, []);
}
