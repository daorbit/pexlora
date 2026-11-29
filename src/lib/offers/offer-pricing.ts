import type { Currency } from "@/config/currency";
import { OFFER_CHECKOUT_GRACE_MS, offerPreview, seasonalOffer } from "@/config/offers";

const roundStep: Record<Currency, number> = { INR: 100, USD: 1 };

export const offerEnd = Date.parse(seasonalOffer.endsAt);

export function isOfferActive(now: number, graceMs = 0) {
  return offerPreview || now < offerEnd + graceMs;
}

export function offerAmount(amount: number, currency: Currency) {
  const discounted = (amount * (100 - seasonalOffer.percentOff)) / 100;
  const step = roundStep[currency];
  return Math.floor(discounted / step) * step;
}

export function checkoutPrice(amount: number, currency: Currency, now: number) {
  return isOfferActive(now, OFFER_CHECKOUT_GRACE_MS)
    ? { amount: offerAmount(amount, currency), offerId: seasonalOffer.id }
    : { amount, offerId: null };
}
