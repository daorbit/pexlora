const KEY_DIRECTIONS: Record<string, number> = {
  ArrowUp: -1,
  PageUp: -1,
  Home: -1,
  ArrowDown: 1,
  PageDown: 1,
  End: 1,
  " ": 1,
};
const TYPING_FIELDS = "input, textarea, select, [contenteditable='true']";
const SPACE_CONTROLS = "button, a, summary, [role='button'], [role='radio'], [role='switch']";

let locks = 0;
let unlock = () => {};

function canScrollInside(target: EventTarget | null, direction: number) {
  let element = target instanceof Element ? target : null;
  while (element && element !== document.body && element !== document.documentElement) {
    const { scrollTop, scrollHeight, clientHeight } = element;
    const scrollable = scrollHeight > clientHeight && /auto|scroll/.test(getComputedStyle(element).overflowY);
    const atStart = scrollTop <= 0;
    const atEnd = scrollTop + clientHeight >= scrollHeight - 1;
    if (scrollable && !(direction < 0 && atStart) && !(direction > 0 && atEnd)) return true;
    element = element.parentElement;
  }
  return false;
}

function onWheel(event: WheelEvent) {
  if (event.ctrlKey || !event.cancelable) return;
  if (!canScrollInside(event.target, event.deltaY)) event.preventDefault();
}

function onTouchMove(event: TouchEvent) {
  if (event.touches.length > 1 || !event.cancelable) return;
  if (!canScrollInside(event.target, 0)) event.preventDefault();
}

function onKeyDown(event: KeyboardEvent) {
  const direction = KEY_DIRECTIONS[event.key];
  if (!direction || event.defaultPrevented) return;
  const target = event.target instanceof Element ? event.target : null;
  if (target?.closest(TYPING_FIELDS)) return;
  if (event.key === " " && target?.closest(SPACE_CONTROLS)) return;
  if (!canScrollInside(target, direction)) event.preventDefault();
}

function blockScrollEvents() {
  document.addEventListener("wheel", onWheel, { passive: false });
  document.addEventListener("touchmove", onTouchMove, { passive: false });
  document.addEventListener("keydown", onKeyDown);
  return () => {
    document.removeEventListener("wheel", onWheel);
    document.removeEventListener("touchmove", onTouchMove);
    document.removeEventListener("keydown", onKeyDown);
  };
}

function hideOverflow() {
  const previous = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  return () => {
    document.body.style.overflow = previous;
  };
}

function hasVisibleScrollbar() {
  return window.innerWidth > document.documentElement.clientWidth;
}

export function lockScroll() {
  if (locks === 0) unlock = hasVisibleScrollbar() ? blockScrollEvents() : hideOverflow();
  locks += 1;
  return () => {
    locks -= 1;
    if (locks === 0) unlock();
  };
}
