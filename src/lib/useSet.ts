"use client";

import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/**
 * One active index out of `n`, for tabs, carousels and switchers.
 * Returns the index, setters, and handlers for arrow keys and swipe.
 *
 *   const set = useSet(items.length);
 *   <div onKeyDown={set.onKeyDown} {...set.swipe}> ... </div>
 *
 * `shift` wraps around; `go` clamps to a valid index.
 */
export function useSet(n: number, initial = 0) {
  const [at, setAt] = useState(initial);
  const from = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((i: number) => setAt(((i % n) + n) % n), [n]);
  const shift = useCallback((d: number) => setAt((k) => (((k + d) % n) + n) % n), [n]);

  /* Left and right arrows step through the set, except while typing. */
  const onKeyDown = useCallback(
    (ev: KeyboardEvent<HTMLElement>) => {
      if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
      const tag = (ev.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      ev.preventDefault();
      shift(ev.key === "ArrowRight" ? 1 : -1);
    },
    [shift],
  );

  /* A mostly horizontal drag of more than 36px changes the item. Vertical
     scrolling is never blocked: give the element touch-action: pan-y. */
  const swipe = {
    onPointerDown: (ev: PointerEvent<HTMLElement>) => {
      from.current = { x: ev.clientX, y: ev.clientY };
    },
    onPointerUp: (ev: PointerEvent<HTMLElement>) => {
      const start = from.current;
      from.current = null;
      if (!start) return;
      const dx = ev.clientX - start.x;
      const dy = ev.clientY - start.y;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.5) shift(dx < 0 ? 1 : -1);
    },
    onPointerCancel: () => {
      from.current = null;
    },
  };

  return { at, go, shift, onKeyDown, swipe };
}
