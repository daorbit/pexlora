"use client";

import { useSyncExternalStore } from "react";
import { currentCurrency, serverCurrency, subscribeCurrency } from "@/lib/currency/currency-state";

export function useDisplayCurrency() {
  return useSyncExternalStore(subscribeCurrency, currentCurrency, serverCurrency);
}
