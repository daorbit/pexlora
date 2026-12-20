import Link from "next/link";
import { proofAvatars } from "@/config/social-proof";
import { routes } from "@/config/site";
import { proofCopy } from "@/content/social-proof";
import { AvatarStack } from "@/components/ui/AvatarStack";
import { CountProof } from "@/components/social-proof/CountProof";

export function ReviewersProof() {
  return (
    <Link
      href={routes.reviews}
      className="rounded-xl transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <CountProof {...proofCopy.reviewers} hideLabelOnPhone visual={<AvatarStack srcs={proofAvatars} />} />
    </Link>
  );
}
