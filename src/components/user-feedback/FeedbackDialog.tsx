"use client";

import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { FEEDBACK_KINDS, FEEDBACK_TEXT_LIMITS, type FeedbackKind } from "@/config/feedback";
import { feedbackCopy } from "@/content/feedback";
import { useFeedbackForm } from "@/hooks/useFeedbackForm";
import { useModalDismiss } from "@/hooks/useModalDismiss";
import type { FeedbackDraft } from "@/lib/user-feedback/store";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/Button";
import { Segmented } from "@/components/ui/Segmented";
import { OptionGroup } from "@/components/workspace/options/OptionsBar";
import { optionFieldShell } from "@/components/workspace/options/styles";
import { TextOption } from "@/components/workspace/options/TextOption";

const TITLE_ID = "feedback-title";
const kindOptions = FEEDBACK_KINDS.map((kind) => ({ value: kind, label: feedbackCopy.kinds[kind] }));

type FeedbackDialogProps = { initial: FeedbackDraft; onClose: () => void };

export function FeedbackDialog({ initial, onClose }: FeedbackDialogProps) {
  useModalDismiss(onClose);
  const form = useFeedbackForm(initial, onClose);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={TITLE_ID}
      className="fixed inset-0 z-50 flex items-end justify-center p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:items-center sm:p-4"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label={feedbackCopy.close}
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px] motion-safe:animate-fade-in"
      />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          form.send();
        }}
        className="relative flex max-h-[92dvh] w-full max-w-115 flex-col gap-4 overflow-y-auto rounded-3xl bg-surface p-5 text-foreground shadow-card motion-safe:animate-pop sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2 id={TITLE_ID} className="text-[20px] leading-tight font-semibold tracking-[-0.028em]">
              {feedbackCopy.title}
            </h2>
            <p className="text-[13px] text-secondary">{feedbackCopy.description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={feedbackCopy.close}
            className="-m-1.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-tertiary transition-colors hover:bg-fill hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>

        <Segmented<FeedbackKind>
          label={feedbackCopy.kindLabel}
          value={form.kind}
          options={kindOptions}
          onChange={form.setKind}
          size="sm"
          stretch
          disabled={form.pending}
        />

        <OptionGroup as="label" label={feedbackCopy.messageLabel}>
          <textarea
            autoFocus
            value={form.message}
            onChange={(event) => form.setMessage(event.target.value)}
            placeholder={feedbackCopy.placeholders[form.kind]}
            maxLength={FEEDBACK_TEXT_LIMITS.message}
            rows={4}
            disabled={form.pending}
            className={cn(optionFieldShell, "h-auto resize-none px-3.5 py-2.5 text-[16px] outline-none placeholder:text-secondary sm:text-sm")}
          />
        </OptionGroup>

        <TextOption
          label={feedbackCopy.emailLabel}
          value={form.email}
          placeholder={feedbackCopy.emailPlaceholder}
          maxLength={FEEDBACK_TEXT_LIMITS.email}
          type="email"
          disabled={form.pending}
          onChange={form.setEmail}
        />

        <p className="text-[12px] leading-relaxed text-tertiary">{feedbackCopy.privacy}</p>
        {form.error && (
          <p role="alert" className="text-[13px] text-danger">
            {form.error}
          </p>
        )}

        <div className="flex gap-2">
          <Button type="submit" size="md" loading={form.pending} disabled={!form.canSend} className="flex-1">
            {feedbackCopy.send}
          </Button>
          <Button variant="secondary" size="md" onClick={onClose} disabled={form.pending}>
            {feedbackCopy.cancel}
          </Button>
        </div>
      </form>
    </div>,
    document.body,
  );
}
