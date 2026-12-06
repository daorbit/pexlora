"use client";

import { MessageSquareText } from "lucide-react";
import type { FeedbackKind } from "@/config/feedback";
import { feedbackCopy } from "@/content/feedback";
import { openFeedback } from "@/lib/user-feedback/store";
import { cn } from "@/lib/utils/cn";

type FeedbackButtonProps = {
  label?: string;
  kind?: FeedbackKind;
  message?: string;
  icon?: boolean;
  onOpen?: () => void;
  className?: string;
};

export function FeedbackButton({ label = feedbackCopy.open, kind, message, icon = true, onOpen, className }: FeedbackButtonProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => {
        onOpen?.();
        openFeedback({ kind, message });
      }}
      className={cn("inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-ring", className)}
    >
      {icon && <MessageSquareText className="size-4 shrink-0" aria-hidden />}
      {label}
    </button>
  );
}
