"use client";

import { useEffect } from "react";
import { RotateCw, TriangleAlert } from "lucide-react";
import { statusCopy } from "@/content/status";
import { Button, ButtonLink } from "@/components/ui/Button";
import { feedbackCopy } from "@/content/feedback";
import { StatusScreen } from "@/components/feedback/StatusScreen";
import { FeedbackButton } from "@/components/user-feedback/FeedbackButton";

type RouteErrorProps = {
  error: unknown;
  retry: () => void;
  homeHref: string;
  homeLabel: string;
  className?: string;
};

function digestOf(error: unknown) {
  if (error instanceof Error && "digest" in error && typeof error.digest === "string") return error.digest;
  return null;
}

export function RouteError({ error, retry, homeHref, homeLabel, className }: RouteErrorProps) {
  const copy = statusCopy.error;
  const digest = digestOf(error);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen
      visual={
        <span className="inline-flex size-16 items-center justify-center rounded-full bg-surface shadow-card motion-safe:animate-pop">
          <TriangleAlert className="size-7 stroke-[1.6] text-foreground" aria-hidden />
        </span>
      }
      eyebrow={copy.code}
      title={copy.title}
      body={copy.body}
      className={className}
      actions={
        <>
          <Button variant="ink" size="lg" onClick={retry}>
            <RotateCw className="size-4" aria-hidden />
            {copy.retry}
          </Button>
          <ButtonLink href={homeHref} variant="secondary" size="lg">
            {homeLabel}
          </ButtonLink>
        </>
      }
      footer={
        <div className="flex flex-col items-center gap-2">
          <FeedbackButton
            kind="problem"
            message={feedbackCopy.reportPrefill(digest)}
            label={feedbackCopy.reportProblem}
            className="rounded-lg text-[13px] font-semibold text-secondary underline decoration-border-strong underline-offset-4 hover:text-foreground"
          />
          {digest && <p className="font-mono text-[11px] text-tertiary">{copy.reference(digest)}</p>}
        </div>
      }
    />
  );
}
