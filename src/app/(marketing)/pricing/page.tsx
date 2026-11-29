import type { Metadata } from "next";
import { formatPrice } from "@/config/currency";
import { routes } from "@/config/site";
import { pricingCopy } from "@/content/pricing";
import { env } from "@/lib/env";
import { getPlanCatalog } from "@/lib/plans/plan-prices";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { pricingStructuredData } from "@/lib/seo/structured-data";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Highlight } from "@/components/ui/Highlight";
import { Section } from "@/components/ui/Section";
import { FaqSection } from "@/components/landing/FaqSection";
import { PricingCompare } from "@/components/pricing/PricingCompare";
import { PricingFreeNote } from "@/components/pricing/PricingFreeNote";
import { PricingGuarantees } from "@/components/pricing/PricingGuarantees";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { PricingUnlocks } from "@/components/pricing/PricingUnlocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { PricingAudience } from "@/components/pricing/PricingAudience";
import { PricingProof } from "@/components/social-proof/PricingProof";

export const metadata: Metadata = pageMetadata(pricingCopy.metaTitle, pricingCopy.description, routes.pricing);

export default async function PricingPage() {
  const testAmount = env.paymentTestAmountPaise;
  const { prices } = await getPlanCatalog();

  return (
    <>
      <JsonLd data={pricingStructuredData(prices)} />
      <section>
        <Container className="flex flex-col gap-6 pt-10 pb-4 sm:gap-10 sm:pt-16 sm:pb-6">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center sm:gap-4">
            <Eyebrow>{pricingCopy.eyebrow}</Eyebrow>
            <h1 className="text-[34px] leading-[1.1] font-bold tracking-[-0.035em] sm:text-[56px]">
              {pricingCopy.title} <Highlight>{pricingCopy.highlight}</Highlight>
            </h1>
            <p className="max-w-lg text-[15px] leading-relaxed text-secondary sm:text-[17px]">{pricingCopy.lead}</p>
            <PricingProof />
          </div>
          {testAmount !== null && (
            <Badge tone="warning" className="self-center">
              {pricingCopy.testMode(formatPrice(testAmount))}
            </Badge>
          )}
          <PricingPlans prices={prices} />
          <div className="flex flex-col gap-2.5 sm:gap-3">
            <PricingUnlocks />
            <PricingGuarantees />
          </div>
        </Container>
      </section>
      <Section
        tone="surface"
        eyebrow={pricingCopy.compareEyebrow}
        title={pricingCopy.compareTitle}
        description={pricingCopy.compareDescription}
      >
        <div className="mx-auto w-full max-w-5xl">
          <PricingCompare />
        </div>
      </Section>
      <section>
        <Container className="flex flex-col gap-8 py-10 sm:gap-12 sm:py-16">
          <PricingAudience />
          <PricingFreeNote />
        </Container>
      </section>
      <FaqSection items={pricingCopy.faqs} description={pricingCopy.faqDescription} />
    </>
  );
}
