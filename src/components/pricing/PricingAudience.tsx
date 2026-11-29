import { pricingProof } from "@/content/social-proof";
import { getPublishedReviews, getRatingSummary } from "@/lib/stats/social-proof";
import { Highlight } from "@/components/ui/Highlight";
import { PricingReviews } from "@/components/pricing/PricingReviews";
import { ProofCarousel } from "@/components/social-proof/ProofCarousel";
import { UseCaseCard } from "@/components/social-proof/UseCaseCard";

const REVIEWS_ON_PRICING = 3;

export async function PricingAudience() {
  const [published, rating] = await Promise.all([getPublishedReviews(), getRatingSummary()]);
  const reviews = published.slice(0, REVIEWS_ON_PRICING);

  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      <section aria-labelledby="pro-audience" className="flex flex-col gap-5 sm:gap-6">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 id="pro-audience" className="text-[28px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[40px]">
            {pricingProof.titleLead} <Highlight>{pricingProof.titleMarker}</Highlight>
          </h2>
          <p className="max-w-md text-sm text-secondary sm:text-[15px]">{pricingProof.titleNote}</p>
        </div>
        <ProofCarousel label={pricingProof.carouselLabel}>
          {pricingProof.useCases.map((useCase) => (
            <UseCaseCard key={useCase.id} useCase={useCase} compact />
          ))}
        </ProofCarousel>
      </section>
      {reviews.length > 0 && <PricingReviews reviews={reviews} rating={rating} />}
    </div>
  );
}
