import Image from "next/image";
import { hubItems } from "@/config/tool-hub";
import { reviewCopy } from "@/content/reviews";
import { cn } from "@/lib/utils/cn";
import type { ReviewItem } from "@/services/review.service";
import { StarRating } from "@/components/ui/StarRating";
import { UserAvatar } from "@/components/ui/UserAvatar";

const avatarTones = ["tone-violet tile-tint tone-text", "tone-rose tile-tint tone-text", "tone-amber tile-tint tone-text"];

export function PricingReviewCard({ review, index }: { review: ReviewItem; index: number }) {
  const name = review.name || reviewCopy.anonymous;
  const tool = hubItems.find((item) => item.key === review.tool);

  return (
    <figure className="flex h-full flex-col gap-4 rounded-[20px] border border-separator bg-surface p-5">
      <div className="flex items-center justify-between gap-3">
        <span>
          <span className="sr-only">{reviewCopy.star(review.rating)}</span>
          <StarRating value={review.rating} />
        </span>
        {tool && (
          <span translate="no" className="notranslate inline-flex min-w-0 items-center gap-1.5 rounded-md bg-fill px-2 py-1 text-[11.5px] font-semibold text-secondary">
            <Image src={tool.iconSrc} alt="" width={16} height={16} unoptimized className="size-4 shrink-0" />
            <span className="truncate">{tool.shortName ?? tool.name}</span>
          </span>
        )}
      </div>
      <blockquote translate="no" className="notranslate line-clamp-6 flex-1 text-[15px] leading-relaxed break-words">
        {review.comment}
      </blockquote>
      <figcaption className="flex items-center gap-2.5 border-t border-dashed border-separator pt-3.5">
        <UserAvatar name={name} size="sm" className={cn("border-0", avatarTones[index % avatarTones.length])} />
        <span translate="no" className="notranslate truncate text-sm font-semibold">
          {name}
        </span>
      </figcaption>
    </figure>
  );
}
