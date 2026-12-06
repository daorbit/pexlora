"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { googleAuth } from "@/config/google-auth";
import { armGoogleButton, getGoogleBusy, initGoogleIdentity, subscribeGoogleBusy } from "@/lib/google-identity/identity";

const notBusy = () => false;

function untabbable(holder: HTMLElement) {
  holder.querySelectorAll("iframe").forEach((frame) => {
    frame.tabIndex = -1;
  });
}

export function useGoogleIdentityButton<T extends HTMLElement>(target: string) {
  const frame = useRef<T>(null);
  const holder = useRef<HTMLDivElement>(null);
  const [identity, setIdentity] = useState<GoogleIdentity | null>(null);
  const [width, setWidth] = useState(0);
  const busy = useSyncExternalStore(subscribeGoogleBusy, getGoogleBusy, notBusy);

  useEffect(() => {
    if (!googleAuth.clientId) return;
    let active = true;
    const start = () => {
      initGoogleIdentity()
        .then((loaded) => {
          if (active) setIdentity(loaded);
        })
        .catch(() => undefined);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      active = false;
      window.removeEventListener("load", start);
    };
  }, []);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setWidth(Math.round(element.getBoundingClientRect().width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = holder.current;
    if (!identity || !element || !width) return;
    element.replaceChildren();
    identity.renderButton(element, { ...googleAuth.button, width: Math.min(width, googleAuth.buttonMaxWidth) });
    untabbable(element);
    const observer = new MutationObserver(() => untabbable(element));
    observer.observe(element, { childList: true, subtree: true });
    return () => observer.disconnect();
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

  return { frame, holder, busy };
}
