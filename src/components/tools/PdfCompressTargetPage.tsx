import { pdfCompressTargetPath, type CompressTarget } from "@/config/compress-targets";
import { pdfCompressTargetHubKey } from "@/config/tool-hub";
import {
  pdfCompressTargetCopy,
  pdfCompressTargetFaqs,
  pdfCompressTargetGuides,
  pdfCompressTargetIntros,
  pdfCompressTargetSteps,
} from "@/content/pdf-compress-targets";
import { seoPagesBySlug } from "@/content/seo-pages";
import { DEFAULT_TOOL_OPTIONS } from "@/lib/image/options";
import { toolStructuredData } from "@/lib/seo/structured-data";
import { workspaceToolFacts } from "@/lib/seo/tool-facts";
import { ToolFactsSection } from "@/components/seo/ToolFactsSection";
import { AccountBand } from "@/components/landing/AccountBand";
import { FaqSection } from "@/components/landing/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { MoreToolsSection } from "@/components/tools/MoreToolsSection";
import { PdfCompressTargetLinksSection } from "@/components/tools/PdfCompressTargetLinksSection";
import { RelatedToolsSection } from "@/components/tools/RelatedToolsSection";
import { SeoStepsSection } from "@/components/tools/SeoStepsSection";
import { ToolPostsSection } from "@/components/tools/ToolPostsSection";
import { ToolHero } from "@/components/tools/ToolHero";

export function PdfCompressTargetPage({ target }: { target: CompressTarget }) {
  const faqs = pdfCompressTargetFaqs(target);
  const description = pdfCompressTargetCopy.description(target.label);
  const name = pdfCompressTargetCopy.name(target.label);
  const path = pdfCompressTargetPath(target.slug);

  return (
    <>
      <JsonLd data={toolStructuredData({ name, path, description, faqs, category: "UtilitiesApplication" })} />
      <ToolHero
        headline={pdfCompressTargetCopy.headline(target.label)}
        description={description}
        tool="compress-pdf"
        initialOptions={{ pdfCompress: { ...DEFAULT_TOOL_OPTIONS.pdfCompress, mode: "target", targetKb: target.kb } }}
      />
      <SeoStepsSection
        title={`How to compress a PDF to ${target.label}`}
        steps={pdfCompressTargetSteps(target)}
        intro={pdfCompressTargetIntros[target.slug]}
      />
      <PdfCompressTargetLinksSection current={target.slug} />
      <ToolFactsSection name={name} description={description} path={path} rows={workspaceToolFacts("compress-pdf")} />
      <FaqSection items={faqs} />
      <ToolPostsSection tool="compress-pdf" />
      <RelatedToolsSection pages={seoPagesBySlug(pdfCompressTargetGuides)} />
      <MoreToolsSection current={pdfCompressTargetHubKey} />
      <AccountBand />
    </>
  );
}
