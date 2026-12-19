import { isPlanId, type PlanId } from "@/config/plans";
import { routes } from "@/config/site";
import { CHECKOUT_PARAM } from "@/lib/payments/checkout-intent";
import { NEXT_PARAM } from "@/lib/url/next-path";

export function readSelectedPlan(href: string): PlanId | null {
  const url = new URL(href, window.location.origin);
  const next = url.searchParams.get(NEXT_PARAM);
  if (url.pathname !== routes.signUp || window.location.pathname !== routes.pricing || !next) return null;

  const plan = new URL(next, url.origin).searchParams.get(CHECKOUT_PARAM);
  return isPlanId(plan) ? plan : null;
}
