"use client";

import { useEffect } from "react";

const REVEAL = "[data-rv],[data-fd],[data-im]";

/**
 * Runs before first paint (inline in <head>). Marks that scripts run (js), and
 * turns motion on (live) unless the visitor
 * asks for reduced motion. With scripts off the class is never added and every
 * element is simply shown in its finished state.
 */
export const motionBootScript = `(function(){var c=document.documentElement.classList;c.add('js');try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)c.add('live')}catch(e){}})()`;

/**
 * Site-wide motion, mounted once in the root layout.
 *
 * 1. Entrances. Elements marked data-rv (heading lines), data-fd (fade) or
 *    data-im (image unmask) get the class `in` once 20% of them is in view.
 *    Each plays once. The class is added outside React, so give such elements
 *    a className that does not change between renders.
 *
 * 2. Sticky stages. Every `.stg` gets its scroll progress as --p (0 to 1),
 *    read from its place in the document. A stage that holds a `.trk` also has
 *    the track moved sideways by that progress (the process section). The page
 *    scrolls normally throughout; nothing is intercepted.
 *
 * Under prefers-reduced-motion neither runs: the `live` class is removed and
 * the stylesheet shows the finished, static composition.
 */
export function Motion() {
  useEffect(() => {
    const html = document.documentElement;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let io: IntersectionObserver | null = null;
    let mo: MutationObserver | null = null;
    let raf = 0;
    let live = false;

    const each = (root: ParentNode, fn: (el: Element) => void) => {
      if (root instanceof Element && root.matches(REVEAL)) fn(root);
      root.querySelectorAll(REVEAL).forEach(fn);
    };

    const frame = () => {
      raf = 0;
      if (!live) return;
      document.querySelectorAll<HTMLElement>(".stg").forEach((stage) => {
        const pin = stage.querySelector<HTMLElement>(":scope > .pin");
        const sticky = !!pin && getComputedStyle(pin).position === "sticky";
        const track = stage.querySelector<HTMLElement>(".trk");
        if (!sticky || !pin) {
          // Not a stage at this width (e.g. the process section on a phone).
          stage.style.removeProperty("--p");
          if (track) track.style.transform = "";
          return;
        }
        const r = stage.getBoundingClientRect();
        const span = r.height - pin.offsetHeight;
        const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
        stage.style.setProperty("--p", p.toFixed(4));

        if (!track) return;
        const dist = Math.max(0, track.scrollWidth - stage.clientWidth);
        track.style.transform = `translate3d(${(-dist * p).toFixed(1)}px,0,0)`;
        const bar = stage.querySelector<HTMLElement>(".prl i");
        if (bar) bar.style.transform = `scaleX(${Math.max(0.02, p).toFixed(4)})`;
        const n = track.querySelectorAll(".stp:not(.end)").length;
        const count = stage.querySelector<HTMLElement>("[data-step-count]");
        if (count && n) {
          const k = Math.min(n, Math.floor(p * n) + 1);
          const text = `${String(k).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
          if (count.textContent !== text) count.textContent = text;
        }
      });
    };
    const tick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    /* Keyboard: focusing something inside a step scrolls the document to the
       position that shows that step. */
    const onFocusIn = (ev: FocusEvent) => {
      if (!live) return;
      const target = ev.target as HTMLElement | null;
      const step = target?.closest<HTMLElement>(".trk .stp");
      const stage = step?.closest<HTMLElement>(".stg");
      const track = step?.closest<HTMLElement>(".trk");
      const pin = stage?.querySelector<HTMLElement>(":scope > .pin");
      if (!step || !stage || !track || !pin) return;
      if (getComputedStyle(pin).position !== "sticky") return;
      const dist = Math.max(0, track.scrollWidth - stage.clientWidth);
      if (!dist) return;
      const p = Math.min(1, Math.max(0, (step.offsetLeft - 40) / dist));
      const span = stage.offsetHeight - pin.offsetHeight;
      const top = stage.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + span * p });
    };

    const stop = () => {
      io?.disconnect();
      io = null;
      mo?.disconnect();
      mo = null;
    };

    const start = () => {
      stop();
      live = !mq.matches;
      html.classList.toggle("live", live);
      document.querySelectorAll(REVEAL).forEach((el) => el.classList.remove("in"));
      document.querySelectorAll<HTMLElement>(".stg").forEach((s) => s.style.removeProperty("--p"));
      document.querySelectorAll<HTMLElement>(".trk").forEach((t) => (t.style.transform = ""));
      document.querySelectorAll<HTMLElement>(".prl i").forEach((i) => (i.style.transform = ""));
      if (!live) return;

      if (!("IntersectionObserver" in window)) {
        document.querySelectorAll(REVEAL).forEach((el) => el.classList.add("in"));
      } else {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) {
                en.target.classList.add("in");
                io?.unobserve(en.target);
              }
            });
          },
          { threshold: 0.2 },
        );
        const watch = (el: Element) => {
          if (!el.classList.contains("in")) io?.observe(el);
        };
        each(document, watch);
        /* Pages change without a reload, and some views mount later (project
           list, form states): watch for new elements. */
        mo = new MutationObserver((records) => {
          records.forEach((rec) =>
            rec.addedNodes.forEach((node) => {
              if (node instanceof Element) each(node, watch);
            }),
          );
          tick();
        });
        mo.observe(document.body, { childList: true, subtree: true });
      }
      frame();
    };

    /* Wait for an idle moment before touching the page: React hydrates the
       page content in separate passes after this component mounts, and a
       class or style added to an element before it is hydrated is reported
       as a mismatch. */
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle
      ? window.requestIdleCallback(start, { timeout: 600 })
      : window.setTimeout(start, 150);
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    document.addEventListener("focusin", onFocusIn);
    mq.addEventListener("change", start);

    return () => {
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      stop();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
      document.removeEventListener("focusin", onFocusIn);
      mq.removeEventListener("change", start);
    };
  }, []);

  return null;
}
