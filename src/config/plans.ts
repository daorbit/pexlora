import type { PriceMap } from "@/config/currency";
import type { FileKind } from "@/config/file-formats";

export const PLAN_IDS = ["pro-7", "pro-30", "pro-365", "pro-lifetime"] as const;
export type PlanId = (typeof PLAN_IDS)[number];

export type Plan = {
  id: PlanId;
  days: number | null;
  featured?: boolean;
};

export const PLANS: Record<PlanId, Plan> = {
  "pro-7": { id: "pro-7", days: 7 },
  "pro-30": { id: "pro-30", days: 30 },
  "pro-365": { id: "pro-365", days: 365, featured: true },
  "pro-lifetime": { id: "pro-lifetime", days: null },
};

export type PlanPrices = Record<PlanId, PriceMap>;

export const DEFAULT_PLAN_PRICES: PlanPrices = {
  "pro-7": { INR: 4_900, USD: 99 },
  "pro-30": { INR: 9_900, USD: 199 },
  "pro-365": { INR: 49_900, USD: 599 },
  "pro-lifetime": { INR: 149_900, USD: 1_799 },
};

export const PRO_LIMITS = { files: 2_000, ai: 100 } as const;

export const PRO_TRIAL_DAYS = 3;

export const PRO_FILES_PER_BATCH = 50;

export const PRO_PARALLEL_FILE_JOBS = 6;

export const PRO_LOCAL_FILE_SIZE_LIMITS_MB: Record<FileKind, number> = {
  image: 20,
  vector: 20,
  pdf: 500,
  office: 500,
  sheet: 200,
  audio: 1024,
  video: 2048,
};

export const PLAN_TIERS = ["pro"] as const;
export type PlanTier = (typeof PLAN_TIERS)[number];

export const PURCHASE_STATUSES = ["created", "paid", "failed", "refunded"] as const;
export type PurchaseStatus = (typeof PURCHASE_STATUSES)[number];

export const PAYMENT_APP_TAG = "pexlora";

export const REFUND_WINDOW_DAYS = 7;

export function isPlanId(value: unknown): value is PlanId {
  return PLAN_IDS.includes(value as PlanId);
}
