export const analyticsConfig = {
  trackerSrc: "https://quantalog-be.daorbit.in/tracker.js",
  siteId: "fY0q62_Tln7senc9",
  gtmId: "GTM-5P46JHFG",
  traceUrl: "https://analytics.fabbuilder.com/api/tenant/6b1250ff7ddd8ad84d81bf3e/trace",
  pageViewAction: "page_view",
  traceTimeoutMs: 5000,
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
  planSelect: "plan_select",
  checkoutOpen: "checkout_open",
  checkoutDismiss: "checkout_dismiss",
  checkoutFailed: "checkout_failed",
  paymentPending: "payment_pending",
  purchase: "purchase",
  login: "login",
  signUpSubmit: "sign_up_submit",
  signUp: "sign_up",
  googleSignInClick: "google_sign_in_click",
  passwordResetRequest: "password_reset_request",
  passwordReset: "password_reset",
  signOut: "sign_out",
  feedbackSubmit: "feedback_submit",
  profileSubmit: "profile_submit",
  passwordChangeSubmit: "password_change_submit",
} as const;

export type AnalyticsEvent = (typeof analyticsEvents)[keyof typeof analyticsEvents];
