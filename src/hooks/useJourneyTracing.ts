"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { analyticsConfig } from "@/config/analytics";
import { visitPath } from "@/lib/analytics/journey";
import { describeLinkClick } from "@/lib/analytics/link-events";
import { traceAction } from "@/lib/analytics/trace";
import { track } from "@/lib/analytics/track";

function trackLinkClick(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
  if (!link || "tracked" in link.dataset) return;
  const click = describeLinkClick(link.href);
  if (click) track(click.event, click.props, { dest: click.dest });
}

export function useJourneyTracing() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    traceAction(analyticsConfig.pageViewAction, {}, { src: visitPath(pathname), dest: pathname });
  }, [pathname]);

  useEffect(() => {
    document.addEventListener("click", trackLinkClick, true);
    return () => document.removeEventListener("click", trackLinkClick, true);
  }, []);
}
