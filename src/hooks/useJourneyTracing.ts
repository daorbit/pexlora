"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { analyticsConfig, analyticsEvents } from "@/config/analytics";
import { routes } from "@/config/site";
import { isVisitTraced, visitPath } from "@/lib/analytics/journey";
import { readSelectedPlan } from "@/lib/analytics/link-events";
import { traceAction } from "@/lib/analytics/trace";
import { track } from "@/lib/analytics/track";

function trackPlanClick(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
  const plan = link && readSelectedPlan(link.href);
  if (plan) track(analyticsEvents.planSelect, { plan }, { dest: routes.signUp });
}

export function useJourneyTracing() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    const traced = isVisitTraced(pathname);
    const src = visitPath(pathname);
    if (!traced) traceAction(analyticsConfig.pageViewAction, {}, { src, dest: pathname });
  }, [pathname]);

  useEffect(() => {
    document.addEventListener("click", trackPlanClick, true);
    return () => document.removeEventListener("click", trackPlanClick, true);
  }, []);
}
