import { routes } from "@/config/site";
import { reviewsPageCopy } from "@/content/reviews";
import { pricingProof } from "@/content/social-proof";
import type { RatingTotals, ReviewItem } from "@/services/review.service";
import { ButtonLink } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/Highlight";
import { StarRating } from "@/components/ui/StarRating";
import { PricingReviewCard } from "@/components/pricing/PricingReviewCard";

type PricingReviewsProps = { reviews: ReviewItem[]; rating: RatingTotals | null };

function RatingPanel({ rating }: { rating: RatingTotals }) {
  return (
    <div className="tone-lime tile-tint flex flex-col justify-between gap-6 rounded-[20px] p-5 sm:p-6">
      <div className="flex flex-col gap-2">
        <p className="flex items-baseline gap-2">
          <span className="text-[56px] leading-none font-extrabold tracking-[-0.05em]">{rating.average.toFixed(1)}</span>
          <span className="text-sm font-medium text-secondary">{pricingProof.outOf}</span>
        </p>
        <StarRating value={rating.average} />
        <p className="text-sm font-semibold">{pricingProof.ratingsFrom(rating.count)}</p>
      </div>
      <p className="text-[13px] leading-snug text-secondary">{pricingProof.reviewsNote}</p>
    </div>
  );
}

export function PricingReviews({ reviews, rating }: PricingReviewsProps) {
  return (
    <section aria-labelledby="pricing-reviews" className="flex flex-col gap-5 sm:gap-6">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 id="pricing-reviews" className="text-[28px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[40px]">
          {pricingProof.reviewsLead} <Highlight>{pricingProof.reviewsMarker}</Highlight>
        </h2>
        <ButtonLink href={routes.reviews} variant="plain" arrow>
          {reviewsPageCopy.seeAll}
        </ButtonLink>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-[minmax(0,0.85fr)_repeat(3,minmax(0,1fr))]">
        {rating && <RatingPanel rating={rating} />}
        {reviews.map((review, index) => (
          <PricingReviewCard key={review.id} review={review} index={index} />
        ))}
      </div>
    </section>
  );
}
