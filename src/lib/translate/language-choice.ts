const CHOICE_KEY = "pexlora-language-choice";

export function rememberLanguageChoice(code: string) {
  try {
    window.localStorage.setItem(CHOICE_KEY, code);
  } catch {}
}

export function hasLanguageChoice() {
  try {
    return window.localStorage.getItem(CHOICE_KEY) !== null;
  } catch {
    return true;
  }
}
