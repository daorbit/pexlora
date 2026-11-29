import type { PlanId } from "@/config/plans";
import type { PlanGem } from "@/components/icons/PlanGemIcon";

export const planGems: Record<PlanId, PlanGem> = {
  "pro-7": "violet",
  "pro-30": "rose",
  "pro-365": "lime",
  "pro-lifetime": "amber",
};

export const planTones: Record<PlanId, { tint: string; text: string }> = {
  "pro-7": { tint: "tone-violet tile-tint", text: "tone-violet tone-text" },
  "pro-30": { tint: "tone-rose tile-tint", text: "tone-rose tone-text" },
  "pro-365": { tint: "tone-lime tile-tint", text: "text-accent-text" },
  "pro-lifetime": { tint: "tone-amber tile-tint", text: "tone-amber tone-text" },
};

export const planLayout: Record<PlanId, { card: string; compact: boolean }> = {
  "pro-7": { card: "order-3 lg:order-none", compact: true },
  "pro-30": { card: "order-2 col-span-2 md:col-span-1 lg:order-none", compact: false },
  "pro-365": { card: "order-1 col-span-2 md:col-span-1 lg:order-none", compact: false },
  "pro-lifetime": { card: "order-4 lg:order-none", compact: true },
};
