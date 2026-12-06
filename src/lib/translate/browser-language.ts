import { DEFAULT_LANGUAGE, languages } from "@/config/languages";

const ALIASES: Record<string, string> = {
  zh: "zh-CN",
  "zh-cn": "zh-CN",
  "zh-sg": "zh-CN",
  "zh-hans": "zh-CN",
  "zh-hans-cn": "zh-CN",
  fil: "tl",
};

const TRADITIONAL_CHINESE = ["zh-tw", "zh-hk", "zh-mo", "zh-hant"];

export function matchBrowserLanguage(preferred: readonly string[]) {
  const first = preferred[0]?.toLowerCase();
  if (!first || first.split("-")[0] === DEFAULT_LANGUAGE) return null;
  if (TRADITIONAL_CHINESE.some((tag) => first.startsWith(tag))) return null;

  const primary = first.split("-")[0];
  const code = ALIASES[first] ?? ALIASES[primary] ?? primary;
  return languages.find((language) => language.code === code) ?? null;
}
