export const FEEDBACK_KINDS = ["idea", "problem", "tool", "other"] as const;
export type FeedbackKind = (typeof FEEDBACK_KINDS)[number];

export const FEEDBACK_STATUSES = ["new", "done"] as const;
export type FeedbackStatus = (typeof FEEDBACK_STATUSES)[number];

export const FEEDBACK_TEXT_LIMITS = { message: 1000, email: 254, page: 300, minMessage: 5 } as const;

export const ADMIN_FEEDBACK_PAGE_SIZE = 25;

export const ADMIN_FEEDBACK_FILTERS = ["all", ...FEEDBACK_STATUSES] as const;
export type AdminFeedbackFilter = (typeof ADMIN_FEEDBACK_FILTERS)[number];
