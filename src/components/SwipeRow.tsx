"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cx, pad2 } from "@/lib/ui";
import { Icon } from "./icons";

type Props = {
  /** Accessible name of the row, e.g. "Services". */
  label: string;
  /** One child per card. */
  children: ReactNode;
  /** Classes for the row itself; give it the desktop layout (e.g. "tri" or a module class). */
  className?: string;
  /** Number shown as the total, when it differs from the number of cards. */
  total?: number;
  /** Render the row as a list (<ol>) instead of a group. */
  list?: boolean;
};

/**
 * A row of cards. Below 900px it is a native horizontal scroller with scroll
 * snap, a count, a progress line and arrow buttons; above, the same children
 * are laid out by the page's own grid and the controls are hidden.
 */
export function SwipeRow({ label, children, className, total, list }: Props) {
  const row = useRef<HTMLDivElement & HTMLOListElement>(null);
  const [at, setAt] = useState(0);
  const [n, setN] = useState(0);
  const [scrolls, setScrolls] = useState(false);

  const sync = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const count = el.children.length;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
    setN(count);
    setScrolls(max > 1);
    setAt(Math.round(p * (count - 1)));
  }, []);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const go = (dir: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const card = el.children[0] as HTMLElement | undefined;
    const step = card ? card.getBoundingClientRect().width + 12 : el.clientWidth;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: step * dir, behavior: calm ? "auto" : "smooth" });
  };

  const shown = total ?? n;
  const Row = list ? "ol" : "div";

  return (
    <div className="snapbox">
      <Row
        ref={row}
        className={cx("snap", className)}
        role={list ? undefined : "group"}
        aria-label={label}
        // Only a scrolling row needs to be reachable by keyboard.
        tabIndex={scrolls ? 0 : undefined}
      >
        {children}
      </Row>
      <div className="snc">
        <div className="lb cnt" aria-hidden="true">
          {pad2(Math.min(at + 1, shown || 1))} / {pad2(shown || 1)}
        </div>
        <div className="sbar">
          <i style={n ? { transform: `scaleX(${((at + 1) / n).toFixed(4)})` } : undefined} />
        </div>
        <div className="sbtn">
          <button type="button" className="rb" aria-label="Previous" onClick={() => go(-1)}>
            <Icon name="prev" />
          </button>
          <button type="button" className="rb" aria-label="Next" onClick={() => go(1)}>
            <Icon name="next" />
          </button>
        </div>
      </div>
    </div>
  );
}
