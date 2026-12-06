export function onPageLoaded(callback: () => void) {
  if (document.readyState === "complete") {
    callback();
    return () => undefined;
  }
  window.addEventListener("load", callback, { once: true });
  return () => window.removeEventListener("load", callback);
}
