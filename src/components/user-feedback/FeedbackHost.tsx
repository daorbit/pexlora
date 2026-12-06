"use client";

import { useSyncExternalStore } from "react";
import { closeFeedback, getFeedbackDraft, getServerFeedbackDraft, subscribeFeedback } from "@/lib/user-feedback/store";
import { FeedbackDialog } from "@/components/user-feedback/FeedbackDialog";

export function FeedbackHost() {
  const draft = useSyncExternalStore(subscribeFeedback, getFeedbackDraft, getServerFeedbackDraft);
  if (!draft) return null;
  return <FeedbackDialog key={`${draft.kind}:${draft.message}`} initial={draft} onClose={closeFeedback} />;
}
