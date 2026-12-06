"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => undefined;
const never = () => false;

export function useClientCheck(check: () => boolean) {
  return useSyncExternalStore(subscribe, check, never);
}
