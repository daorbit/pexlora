import { analyticsEvents, type AnalyticsEvent } from "@/config/analytics";
import { isPlanId } from "@/config/plans";
import { routes } from "@/config/site";
import type { TraceParams } from "@/lib/analytics/trace";
import { CHECKOUT_PARAM } from "@/lib/payments/checkout-intent";
import { NEXT_PARAM } from "@/lib/url/next-path";

type LinkEvent = { event: AnalyticsEvent; dest: string; props?: TraceParams };

const linkEvents: Partial<Record<string, AnalyticsEvent>> = {
  [routes.pricing]: analyticsEvents.pricingClick,
  [routes.signUp]: analyticsEvents.signUpClick,
  [routes.signIn]: analyticsEvents.loginClick,
};

function readPlan(url: URL) {
  const next = url.searchParams.get(NEXT_PARAM);
  const plan = next ? new URL(next, url.origin).searchParams.get(CHECKOUT_PARAM) : null;
  return isPlanId(plan) ? plan : null;
}

export function describeLinkClick(href: string): LinkEvent | null {
  const url = new URL(href, window.location.origin);
  if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return null;

  const event = linkEvents[url.pathname];
  if (!event) return null;

  const plan = readPlan(url);
  if (plan) return { event: analyticsEvents.planSelect, dest: url.pathname, props: { plan } };
  return { event, dest: url.pathname };
}
