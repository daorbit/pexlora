import { Files, Image as ImageIcon, Layers, Orbit, Zap, type LucideIcon } from "lucide-react";
import { unlocksCopy } from "@/content/pricing";

const icons: Record<(typeof unlocksCopy.items)[number]["id"], LucideIcon> = {
  files: Files,
  batch: Layers,
  size: ImageIcon,
  parallel: Zap,
  ai: Orbit,
};

export function PricingUnlocks() {
  return (
    <section aria-labelledby="pro-unlocks" className="overflow-hidden rounded-[22px] border border-separator bg-surface">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b border-separator px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-col gap-1">
          <p className="text-[11.5px] font-semibold tracking-[0.12em] text-secondary uppercase">{unlocksCopy.eyebrow}</p>
          <h2 id="pro-unlocks" className="text-xl font-bold tracking-[-0.03em] sm:text-2xl">
            {unlocksCopy.title}
          </h2>
        </div>
        <p className="text-[13px] text-secondary max-lg:hidden">{unlocksCopy.note}</p>
      </div>
      <ul className="grid grid-cols-2 gap-px bg-separator sm:grid-cols-3 lg:grid-cols-5">
        {unlocksCopy.items.map((item) => {
          const Icon = icons[item.id];
          return (
            <li key={item.id} className="flex flex-col gap-2 bg-surface p-4 sm:gap-2.5 sm:p-5">
              <span className="flex size-8 items-center justify-center rounded-[10px] bg-accent-soft text-accent-text sm:size-9">
                <Icon className="size-4 sm:size-[18px]" strokeWidth={2} aria-hidden />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[24px] leading-tight font-extrabold tracking-[-0.04em] tabular-nums sm:text-[28px]">{item.value}</span>
                <span className="text-[13px] leading-snug font-semibold sm:text-sm">{item.label}</span>
              </span>
              <span className="text-[12px] text-secondary sm:text-[12.5px]">{item.free}</span>
            </li>
          );
        })}
        <li className="flex items-center bg-accent-soft p-4 text-[13px] leading-snug font-semibold text-accent-text lg:hidden">{unlocksCopy.note}</li>
      </ul>
    </section>
  );
}
