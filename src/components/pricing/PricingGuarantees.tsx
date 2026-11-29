import { CalendarCheck, RotateCcw, ShieldCheck, Zap, type LucideIcon } from "lucide-react";
import { pricingCopy } from "@/content/pricing";
import { cn } from "@/lib/utils/cn";

type GuaranteeId = (typeof pricingCopy.guarantees)[number]["id"];

const visuals: Record<GuaranteeId, { icon: LucideIcon; tone: string }> = {
  once: { icon: CalendarCheck, tone: "tone-lime tile-tint text-accent-text" },
  instant: { icon: Zap, tone: "tone-amber tile-tint tone-text" },
  refund: { icon: RotateCcw, tone: "tone-rose tile-tint tone-text" },
  secure: { icon: ShieldCheck, tone: "tone-violet tile-tint tone-text" },
};

export function PricingGuarantees() {
  return (
    <ul aria-label={pricingCopy.guaranteesLabel} className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
      {pricingCopy.guarantees.map((item) => {
        const { icon: Icon, tone } = visuals[item.id];
        return (
          <li key={item.id} className="flex flex-col gap-2.5 rounded-2xl border border-separator bg-surface p-3.5 sm:flex-row sm:gap-3 sm:p-4">
            <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-[10px]", tone)}>
              <Icon className="size-[17px]" strokeWidth={2} aria-hidden />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[13.5px] font-bold sm:text-[14.5px]">{item.title}</span>
              <span className="text-[12px] leading-snug text-secondary sm:text-[13px]">{item.body}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
