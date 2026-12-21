"use client";

import { useEffect } from "react";
import { DESKTOP_QUERY } from "@/lib/ui";

const REVEAL = "[data-rv],[data-fd],[data-im]";

/** How quickly a track catches up with the scroll position: a time constant, in ms. */
const GLIDE = 110;

/** The furthest a drifting element (data-par) moves from its place, in px. */
const DRIFT_MAX = 44;

/**
 * Runs before first paint (inline in <head>). Marks that scripts run (js), and
 * turns motion on (live) unless the visitor
 * asks for reduced motion. With scripts off the class is never added and every
 * element is simply shown in its finished state.
 */
export const motionBootScript = `(function(){var c=document.documentElement.classList;c.add('js');try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)c.add('live')}catch(e){}})()`;

/** A process track as it is laid out, before it is moved: all in px from its left edge. */
type Track = {
  steps: HTMLElement[];
  lefts: number[];
  mids: number[];
  /** Width of the window the track passes through, and how far the track travels. */
  view: number;
  dist: number;
};

const measure = (stage: HTMLElement, track: HTMLElement): Track => {
  const steps = Array.from(track.children).filter(
    (el): el is HTMLElement => el instanceof HTMLElement && el.classList.contains("stp"),
  );
  const x0 = track.getBoundingClientRect().left;
  const boxes = steps.map((el) => el.getBoundingClientRect());
  const view = stage.clientWidth;
  return {
    steps,
    lefts: boxes.map((b) => b.left - x0),
    mids: boxes.map((b) => b.left - x0 + b.width / 2),
    view,
    dist: Math.max(0, track.scrollWidth - view),
  };
};

/**
 * Progress (0 to 1) at which step i is the one in focus. The point of focus
 * travels with the track: on the first step at 0, on the last at 1.
 */
const stepAt = (t: Track, i: number) => {
  const a = t.mids[0];
  const b = t.mids[t.mids.length - 1];
  return b > a ? (t.mids[i] - a) / (b - a) : 0;
};

/** The step in focus at progress q, as a position in the list: 1.5 is halfway from the second to the third. */
const focusAt = (t: Track, q: number) => {
  const last = t.mids.length - 1;
  if (last < 1) return 0;
  const x = t.mids[0] + (t.mids[last] - t.mids[0]) * q;
  let f = 0;
  for (let i = 0; i < last; i++) {
    if (x >= t.mids[i]) f = i + Math.min(1, (x - t.mids[i]) / (t.mids[i + 1] - t.mids[i]));
  }
  return f;
};

/**
 * Site-wide motion, mounted once in the root layout.
 *
 * 1. Entrances. Elements marked data-rv (heading lines), data-fd (fade) or
 *    data-im (image unmask) get the class `in` once 20% of them is in view.
 *    Each plays once. The class is added outside React, so give such elements
 *    a className that does not change between renders.
 *
 * 2. Sticky stages. Every `.stg` gets its scroll progress as --p (0 to 1),
 *    read from its place in the document. The page scrolls normally
 *    throughout; nothing is intercepted.
 *
 * 3. The process track. A stage that holds a `.trk` has the track moved
 *    sideways by that progress, gliding to the scroll position, not locked to
 *    it. Each step is given --x (its distance from the middle of the window,
 *    in window widths) and the class `on` once it has come into view; the
 *    step names (`[data-step-go]`) show which step is in focus and scroll to
 *    a step when pressed.
 *
 * 4. Drift. An element with data-par="0.04" moves that share of its distance
 *    from the middle of the window, so neighbours with different values pass
 *    at slightly different speeds. Desktop only.
 *
 * Under prefers-reduced-motion none of it runs: the `live` class is removed and
 * the stylesheet shows the finished, static composition.
 */
export function Motion() {
  useEffect(() => {
    const html = document.documentElement;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia(DESKTOP_QUERY);
    let io: IntersectionObserver | null = null;
    let mo: MutationObserver | null = null;
    let raf = 0;
    let live = false;
    let then = 0;
    /* Per stage: where its track has glided to, and the step last marked. */
    let glide = new WeakMap<HTMLElement, number>();
    let marked = new WeakMap<HTMLElement, number>();
    let drift = new WeakMap<HTMLElement, number>();

    const each = (root: ParentNode, fn: (el: Element) => void) => {
      if (root instanceof Element && root.matches(REVEAL)) fn(root);
      root.querySelectorAll(REVEAL).forEach(fn);
    };

    const clearTrack = (stage: HTMLElement, track: HTMLElement) => {
      track.style.transform = "";
      track.querySelectorAll<HTMLElement>(".stp").forEach((step) => {
        step.style.removeProperty("--x");
      });
      stage.querySelectorAll("[data-step-go]").forEach((b) => b.removeAttribute("aria-current"));
      const bar = stage.querySelector<HTMLElement>(".prl i");
      if (bar) bar.style.transform = "";
      glide.delete(stage);
      marked.delete(stage);
    };

    const frame = (now: number) => {
      raf = 0;
      if (!live) return;
      const dt = Math.min(64, Math.max(1, now - then));
      then = now;
      let moving = false;

      document.querySelectorAll<HTMLElement>(".stg").forEach((stage) => {
        const pin = stage.querySelector<HTMLElement>(":scope > .pin");
        const sticky = !!pin && getComputedStyle(pin).position === "sticky";
        const track = stage.querySelector<HTMLElement>(".trk");
        if (!sticky || !pin) {
          // Not a stage at this width (e.g. the process section on a phone).
          stage.style.removeProperty("--p");
          if (track && glide.has(stage)) clearTrack(stage, track);
          return;
        }
        const r = stage.getBoundingClientRect();
        const pinH = pin.offsetHeight;
        const span = r.height - pinH;
        const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
        if (!track) {
          stage.style.setProperty("--p", p.toFixed(4));
          return;
        }

        // Read everything first, then write.
        const t = measure(stage, track);
        const shown = r.top < pinH * 0.6 && r.bottom > 0;
        const prev = glide.get(stage);
        let q = prev === undefined ? p : prev + (p - prev) * (1 - Math.exp(-dt / GLIDE));
        if (Math.abs(p - q) < 0.0003) q = p;
        else moving = true;
        glide.set(stage, q);

        stage.style.setProperty("--p", p.toFixed(4));
        const shift = -t.dist * q;
        track.style.transform = `translate3d(${shift.toFixed(1)}px,0,0)`;
        t.steps.forEach((step, i) => {
          const x = (t.mids[i] + shift - t.view / 2) / t.view;
          step.style.setProperty("--x", Math.min(1.5, Math.max(-1.5, x)).toFixed(4));
          if (shown && t.lefts[i] + shift < t.view * 0.88) step.classList.add("on");
        });

        const n = t.steps.filter((step) => !step.classList.contains("end")).length;
        if (!n) return;
        const f = focusAt(t, q);
        const bar = stage.querySelector<HTMLElement>(".prl i");
        if (bar) bar.style.transform = `scaleX(${Math.min(1, (f + 1) / n).toFixed(4)})`;
        const at = Math.round(f);
        if (marked.get(stage) === at) return;
        marked.set(stage, at);
        const count = stage.querySelector<HTMLElement>("[data-step-count]");
        if (count) {
          const k = Math.min(n, at + 1);
          count.textContent = `${String(k).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
        }
        stage.querySelectorAll<HTMLElement>("[data-step-go]").forEach((b) => {
          if (Number(b.dataset.stepGo) === at) b.setAttribute("aria-current", "step");
          else b.removeAttribute("aria-current");
        });
      });

      /* Drift: again read, then write. An element's own offset is taken off
         its measured place, so the result does not feed on itself. */
      const vh = window.innerHeight;
      const wide = desktop.matches;
      const moves: [HTMLElement, number][] = [];
      document.querySelectorAll<HTMLElement>("[data-par]").forEach((el) => {
        const was = drift.get(el) ?? 0;
        if (!wide) {
          if (was) moves.push([el, 0]);
          return;
        }
        const b = el.getBoundingClientRect();
        const top = b.top - was;
        if (top + b.height < -vh || top > vh * 2) return;
        const y = (top + b.height / 2 - vh / 2) * (Number(el.dataset.par) || 0);
        moves.push([el, Math.round(Math.min(DRIFT_MAX, Math.max(-DRIFT_MAX, y)) * 10) / 10]);
      });
      moves.forEach(([el, y]) => {
        if (drift.get(el) === y) return;
        drift.set(el, y);
        el.style.transform = y ? `translate3d(0,${y}px,0)` : "";
      });

      if (moving) tick();
    };
    const tick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    /* Scroll the document to the position that shows one step of a stage. */
    const showStep = (stage: HTMLElement, pick: number | HTMLElement, smooth: boolean) => {
      const pin = stage.querySelector<HTMLElement>(":scope > .pin");
      const track = stage.querySelector<HTMLElement>(".trk");
      if (!pin || !track || getComputedStyle(pin).position !== "sticky") return;
      const t = measure(stage, track);
      const i = typeof pick === "number" ? pick : t.steps.indexOf(pick);
      if (i < 0 || i >= t.steps.length || !t.dist) return;
      const span = stage.offsetHeight - pin.offsetHeight;
      const top = stage.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + span * stepAt(t, i), behavior: smooth ? "smooth" : "auto" });
    };

    /* Keyboard: focusing something inside a step scrolls the document to the
       position that shows that step. */
    const onFocusIn = (ev: FocusEvent) => {
      if (!live) return;
      const target = ev.target as HTMLElement | null;
      const step = target?.closest<HTMLElement>(".trk .stp");
      const stage = step?.closest<HTMLElement>(".stg");
      if (step && stage) showStep(stage, step, false);
    };

    /* The step names under the track. */
    const onClick = (ev: MouseEvent) => {
      if (!live) return;
      const target = ev.target as Element | null;
      const btn = target?.closest<HTMLElement>("[data-step-go]");
      const stage = btn?.closest<HTMLElement>(".stg");
      if (btn && stage) showStep(stage, Number(btn.dataset.stepGo), true);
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
      document.querySelectorAll<HTMLElement>(".trk .stp").forEach((s) => {
        s.classList.remove("on");
        s.style.removeProperty("--x");
      });
      document.querySelectorAll<HTMLElement>(".prl i").forEach((i) => (i.style.transform = ""));
      document
        .querySelectorAll("[data-step-go]")
        .forEach((b) => b.removeAttribute("aria-current"));
      document.querySelectorAll<HTMLElement>("[data-par]").forEach((el) => (el.style.transform = ""));
      glide = new WeakMap();
      marked = new WeakMap();
      drift = new WeakMap();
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
      frame(performance.now());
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
    document.addEventListener("click", onClick);
    mq.addEventListener("change", start);

    return () => {
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      stop();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("click", onClick);
      mq.removeEventListener("change", start);
    };
  }, []);

  return null;
}
