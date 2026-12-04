import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { svgBandCard, svgBandCardHeader } from "@/components/landing/svg-band/svg-band-styles";

type SvgBandCardProps = {
  icon: LucideIcon;
  label: string;
  className?: string;
  children: ReactNode;
};

export function SvgBandCard({ icon: Icon, label, className, children }: SvgBandCardProps) {
  return (
    <div className={cn(svgBandCard, className)}>
      <p className={svgBandCardHeader} translate="no">
        <Icon className="size-4 text-tertiary" aria-hidden />
        {label}
      </p>
      {children}
    </div>
  );
}
