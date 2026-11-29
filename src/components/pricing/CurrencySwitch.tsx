"use client";

import { currencyCopy } from "@/content/pricing";
import { useDisplayCurrency } from "@/hooks/useDisplayCurrency";
import { setDisplayCurrency } from "@/lib/currency/currency-state";
import { Segmented } from "@/components/ui/Segmented";
import { CurrencyText } from "@/components/pricing/CurrencyText";

export function CurrencySwitch() {
  const currency = useDisplayCurrency();

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <Segmented label={currencyCopy.label} value={currency} options={currencyCopy.options} onChange={setDisplayCurrency} className="self-start max-sm:w-full max-sm:[&>button]:flex-1" />
      <p className="text-[12.5px] leading-snug text-secondary sm:text-[13px]">
        <CurrencyText render={(value) => currencyCopy.notes[value]} />
      </p>
    </div>
  );
}
