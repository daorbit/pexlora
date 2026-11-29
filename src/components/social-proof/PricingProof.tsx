import { RotateCcw } from "lucide-react";
import { proofIcons } from "@/config/social-proof";
import { pricingProof } from "@/content/social-proof";
import { getRatingSummary } from "@/lib/stats/social-proof";
import { IconStack } from "@/components/ui/IconStack";
import { CountProof } from "@/components/social-proof/CountProof";
import { ReviewersProof } from "@/components/social-proof/ReviewersProof";
import { SiteProof } from "@/components/social-proof/SiteProof";

export async function PricingProof() {
  const rating = await getRatingSummary();

  return (
    <SiteProof
      items={[
        ...(rating ? [{ id: "reviewers", content: <ReviewersProof /> }] : []),
        { id: "tools", content: <CountProof {...pricingProof.tools} visual={<IconStack srcs={proofIcons} />} /> },
        { id: "refund", content: <CountProof {...pricingProof.refund} icon={RotateCcw} /> },
      ]}
    />
  );
}
