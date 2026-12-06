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
  const { frame, holder, busy } = useGoogleIdentityButton<HTMLAnchorElement>(next ?? routes.dashboard);

  return (
    <a
      ref={frame}
      href={withNextParam(routes.googleAuth, next)}
      aria-busy={busy || undefined}
      className={buttonClasses({ variant, size, arrow, className: cn("relative w-full overflow-hidden", className) })}
    >
      <ButtonContent variant={variant} size={size} arrow={arrow} loading={busy}>
        {!busy && <GoogleIcon className="size-5 shrink-0" />}
        {label}
      </ButtonContent>
      <div
        ref={holder}
        aria-hidden
        className={cn(
          "absolute inset-0 flex items-center justify-center opacity-0 [&>div]:scale-y-150",
          busy && "pointer-events-none",
        )}
      />
    </a>
  );
}
