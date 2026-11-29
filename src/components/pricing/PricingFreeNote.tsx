import { Gift } from "lucide-react";
import { routes } from "@/config/site";
import { pricingCopy } from "@/content/pricing";
import { ButtonLink } from "@/components/ui/Button";

export function PricingFreeNote() {
  return (
    <div className="flex flex-col gap-5 rounded-3xl border border-separator bg-surface p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
        <span className="tone-lime tile-tint flex size-13 shrink-0 items-center justify-center rounded-2xl text-accent-text sm:size-16">
          <Gift className="size-6 sm:size-7" strokeWidth={1.9} aria-hidden />
        </span>
        <div className="flex flex-col gap-1.5">
          <h2 className="text-2xl font-extrabold tracking-[-0.035em] sm:text-[28px]">{pricingCopy.freeTitle}</h2>
          <p className="text-sm leading-relaxed text-secondary sm:text-[15px]">{pricingCopy.freeBody}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
        <ButtonLink href={routes.signUp} variant="primary" size="lg" className="w-full sm:w-auto">
          {pricingCopy.freeSignUp}
        </ButtonLink>
        <ButtonLink href={routes.home} variant="outline" size="lg" className="w-full border-[1.5px] border-foreground sm:w-auto">
          {pricingCopy.freeCta}
        </ButtonLink>
      </div>
    </div>
  );
}
