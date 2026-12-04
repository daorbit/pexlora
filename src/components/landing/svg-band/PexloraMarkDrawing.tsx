import { pexloraMark, pexloraMarkViewBox } from "@/content/svg-preview";
import { cn } from "@/lib/utils/cn";
import { drawDelays } from "@/components/landing/svg-band/svg-band-styles";

const gradientId = (id: string) => `draw-${id}`;

export function PexloraMarkDrawing({ className }: { className?: string }) {
  return (
    <svg viewBox={pexloraMarkViewBox} fill="none" aria-hidden className={className}>
      <defs>
        {pexloraMark.map((shape) => (
          <linearGradient
            key={shape.id}
            id={gradientId(shape.id)}
            x1={shape.from[0]}
            y1={shape.from[1]}
            x2={shape.to[0]}
            y2={shape.to[1]}
            gradientUnits="userSpaceOnUse"
          >
            {shape.stops.map((stop) => (
              <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
            ))}
          </linearGradient>
        ))}
      </defs>
      {pexloraMark.map((shape, index) => (
        <path
          key={shape.id}
          d={shape.d}
          fill={`url(#${gradientId(shape.id)})`}
          pathLength={1}
          strokeWidth={5}
          strokeLinejoin="round"
          className={cn("stroke-foreground [stroke-dasharray:1] [stroke-opacity:0] motion-safe:animate-svg-draw", drawDelays[index])}
        />
      ))}
    </svg>
  );
}
