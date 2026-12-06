import type { FeedbackKind } from "@/config/feedback";

export type FeedbackDraft = { kind: FeedbackKind; message: string };

const listeners = new Set<() => void>();
let draft: FeedbackDraft | null = null;

function emit() {
  listeners.forEach((listener) => listener());
}

export function openFeedback(initial: Partial<FeedbackDraft> = {}) {
  draft = { kind: initial.kind ?? "idea", message: initial.message ?? "" };
  emit();
}

export function closeFeedback() {
  draft = null;
  emit();
}

export function subscribeFeedback(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getFeedbackDraft() {
  return draft;
}

export function getServerFeedbackDraft() {
  return null;
}
