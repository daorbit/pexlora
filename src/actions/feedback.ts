"use server";

import { feedbackCopy } from "@/content/feedback";
import { getCurrentUser } from "@/lib/auth/dal";
import { actionRateLimit } from "@/lib/security/action-limit";
import { feedbackSchema, type FeedbackInput } from "@/lib/validations/feedback";
import { saveFeedback } from "@/services/feedback.service";

export type FeedbackResult = { ok: true } | { ok: false; message: string };

export async function submitFeedback(input: FeedbackInput): Promise<FeedbackResult> {
  const parsed = feedbackSchema.safeParse({
    kind: String(input.kind ?? ""),
    message: String(input.message ?? ""),
    email: String(input.email ?? ""),
    page: String(input.page ?? ""),
  });
  if (!parsed.success) return { ok: false, message: feedbackCopy.invalid };

  const limited = await actionRateLimit("feedback");
  if (limited) return { ok: false, message: limited };

  try {
    const user = await getCurrentUser().catch(() => null);
    await saveFeedback(parsed.data, user?.id ?? null);
    return { ok: true };
  } catch (error) {
    console.error("Feedback failed", error instanceof Error ? error.message : error);
    return { ok: false, message: feedbackCopy.failed };
  }
}
