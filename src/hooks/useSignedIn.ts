"use client";

import { useSyncExternalStore } from "react";
import { readSignedIn } from "@/lib/auth/signed-in";

const subscribe = () => () => undefined;

export function useSignedIn() {
  return useSyncExternalStore(subscribe, readSignedIn, () => false);
}
