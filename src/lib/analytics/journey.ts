const STORAGE_KEY = "pexlora-last-path";

let current: string | null = null;
let previous: string | null = null;
let tracedDest: string | null = null;
let reloaded = false;

function readLastPath() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveLastPath(pathname: string) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, pathname);
  } catch {}
}

export function markVisitTraced(dest: string) {
  tracedDest = dest;
  saveLastPath(dest);
}

export function isVisitTraced(pathname: string) {
  const traced = reloaded || tracedDest === pathname;
  tracedDest = null;
  return traced;
}

export function visitPath(pathname: string) {
  if (pathname !== current) {
    previous = current ?? readLastPath();
    reloaded = current === null && previous === pathname;
    current = pathname;
    saveLastPath(pathname);
  }
  return previous ?? pathname;
}
