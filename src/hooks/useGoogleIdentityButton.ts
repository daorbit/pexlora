"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { googleAuth } from "@/config/google-auth";
import { armGoogleButton, getGoogleBusy, initGoogleIdentity, subscribeGoogleBusy } from "@/lib/google-identity/identity";

const notBusy = () => false;

export function useGoogleIdentityButton(target: string) {
  const frame = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const [identity, setIdentity] = useState<GoogleIdentity | null>(null);
  const [failed, setFailed] = useState(!googleAuth.clientId);
  const [width, setWidth] = useState(0);
  const busy = useSyncExternalStore(subscribeGoogleBusy, getGoogleBusy, notBusy);

  useEffect(() => {
    if (!googleAuth.clientId) return;
    let active = true;
    initGoogleIdentity()
      .then((loaded) => {
        if (active) setIdentity(loaded);
      })
      .catch((error: unknown) => {
        console.warn("Google sign-in button unavailable, using the redirect flow", error);
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setWidth(Math.round(element.getBoundingClientRect().width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, [failed]);

  useEffect(() => {
    const element = holder.current;
    if (!identity || !element || !width) return;
    element.replaceChildren();
    identity.renderButton(element, { ...googleAuth.button, width: Math.min(width, googleAuth.buttonMaxWidth) });
  }, [identity, width]);

  useEffect(() => {
    const arm = () => {
      window.setTimeout(() => {
        if (holder.current?.contains(document.activeElement)) armGoogleButton(target);
      });
    };
    window.addEventListener("blur", arm);
    return () => window.removeEventListener("blur", arm);
  }, [target]);

  return { frame, holder, busy, failed };
}
