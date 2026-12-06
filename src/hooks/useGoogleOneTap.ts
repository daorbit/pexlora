"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { showFlashToast } from "@/hooks/useFlashToast";
import { initGoogleIdentity, onGooglePromptSignIn } from "@/lib/google-identity/identity";
import { onPageLoaded } from "@/lib/utils/on-page-loaded";

let started = false;

export function useGoogleOneTap() {
  const router = useRouter();

  useEffect(() => {
    onGooglePromptSignIn(() => {
      showFlashToast();
      router.refresh();
    });
  }, [router]);

  useEffect(() => {
    if (started) return;
    return onPageLoaded(() => {
      started = true;
      initGoogleIdentity()
        .then((identity) => identity.prompt())
        .catch(() => {
          started = false;
        });
    });
  }, []);
}
