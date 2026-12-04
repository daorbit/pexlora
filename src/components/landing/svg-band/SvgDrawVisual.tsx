import { Copy, Eye, FileCode2 } from "lucide-react";
import { svgBandCopy } from "@/content/landing";
import { svgPreviewCopy, svgSample, svgSampleName } from "@/content/svg-preview";
import { highlightSvgLines } from "@/lib/svg/svg-highlight";
import { cn } from "@/lib/utils/cn";
import { SvgCodeLine } from "@/components/utility/svg/SvgCodeLine";
import { PexloraMarkDrawing } from "@/components/landing/svg-band/PexloraMarkDrawing";
import { SvgBandCard } from "@/components/landing/svg-band/SvgBandCard";
import { lineDelays, outputDelays } from "@/components/landing/svg-band/svg-band-styles";

const codeLines = highlightSvgLines(svgSample).slice(0, svgBandCopy.codeLines);
const outputs = Object.entries(svgBandCopy.outputSamples) as [keyof typeof svgBandCopy.outputSamples, string][];

export function SvgDrawVisual() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-[1.3fr_1fr_0.9fr]">
      <SvgBandCard icon={FileCode2} label={svgSampleName} className="order-2 lg:order-none">
        <pre className="flex-1 overflow-hidden py-3 font-mono text-[11.5px] leading-[1.75] sm:py-4 sm:text-[13px]" translate="no">
          {codeLines.map((tokens, index) => (
            <span
              key={index}
              className={cn("grid grid-cols-[2.5rem_1fr] pr-4 motion-safe:animate-code-line", lineDelays[index])}
            >
              <span className="pr-3 text-right text-tertiary select-none">{index + 1}</span>
              <span className="overflow-hidden text-ellipsis whitespace-pre">
                <SvgCodeLine tokens={tokens} />
              </span>
            </span>
          ))}
        </pre>
      </SvgBandCard>
      <SvgBandCard icon={Eye} label={svgBandCopy.previewLabel} className="order-1 lg:order-none">
        <div className="checkerboard grid flex-1 place-items-center p-8 sm:p-10">
          <PexloraMarkDrawing className="size-36 sm:size-48 lg:size-52" />
        </div>
      </SvgBandCard>
      <SvgBandCard icon={Copy} label={svgBandCopy.outputsLabel} className="order-3">
        <ul className="grid flex-1 grid-cols-1 content-center gap-1.5 p-3 sm:grid-cols-2 sm:p-4 lg:grid-cols-1">
          {outputs.map(([key, sample], index) => (
            <li
              key={key}
              className={cn("flex min-w-0 flex-col gap-0.5 rounded-xl px-3.5 py-2.5 motion-safe:animate-out-cycle", outputDelays[index])}
            >
              <span className="text-sm font-semibold">{svgPreviewCopy.outputs[key]}</span>
              <span className="truncate font-mono text-xs opacity-70" translate="no">
                {sample}
              </span>
            </li>
          ))}
        </ul>
      </SvgBandCard>
    </div>
  );
}
