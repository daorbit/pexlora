"use client";

import { usePathname } from "next/navigation";
import { useState, useTransition } from "react";
import { submitFeedback } from "@/actions/feedback";
import { analyticsEvents } from "@/config/analytics";
import { FEEDBACK_TEXT_LIMITS, type FeedbackKind } from "@/config/feedback";
import { feedbackCopy } from "@/content/feedback";
import { track } from "@/lib/analytics/track";
import { toast } from "@/lib/toast/store";
import type { FeedbackDraft } from "@/lib/user-feedback/store";

export function useFeedbackForm(initial: FeedbackDraft, onDone: () => void) {
  const pathname = usePathname();
  const [kind, setKind] = useState<FeedbackKind>(initial.kind);
  const [message, setMessage] = useState(initial.message);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const canSend = message.trim().length >= FEEDBACK_TEXT_LIMITS.minMessage && !pending;

  const send = () => {
    if (!canSend) return;
    setError(null);
    startTransition(async () => {
      const result = await submitFeedback({ kind, message, email: email.trim(), page: pathname });
      if (!result.ok) {
        setError(result.message);
        return;
      }
      track(analyticsEvents.feedbackSubmit, { kind });
      toast.success(feedbackCopy.sent);
      onDone();
    });
  };

  return { kind, setKind, message, setMessage, email, setEmail, error, pending, canSend, send };
}
