"use client";

import type { ReactNode } from "react";
import { analyticsEvents } from "@/config/analytics";
import { routes } from "@/config/site";
import { useNextPath } from "@/hooks/useNextPath";
import { track } from "@/lib/analytics/track";
import { cn } from "@/lib/utils/cn";
import { withNextParam } from "@/lib/url/next-path";
import { ButtonContent, buttonClasses, type ButtonStyleProps } from "@/components/ui/Button";
import { GoogleIcon } from "@/components/auth/GoogleIcon";

type GoogleButtonProps = ButtonStyleProps & { label: ReactNode; className?: string; next?: string };

export function GoogleButton({ label, className, variant = "secondary", size = "xl", arrow, next: nextOverride }: GoogleButtonProps) {
  const nextFromUrl = useNextPath();
  const next = nextOverride ?? nextFromUrl;

  return (
    <a
      href={withNextParam(routes.googleAuth, next)}
      onClick={() => track(analyticsEvents.googleSignInClick)}
      className={buttonClasses({ variant, size, arrow, className: cn("w-full", className) })}
    >
      <ButtonContent variant={variant} size={size} arrow={arrow}>
        <GoogleIcon className="size-5 shrink-0" />
        {label}
      </ButtonContent>
    </a>
  );
}
