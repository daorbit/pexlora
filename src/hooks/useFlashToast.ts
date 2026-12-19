"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { analyticsEvents, type AnalyticsEvent } from "@/config/analytics";
import { FLASH_COOKIE, flashMessages, isFlashKey, type FlashKey } from "@/content/toasts";
import { visitPath } from "@/lib/analytics/journey";
import { track } from "@/lib/analytics/track";
import { celebrate } from "@/lib/celebrate/store";
import { toast } from "@/lib/toast/store";

const flashEvents: Partial<Record<FlashKey, AnalyticsEvent>> = {
  "signed-in": analyticsEvents.login,
  "account-created": analyticsEvents.signUp,
  "password-reset": analyticsEvents.passwordReset,
};

export function showFlashToast(src?: string) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${FLASH_COOKIE}=([^;]*)`));
  if (!match) return;
  document.cookie = `${FLASH_COOKIE}=; Max-Age=0; Path=/; SameSite=Lax`;
  const key = decodeURIComponent(match[1]);
  if (!isFlashKey(key)) return;
  const event = flashEvents[key];
  if (event) track(event, {}, { src });
  toast[key === "session-expired" ? "info" : "success"](flashMessages[key]);
  if (key === "account-created") celebrate();
}

export function useFlashToast() {
  const pathname = usePathname();
  useEffect(() => showFlashToast(visitPath(pathname)), [pathname]);
}
