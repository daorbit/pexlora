import { Palette } from "lucide-react";
import type { SvgColor } from "@/lib/svg/svg-colors";

const SHOWN = 3;

export function SvgColorDots({ colors }: { colors: SvgColor[] }) {
  const shown = colors.slice(0, SHOWN);
  if (!shown.length) return <Palette className="size-4" aria-hidden />;

  return (
    <svg aria-hidden viewBox={`0 0 ${8 + shown.length * 10} 18`} className="h-[18px] w-auto">
      {shown.map((color, index) => (
        <circle key={color.key} cx={9 + index * 10} cy="9" r="7.5" fill={color.value} className="stroke-surface" strokeWidth="1.5" />
      ))}
    </svg>
  );
}
