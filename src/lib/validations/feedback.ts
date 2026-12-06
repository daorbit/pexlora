import { z } from "zod";
import { ADMIN_FEEDBACK_PAGE_SIZE, FEEDBACK_KINDS, FEEDBACK_STATUSES, FEEDBACK_TEXT_LIMITS } from "@/config/feedback";
import { safeNextPath } from "@/lib/url/next-path";

export const feedbackSchema = z.object({
  kind: z.enum(FEEDBACK_KINDS),
  message: z.string().trim().min(FEEDBACK_TEXT_LIMITS.minMessage).max(FEEDBACK_TEXT_LIMITS.message),
  email: z.union([z.literal(""), z.email().max(FEEDBACK_TEXT_LIMITS.email)]),
  page: z
    .string()
    .max(FEEDBACK_TEXT_LIMITS.page)
    .transform((value) => safeNextPath(value.split(/[?#]/)[0]) ?? ""),
});

export const feedbackStatusSchema = z.enum(FEEDBACK_STATUSES);

export const feedbackIdsSchema = z.array(z.string().regex(/^[a-f0-9]{24}$/i)).min(1).max(ADMIN_FEEDBACK_PAGE_SIZE);

export type FeedbackInput = z.input<typeof feedbackSchema>;
export type ParsedFeedback = z.output<typeof feedbackSchema>;
