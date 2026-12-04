import type { SvgToken } from "@/lib/svg/svg-highlight";
import { cn } from "@/lib/utils/cn";
import { svgTokenClasses } from "@/components/utility/svg/svg-preview-styles";

function ColorMark({ color }: { color: string }) {
  return (
    <svg aria-hidden viewBox="0 0 10 10" preserveAspectRatio="none" className="pointer-events-none absolute top-0 left-0 size-full">
      <rect width="10" height="10" rx="0.6" fill={color} fillOpacity="0.16" />
      <rect y="8.8" width="10" height="1.2" fill={color} />
    </svg>
  );
}

export function SvgCodeLine({ tokens }: { tokens: SvgToken[] }) {
  if (!tokens.length) return " ";

  return tokens.map((token, index) => (
    <span key={index} className={cn(svgTokenClasses[token.kind], token.color && "relative")}>
      {token.color && <ColorMark color={token.color} />}
      {token.text}
    </span>
  ));
}
