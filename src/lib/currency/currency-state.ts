import { CURRENCY_STORAGE_KEY, DISPLAY_DEFAULT_CURRENCY, isCurrency, type Currency } from "@/config/currency";

export const currencyInitScript = `(function(){var d=document.documentElement;var c=${JSON.stringify(DISPLAY_DEFAULT_CURRENCY)};try{var s=localStorage.getItem(${JSON.stringify(CURRENCY_STORAGE_KEY)});if(s==="INR"||s==="USD")c=s;}catch(e){}d.dataset.currency=c;})();`;

const listeners = new Set<() => void>();

export function currentCurrency(): Currency {
  const value = document.documentElement.dataset.currency;
  return isCurrency(value) ? value : DISPLAY_DEFAULT_CURRENCY;
}

export function serverCurrency(): Currency {
  return DISPLAY_DEFAULT_CURRENCY;
}

export function setDisplayCurrency(currency: Currency) {
  document.documentElement.dataset.currency = currency;
  try {
    localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
  } catch {}
  listeners.forEach((listener) => listener());
}

export function subscribeCurrency(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
