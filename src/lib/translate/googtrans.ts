import { DEFAULT_LANGUAGE } from "@/config/languages";
import { rememberLanguageChoice } from "@/lib/translate/language-choice";

const COOKIE_NAME = "googtrans";
const ONE_YEAR = 60 * 60 * 24 * 365;

export function readTranslateLanguage(): string {
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]*)`));
  const target = match ? decodeURIComponent(match[1]).split("/").pop() : undefined;
  return target || DEFAULT_LANGUAGE;
}

function cookieDomains() {
  const { hostname } = window.location;
  const rootDomain = hostname.split(".").slice(-2).join(".");
  return ["", `; domain=${hostname}`, `; domain=.${hostname}`, `; domain=.${rootDomain}`];
}

function clearTranslateCookie() {
  cookieDomains().forEach((domain) => {
    document.cookie = `${COOKIE_NAME}=; path=/; max-age=0${domain}`;
  });
}

export function writeTranslateCookie(code: string) {
  clearTranslateCookie();
  if (code !== DEFAULT_LANGUAGE) {
    document.cookie = `${COOKIE_NAME}=/${DEFAULT_LANGUAGE}/${code}; path=/; max-age=${ONE_YEAR}; SameSite=Lax`;
  }
}

export function setTranslateLanguage(code: string) {
  rememberLanguageChoice(code);
  writeTranslateCookie(code);
  window.location.reload();
}
