"use client";

import { useEffect, type RefObject } from "react";

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "textarea:not([disabled])",
  "select:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

const visible = (el: HTMLElement) => el.getClientRects().length > 0;

/**
 * Keeps keyboard focus inside `ref` while `active` is true, calls `onEscape`
 * on Escape, and returns focus to the element that had it when the trap
 * closed. Tab from the last control goes to the first, and Shift+Tab from the
 * first goes to the last.
 */
export function useFocusTrap(
  ref: RefObject<HTMLElement | null>,
  active: boolean,
  onEscape: () => void,
) {
  useEffect(() => {
    if (!active) return;
    const box = ref.current;
    if (!box) return;
    const opener = document.activeElement as HTMLElement | null;

    const items = () =>
      Array.from(box.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(visible);

    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        onEscape();
        return;
      }
      if (ev.key !== "Tab") return;
      const list = items();
      if (!list.length) {
        ev.preventDefault();
        return;
      }
      const first = list[0];
      const last = list[list.length - 1];
      const at = document.activeElement as HTMLElement | null;
      if (!at || !box.contains(at)) {
        ev.preventDefault();
        first.focus();
      } else if (ev.shiftKey && at === first) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && at === last) {
        ev.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      // Return focus to where it was, unless the opener has left the page.
      if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    };
  }, [ref, active, onEscape]);
}
