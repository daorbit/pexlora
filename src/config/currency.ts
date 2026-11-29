export const CURRENCIES = ["INR", "USD"] as const;
export type Currency = (typeof CURRENCIES)[number];

export const DEFAULT_CURRENCY: Currency = "INR";

export const DISPLAY_DEFAULT_CURRENCY: Currency = "USD";

export const CURRENCY_STORAGE_KEY = "pexlora-currency";

export type PriceMap = Record<Currency, number>;

const locales: Record<Currency, string> = { INR: "en-IN", USD: "en-US" };

export function isCurrency(value: unknown): value is Currency {
  return CURRENCIES.includes(value as Currency);
}

export function resolveCurrency(value: unknown): Currency {
  return isCurrency(value) ? value : DEFAULT_CURRENCY;
}

export function formatPrice(minor: number, currency: Currency = DEFAULT_CURRENCY) {
  const digits = minor % 100 === 0 ? 0 : 2;
  return new Intl.NumberFormat(locales[currency], {
    style: "currency",
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(minor / 100);
}

export function formatPerDay(minor: number, days: number, currency: Currency = DEFAULT_CURRENCY) {
  return new Intl.NumberFormat(locales[currency], { style: "currency", currency, minimumFractionDigits: 2 }).format(minor / 100 / days);
}
