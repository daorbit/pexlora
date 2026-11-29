import type { PlanId } from "@/config/plans";
import { routes } from "@/config/site";
import { checkoutCopy, planCopy } from "@/content/pricing";
import { checkoutReturnPath } from "@/lib/payments/checkout-intent";
import { withNextParam } from "@/lib/url/next-path";
import { Button, ButtonLink } from "@/components/ui/Button";

type PlanActionProps = {
  id: PlanId;
  signedIn: boolean;
  pendingPlan: PlanId | null;
  onBuy: (id: PlanId) => void;
  variant: "primary" | "outline";
  size?: "md" | "xl";
  className?: string;
};

export function PlanAction({ id, signedIn, pendingPlan, onBuy, variant, size = "xl", className }: PlanActionProps) {
  if (!signedIn) {
    return (
      <ButtonLink href={withNextParam(routes.signUp, checkoutReturnPath(id))} variant={variant} size={size} className={className}>
        {planCopy[id].cta}
      </ButtonLink>
    );
  }

  const pending = pendingPlan === id;
  return (
    <Button
      variant={variant}
      size={size}
      loading={pending}
      disabled={pendingPlan !== null}
      onClick={() => onBuy(id)}
      className={className}
    >
      {pending ? checkoutCopy.processing : planCopy[id].cta}
    </Button>
  );
}
