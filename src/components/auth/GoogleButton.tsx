"use client";

import type { ReactNode } from "react";
import { routes } from "@/config/site";
import { useGoogleIdentityButton } from "@/hooks/useGoogleIdentityButton";
import { useNextPath } from "@/hooks/useNextPath";
import { cn } from "@/lib/utils/cn";
import { safeNextPath, withNextParam } from "@/lib/url/next-path";
import { ButtonContent, buttonClasses, type ButtonStyleProps } from "@/components/ui/Button";
import { GoogleIcon } from "@/components/auth/GoogleIcon";

type GoogleButtonProps = ButtonStyleProps & { label: ReactNode; className?: string; next?: string };

export function GoogleButton({ label, className, variant = "secondary", size = "xl", arrow, next: nextOverride }: GoogleButtonProps) {
  const nextFromUrl = useNextPath();
  const next = safeNextPath(nextOverride) ?? nextFromUrl;
  const { frame, holder, busy, failed } = useGoogleIdentityButton(next ?? routes.dashboard);

  const classes = buttonClasses({ variant, size, arrow, className: cn("relative w-full", className) });
  const content = (
    <ButtonContent variant={variant} size={size} arrow={arrow} loading={busy}>
      {!busy && <GoogleIcon className="size-5 shrink-0" />}
      {label}
    </ButtonContent>
  );

  if (failed) {
    return (
      <a href={withNextParam(routes.googleAuth, next)} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <div
      ref={frame}
      aria-busy={busy || undefined}
      className={cn(
        classes,
        "cursor-pointer overflow-hidden focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring",
      )}
    >
      <span aria-hidden className="pointer-events-none contents">
        {content}
      </span>
      <div
        ref={holder}
        className={cn(
          "absolute inset-0 flex items-center justify-center opacity-0 [&>div]:scale-y-150",
          busy && "pointer-events-none",
        )}
      />
    </div>
  );
}
