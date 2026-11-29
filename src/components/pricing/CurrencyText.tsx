import { CURRENCIES, type Currency } from "@/config/currency";
import { cn } from "@/lib/utils/cn";

const visibility: Record<Currency, string> = { INR: "hidden inr:inline", USD: "inr:hidden" };

export function CurrencyText({ render, className }: { render: (currency: Currency) => string; className?: string }) {
  return CURRENCIES.map((currency) => (
    <span key={currency} className={cn(className, visibility[currency])}>
      {render(currency)}
    </span>
  ));
}
