/**
 * Reference-counted scroll lock shared by the preloader, navigation drawer,
 * and project modal so that releasing one lock never unlocks scrolling while
 * another overlay is still open.
 */
const locks = new Set();
let originalOverflow = "";
let locked = false;

function apply() {
  if (typeof window === "undefined") return;

  if (locks.size > 0) {
    if (!locked) {
      originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.lenis?.stop?.();
      locked = true;
    }
  } else if (locked) {
    document.body.style.overflow = originalOverflow;
    window.lenis?.start?.();
    locked = false;
  }
}

export function isScrollLocked() {
  return locks.size > 0;
}

export function lockScroll(id) {
  locks.add(id);
  apply();
}

export function unlockScroll(id) {
  locks.delete(id);
  apply();
}

/** Called by SmoothScroll after creating the Lenis instance. */
export function syncScrollLock() {
  if (typeof window === "undefined") return;
  if (isScrollLocked()) {
    window.lenis?.stop?.();
  }
}
