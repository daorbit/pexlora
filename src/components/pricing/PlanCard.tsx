import type { ReactNode } from "react";
import { seasonalOffer } from "@/config/offers";
import type { Plan, PlanPrices } from "@/config/plans";
import { planCardCopy, planCopy, yearSaving } from "@/content/pricing";
import { cn } from "@/lib/utils/cn";
import { PlanGemIcon } from "@/components/icons/PlanGemIcon";
import { CurrencyText } from "@/components/pricing/CurrencyText";
import { PlanPrice } from "@/components/pricing/PlanPrice";
import { planGems, planLayout, planTones } from "@/components/pricing/plan-visuals";

const chipClass = "rounded-md bg-surface px-1.5 py-0.5 text-[11px] font-semibold tracking-[0.04em] uppercase";

type PlanCardProps = { plan: Plan; prices: PlanPrices; action: ReactNode };

export function PlanCard({ plan, prices, action }: PlanCardProps) {
  const copy = planCopy[plan.id];
  const tone = planTones[plan.id];
  const { card, compact } = planLayout[plan.id];
  const featured = Boolean(plan.featured);

  return (
    <div className={cn("relative flex", card)}>
      {featured && (
        <p className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-md bg-primary px-3 py-1 text-[10.5px] font-extrabold tracking-[0.08em] whitespace-nowrap text-primary-foreground uppercase sm:text-[11px]">
          <CurrencyText render={(currency) => planCardCopy.bestValue(yearSaving(prices, currency))} />
        </p>
      )}
      <article
        aria-label={copy.name}
        className={cn(
          "flex flex-1 flex-col overflow-hidden rounded-[20px] border bg-surface",
          featured ? "border-primary shadow-card ring-1 ring-primary" : "border-separator",
        )}
      >
        <div className={cn("flex items-center gap-3.5 px-4 py-4 sm:px-5", tone.tint, compact && "max-sm:flex-col max-sm:items-start max-sm:gap-2 max-sm:p-3.5")}>
          <PlanGemIcon gem={planGems[plan.id]} className={cn("size-11 shrink-0 sm:size-12", compact && "max-sm:size-9")} />
          <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
            <h3 className={cn("text-[17px] font-bold tracking-[-0.02em] sm:text-lg", compact && "max-sm:text-[15px]")}>{copy.name}</h3>
            <span className={cn(chipClass, tone.text, compact && "max-sm:hidden")}>{copy.duration}</span>
          </div>
          <span className={cn("self-start", compact && "max-sm:hidden")}>
            <span className={cn(chipClass, "hidden text-[12px] font-extrabold tracking-normal offer-on:inline", tone.text)}>
              {planCardCopy.discount(seasonalOffer.percentOff)}
            </span>
          </span>
        </div>
        <div className={cn("flex flex-1 flex-col gap-4 p-4 sm:p-5", compact && "max-sm:gap-2.5 max-sm:p-3.5")}>
          <PlanPrice plan={plan} prices={prices[plan.id]} featured={featured} compact={compact} />
          <p className={cn("flex-1 border-t border-dashed border-separator pt-3.5 text-sm leading-snug", compact && "max-sm:hidden")}>{copy.note}</p>
          {compact && <p className="flex-1 text-[12px] leading-snug text-secondary sm:hidden">{copy.shortNote}</p>}
          {action}
        </div>
      </article>
    </div>
  );
}
