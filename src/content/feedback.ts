import type { FeedbackKind } from "@/config/feedback";

export const feedbackCopy = {
  open: "Send Feedback",
  title: "Tell us what to fix or build",
  description: "We read every message. It goes straight to the people who build Pexlora.",
  kindLabel: "What is it about?",
  kinds: {
    idea: "Idea",
    problem: "Problem",
    tool: "New Tool",
    other: "Other",
  } satisfies Record<FeedbackKind, string>,
  messageLabel: "Your message",
  placeholders: {
    idea: "What would make Pexlora better for you?",
    problem: "What went wrong? Which tool, which file type, what did you expect?",
    tool: "Which tool do you need? For example: “remove background from a photo”.",
    other: "Anything you want to tell us.",
  } satisfies Record<FeedbackKind, string>,
  emailLabel: "Email (optional)",
  emailPlaceholder: "So we can reply",
  privacy: "Don't paste passwords or ID numbers. We store your message, the page you were on and your email if you add one.",
  send: "Send Feedback",
  cancel: "Cancel",
  close: "Close",
  sent: "Thanks, we got your feedback.",
  invalid: "Write a few words so we know what you mean.",
  failed: "We couldn't send that. Try again in a moment.",
  requestTool: "Request This Tool",
  requestToolPrefill: (query: string) => `I searched for “${query}” and want a tool for it.`,
  reportProblem: "Report This Problem",
  reportPrefill: (reference: string | null) =>
    reference ? `The page showed an error (reference ${reference}). What I was doing: ` : "The page showed an error. What I was doing: ",
};
