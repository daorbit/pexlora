"use client";

import { Plus } from "lucide-react";
import { PLAN_IDS, PLANS, type PlanPrices } from "@/config/plans";
import { pricingCopy } from "@/content/pricing";
import { useCheckout } from "@/hooks/useCheckout";
import { useResumeCheckout } from "@/hooks/useResumeCheckout";
import { useSignedIn } from "@/hooks/useSignedIn";
import { cn } from "@/lib/utils/cn";
import { CurrencySwitch } from "@/components/pricing/CurrencySwitch";
import { PlanAction } from "@/components/pricing/PlanAction";
import { PlanCard } from "@/components/pricing/PlanCard";
import { ProWelcomeDialog } from "@/components/pricing/ProWelcomeDialog";
import { planLayout } from "@/components/pricing/plan-visuals";

export function PricingPlans({ prices }: { prices: PlanPrices }) {
  const signedIn = useSignedIn();
  const { buy, pendingPlan, welcome, closeWelcome } = useCheckout();
  useResumeCheckout(buy, signedIn);

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <CurrencySwitch />
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-4">
        {PLAN_IDS.map((id) => {
          const plan = PLANS[id];
          const action = (
            <PlanAction
              id={id}
              signedIn={signedIn}
              pendingPlan={pendingPlan}
              onBuy={buy}
              variant={plan.featured ? "primary" : "outline"}
              className={cn(
                "h-12 w-full",
                plan.featured ? "font-bold" : "border-[1.5px] border-foreground",
                planLayout[id].compact && "max-sm:h-11 max-sm:px-2 max-sm:text-sm",
              )}
            />
          );
          return <PlanCard key={id} plan={plan} prices={prices} action={action} />;
        })}
      </div>
      <p className="flex items-center justify-center gap-2 text-center text-[12.5px] text-secondary sm:text-[13px]">
        <Plus className="size-3.5 shrink-0 text-accent-text" strokeWidth={2.4} aria-hidden />
        {pricingCopy.extend}
      </p>
      {welcome && <ProWelcomeDialog {...welcome} onClose={closeWelcome} />}
    </div>
  );
}
