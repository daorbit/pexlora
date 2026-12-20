import { isPlanId, type PlanId } from "@/config/plans";
import { routes } from "@/config/site";
import { CHECKOUT_PARAM } from "@/lib/payments/checkout-intent";
import { NEXT_PARAM } from "@/lib/url/next-path";

type LinkClick = { dest: string; area: string; plan: PlanId | null };

const LINK_AREAS = [
  ["[role='dialog']", "dialog"],
  ["header", "header"],
  ["footer", "footer"],
  ["aside", "sidebar"],
  ["nav", "nav"],
] as const;

function readSelectedPlan(url: URL): PlanId | null {
  const next = url.searchParams.get(NEXT_PARAM);
  if (url.pathname !== routes.signUp || window.location.pathname !== routes.pricing || !next) return null;

  const plan = new URL(next, url.origin).searchParams.get(CHECKOUT_PARAM);
  return isPlanId(plan) ? plan : null;
}

function opensElsewhere(event: MouseEvent, link: HTMLAnchorElement) {
  const modified = event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
  return modified || link.hasAttribute("download") || (link.target !== "" && link.target !== "_self");
}

export function readLinkClick(event: MouseEvent): LinkClick | null {
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
  if (!link || "traced" in link.dataset || opensElsewhere(event, link)) return null;

  const url = new URL(link.href, window.location.origin);
  if (url.origin !== window.location.origin || url.pathname.startsWith("/api/")) return null;

  const area = LINK_AREAS.find(([selector]) => link.closest(selector))?.[1] ?? "page";
  return { dest: url.pathname, area, plan: readSelectedPlan(url) };
}
