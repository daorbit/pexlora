import { formatPrice, type Currency, type PriceMap } from "@/config/currency";
import type { Plan } from "@/config/plans";
import { offerCopy } from "@/content/offers";
import { planCardCopy, pricingCopy } from "@/content/pricing";
import { offerAmount } from "@/lib/offers/offer-pricing";
import { cn } from "@/lib/utils/cn";
import { CurrencyText } from "@/components/pricing/CurrencyText";

type PlanPriceProps = { plan: Plan; prices: PriceMap; featured: boolean; compact: boolean };

export function PlanPrice({ plan, prices, featured, compact }: PlanPriceProps) {
  const priceClass = cn("text-[40px] leading-none font-extrabold tracking-[-0.045em] tabular-nums", compact && "max-sm:text-[24px]");
  const perDay = (amount: number, currency: Currency) => `${pricingCopy.perDay(plan.days, amount, currency)} · ${planCardCopy.paidOnce}`;

  return (
    <div className="flex flex-col gap-1.5">
      <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <span className="offer-on:hidden">
          <CurrencyText className={priceClass} render={(currency) => formatPrice(prices[currency], currency)} />
        </span>
        <span className="hidden offer-on:inline">
          <CurrencyText className={priceClass} render={(currency) => formatPrice(offerAmount(prices[currency], currency), currency)} />
        </span>
        <s className={cn("hidden text-[15px] font-semibold text-secondary tabular-nums offer-on:inline", compact && "max-sm:text-xs")}>
          <span className="sr-only">{offerCopy.regularPrice} </span>
          <CurrencyText render={(currency) => formatPrice(prices[currency], currency)} />
        </s>
      </p>
      <p className={cn("text-[13px]", featured ? "font-semibold text-accent-text" : "text-secondary", compact && "max-sm:hidden")}>
        <span className="offer-on:hidden">
          <CurrencyText render={(currency) => perDay(prices[currency], currency)} />
        </span>
        <span className="hidden offer-on:inline">
          <CurrencyText render={(currency) => perDay(offerAmount(prices[currency], currency), currency)} />
        </span>
      </p>
    </div>
  );
}
