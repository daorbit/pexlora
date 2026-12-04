import { FeatureBand } from "@/components/landing/FeatureBand";
import { SvgDrawVisual } from "@/components/landing/svg-band/SvgDrawVisual";
import { routes } from "@/config/site";
import { svgBandCopy } from "@/content/landing";

export function SvgPreviewSection() {
  return (
    <FeatureBand
      id="svg-preview"
      tone="pearl"
      className="pt-0 sm:pt-0 lg:pt-0"
      eyebrow={svgBandCopy.eyebrow}
      eyebrowClassName="text-accent-text"
      visual={<SvgDrawVisual />}
      title={svgBandCopy.title}
      description={svgBandCopy.description}
      link={{ label: svgBandCopy.cta, href: routes.svgPreview }}
    />
  );
}
