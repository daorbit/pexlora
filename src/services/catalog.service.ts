import "server-only";
import { jwtVerify } from "jose";
import { CATALOG_ISSUER, CATALOG_SUBJECT, CATALOG_TIMEOUT_MS } from "@/config/catalog";
import { CURRENCIES, type PriceMap } from "@/config/currency";
import { DEFAULT_PLAN_PRICES, isPlanId, type PlanPrices } from "@/config/plans";
import { env } from "@/lib/env";
import { PLATFORM_AUDIENCE, platformKeyResolver } from "@/lib/platform/auth";

type CatalogPlan = { key: string; prices: Partial<Record<string, number>> };

type CatalogPayload = { version: number; plans: CatalogPlan[] };

export type PlanCatalog = { version: number | null; prices: PlanPrices };

function validPrices(prices: CatalogPlan["prices"]): PriceMap | null {
  const map = {} as PriceMap;
  for (const currency of CURRENCIES) {
    const amount = prices[currency];
    if (typeof amount !== "number" || !Number.isInteger(amount) || amount <= 0) return null;
    map[currency] = amount;
  }
  return map;
}

export async function fetchPlanCatalog(): Promise<PlanCatalog> {
  const response = await fetch(env.catalogUrl, { signal: AbortSignal.timeout(CATALOG_TIMEOUT_MS), cache: "no-store" });
  if (!response.ok) throw new Error(`catalog answered ${response.status}`);
  const { token } = (await response.json()) as { token?: string };
  if (!token) throw new Error("catalog has no token");

  const { payload } = await jwtVerify(token, platformKeyResolver(), {
    issuer: CATALOG_ISSUER,
    audience: PLATFORM_AUDIENCE,
    subject: CATALOG_SUBJECT,
    algorithms: ["ES256"],
  });
  const catalog = payload.catalog as CatalogPayload | undefined;
  if (!catalog || !Array.isArray(catalog.plans)) throw new Error("catalog payload is malformed");

  const prices = structuredClone(DEFAULT_PLAN_PRICES);
  for (const plan of catalog.plans) {
    const map = isPlanId(plan.key) ? validPrices(plan.prices ?? {}) : null;
    if (map && isPlanId(plan.key)) prices[plan.key] = map;
  }
  return { version: catalog.version, prices };
}
