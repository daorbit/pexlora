export const analyticsConfig = {
  trackerSrc: "https://quantalog-be.daorbit.in/tracker.js",
  siteId: "fY0q62_Tln7senc9",
  gtmId: "GTM-5P46JHFG",
  queueLimit: 50,
  retryMs: 1500,
  maxRetries: 20,
} as const;

export const analyticsEvents = {
  toolOpen: "tool_open",
  filesAdded: "files_added",
  toolRun: "tool_run",
  toolDone: "tool_done",
  fileSave: "file_save",
  limitHit: "limit_hit",
  upsellClick: "upsell_click",
  checkoutOpen: "checkout_open",
  checkoutDismiss: "checkout_dismiss",
  checkoutFailed: "checkout_failed",
  purchase: "purchase",
} as const;

export type AnalyticsEvent = (typeof analyticsEvents)[keyof typeof analyticsEvents];
