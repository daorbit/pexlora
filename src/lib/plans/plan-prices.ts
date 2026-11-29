import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CATALOG_TAG } from "@/config/catalog";
import { DEFAULT_PLAN_PRICES } from "@/config/plans";
import { fetchPlanCatalog, type PlanCatalog } from "@/services/catalog.service";

let lastGood: PlanCatalog | null = null;

export async function getPlanCatalog(): Promise<PlanCatalog> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CATALOG_TAG);
  try {
    lastGood = await fetchPlanCatalog();
    return lastGood;
  } catch (error) {
    console.warn("Plan catalogue unavailable, using the last known prices", error instanceof Error ? error.message : error);
    return lastGood ?? { version: null, prices: DEFAULT_PLAN_PRICES };
  }
}
