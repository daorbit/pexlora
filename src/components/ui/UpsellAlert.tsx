"use client";

import { useEffect } from "react";
import { analyticsEvents } from "@/config/analytics";
import { routes } from "@/config/site";
import { upsellCopy } from "@/content/pricing";
import { track } from "@/lib/analytics/track";
import type { Upsell } from "@/lib/api/upsell";
import { Alert } from "@/components/ui/Alert";
import { ButtonLink } from "@/components/ui/Button";

const upsellHref = { account: routes.signUp, pro: routes.pricing } as const;

export function UpsellAlert({ message, upsell }: { message: string | null; upsell: Upsell }) {
  useEffect(() => {
    if (message && upsell) track(analyticsEvents.limitHit, { upsell });
  }, [message, upsell]);

  if (!message) return null;

  return (
    <Alert
      message={message}
      action={
        upsell && (
          <ButtonLink
            href={upsellHref[upsell]}
            size="sm"
            data-tracked
            onClick={() => track(analyticsEvents.upsellClick, { upsell }, { dest: upsellHref[upsell] })}
          >
            {upsellCopy[upsell]}
          </ButtonLink>
        )
      }
    />
  );
}
