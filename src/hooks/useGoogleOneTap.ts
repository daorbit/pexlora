"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { showFlashToast } from "@/hooks/useFlashToast";
import { initGoogleIdentity, onGooglePromptSignIn } from "@/lib/google-identity/identity";

let started = false;

export function useGoogleOneTap(scriptReady: boolean) {
  const router = useRouter();

  useEffect(() => {
    onGooglePromptSignIn(() => {
      showFlashToast();
      router.refresh();
    });
  }, [router]);

  useEffect(() => {
    if (!scriptReady || started) return;
    started = true;

    initGoogleIdentity()
      .then((identity) => identity.prompt())
      .catch(() => {
        started = false;
      });
  }, [scriptReady]);
}
