import { analyticsConfig, analyticsEvents, type AnalyticsEvent } from "@/config/analytics";
import { clickAction } from "@/lib/analytics/click-action";
import { pushDataLayer } from "@/lib/analytics/data-layer";
import { markVisitTraced } from "@/lib/analytics/journey";
import { traceAction, type TraceRoute } from "@/lib/analytics/trace";

type Props = Record<string, string | number | boolean>;

type Tracker = { track: (name: string, props?: Props) => void };

const pending: { name: AnalyticsEvent; props: Props }[] = [];
let retries = 0;
let timer: ReturnType<typeof setTimeout> | null = null;

function tracker() {
  return (window as Window & { rta?: Tracker }).rta;
}

function flush() {
  timer = null;
  const target = tracker();
  if (target) {
    for (const event of pending.splice(0)) target.track(event.name, event.props);
    return;
  }
  if (retries++ < analyticsConfig.maxRetries) timer = setTimeout(flush, analyticsConfig.retryMs);
  else pending.length = 0;
}

export function traceClick(href: string, area: string) {
  const dest = new URL(href, window.location.origin).pathname;
  if (dest === window.location.pathname) return;
  traceAction(clickAction(dest), { area }, { dest });
  markVisitTraced(dest);
}

export function track(name: AnalyticsEvent, props: Props = {}, route?: TraceRoute) {
  if (typeof window === "undefined") return;
  if (name !== analyticsEvents.toolOpen) traceAction(name, props, route);
  const { pathname } = window.location;
  const { src = pathname, dest = pathname } = route ?? {};
  if (src !== dest) markVisitTraced(dest);
  try {
    pushDataLayer(name, props);
  } catch {}
  try {
    const target = tracker();
    if (target && !pending.length) return target.track(name, props);
    if (pending.length < analyticsConfig.queueLimit) pending.push({ name, props });
    timer ??= setTimeout(flush, 0);
  } catch {}
}
