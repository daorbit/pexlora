import { DEFAULT_LANGUAGE } from "@/config/languages";
import { matchBrowserLanguage } from "@/lib/translate/browser-language";
import { readTranslateLanguage, writeTranslateCookie } from "@/lib/translate/googtrans";
import { hasLanguageChoice, rememberLanguageChoice } from "@/lib/translate/language-choice";

export function applyBrowserLanguage() {
  if (hasLanguageChoice() || readTranslateLanguage() !== DEFAULT_LANGUAGE) return null;

  const match = matchBrowserLanguage(navigator.languages?.length ? navigator.languages : [navigator.language]);
  rememberLanguageChoice(match?.code ?? DEFAULT_LANGUAGE);
  if (!match) return null;

  writeTranslateCookie(match.code);
  return match;
}
