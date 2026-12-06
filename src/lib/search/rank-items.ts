import { searchSynonyms } from "@/content/search-keywords";
import { withinEditDistance } from "@/lib/search/edit-distance";

export type Searchable = { title: string; text: string[]; keywords?: readonly string[] };

const STOP_WORDS = new Set([
  "a", "an", "the", "to", "into", "in", "of", "for", "my", "me", "i", "and", "with", "from", "on", "online", "free",
  "how", "want", "need", "can", "please", "tool", "tools", "make", "file", "files", "karo", "kaise", "ko",
]);

const FIELD_WEIGHTS = { title: 12, keywords: 9, text: 4 };
const MIN_MATCHED_SHARE = 0.6;

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9:]+/g, " ")
    .trim();
}

function wordsOf(value: string) {
  return [...new Set(value.split(" ").filter(Boolean))];
}

function typoAllowance(token: string) {
  if (token.length >= 7) return 2;
  return token.length >= 4 ? 1 : 0;
}

function tokenMatch(token: string, words: string[]) {
  const synonyms = searchSynonyms[token] ?? [];
  const allowance = typoAllowance(token);
  let best = 0;

  for (const word of words) {
    if (word === token) return 1;
    if (word.startsWith(token)) best = Math.max(best, 0.8);
    else if (synonyms.some((synonym) => word === synonym || word.startsWith(synonym))) best = Math.max(best, 0.7);
    else if (allowance && withinEditDistance(word, token, allowance)) best = Math.max(best, 0.6);
  }

  return best;
}

function phraseScore(phrase: string, title: string, keywords: string[], text: string) {
  let score = 0;
  if (title.startsWith(phrase)) score += 120;
  else if (title.includes(phrase)) score += 100;
  if (keywords.some((keyword) => keyword.includes(phrase))) score += 80;
  if (text.includes(phrase)) score += 40;
  return score;
}

function scoreItem(item: Searchable, phrase: string, tokens: string[]) {
  const title = normalize(item.title);
  const keywords = (item.keywords ?? []).map(normalize);
  const text = item.text.map(normalize).join(" ");
  const score = phraseScore(phrase, title, keywords, text);
  if (tokens.length === 0) return score;

  const fields: [string[], number][] = [
    [wordsOf(title), FIELD_WEIGHTS.title],
    [wordsOf(keywords.join(" ")), FIELD_WEIGHTS.keywords],
    [wordsOf(text), FIELD_WEIGHTS.text],
  ];

  let matched = 0;
  let tokenScore = 0;
  for (const token of tokens) {
    const best = Math.max(...fields.map(([words, weight]) => weight * tokenMatch(token, words)));
    if (best > 0) matched += 1;
    tokenScore += best;
  }

  const required = tokens.length >= 3 ? Math.ceil(tokens.length * MIN_MATCHED_SHARE) : tokens.length;
  return matched >= required ? score + tokenScore : score;
}

export function rankItems<T>(items: readonly T[], query: string, toSearchable: (item: T) => Searchable): T[] {
  const phrase = normalize(query);
  if (!phrase) return [...items];
  const tokens = phrase.split(" ").filter((token) => token && !STOP_WORDS.has(token));

  return items
    .map((item, index) => ({ item, index, score: scoreItem(toSearchable(item), phrase, tokens) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.item);
}
