import { isPlanId, PRO_TRIAL_DAYS, type PlanId, type PlanTier } from "@/config/plans";

const DAY_MS = 24 * 60 * 60 * 1000;

export type TrialSource = { trialEndsAt?: Date | string | null };

export function newTrialEnd(now = Date.now()) {
  return new Date(now + PRO_TRIAL_DAYS * DAY_MS);
}

export function activeTrial({ trialEndsAt }: TrialSource, now = Date.now()): string | null {
  if (!trialEndsAt) return null;
  const end = new Date(trialEndsAt);
  return end.getTime() > now ? end.toISOString() : null;
}

export type PlanSource = {
  plan?: { tier?: string | null; id?: string | null; expiresAt?: Date | string | null } | null;
};

export type ActivePlan = { tier: PlanTier; id: PlanId; expiresAt: string | null };

export function activePlan({ plan }: PlanSource, now = Date.now()): ActivePlan | null {
  if (plan?.tier !== "pro") return null;
  if (!plan.expiresAt) return { tier: "pro", id: "pro-lifetime", expiresAt: null };
  const expiresAt = new Date(plan.expiresAt);
  if (expiresAt.getTime() <= now) return null;
  return { tier: "pro", id: isPlanId(plan.id) ? plan.id : "pro-365", expiresAt: expiresAt.toISOString() };
}
