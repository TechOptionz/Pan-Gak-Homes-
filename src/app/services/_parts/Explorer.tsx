"use client";

import Link from "next/link";
import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { Arrow } from "@/components/icons";
import { Pic, Tint } from "@/components/Pic";
import { services, type ServiceSlug } from "@/content/services";
import { cx } from "@/lib/ui";
import { useSet } from "@/lib/useSet";
import s from "../services.module.css";

const panels: Record<ServiceSlug, { title: string; text: string; points: string[] }> = {
  "custom-homes": {
    title: "A new home, built from your drawings to the last detail.",
    text: "We build new homes from approved plans, working with you and your architect or designer from the first meeting to handover.",
    points: ["New homes", "Framing to finish", "One team throughout"],
  },
  "home-renovations": {
    title: "The house you have, reworked for how you live now.",
    text: "We renovate kitchens, bathrooms and living spaces, build extensions, and take on whole-house renovations.",
    points: ["Rooms and extensions", "Structural alterations", "Matching existing detail"],
  },
  decking: {
    title: "Outdoor timber that is built to stay flat, tight and sound.",
    text: "We design and build decks with the steps, balustrades and screens that belong to them, on a properly built substructure.",
    points: ["New decks", "Steps and balustrades", "Re-decking and repairs"],
  },
  framing: {
    title: "The structure that sets every line that follows.",
    text: "We set out and build wall, floor and roof frames for new homes, extensions and commercial fit-outs.",
    points: ["Wall and roof frames", "Floor systems", "Commercial partitions"],
  },
  repairs: {
    title: "Small problems fixed properly, before they become large ones.",
    text: "We repair doors and windows, floors and stairs, decks, and timber affected by water or pests.",
    points: ["Doors and windows", "Floors and stairs", "Structural timber"],
  },
  "finish-carpentry": {
    title: "The details you see and touch every day.",
    text: "We fit doors, architraves and skirtings, build stairs and balustrades, and make built-in joinery.",
    points: ["Doors and trims", "Stairs", "Built-in joinery"],
  },
};

/**
 * Service explorer: six tabs, one photograph and one panel at a time.
 * Desktop: the names are a vertical list over a full-bleed photograph; hover,
 * click or the arrow keys change the service.
 * Phone: the names are a scrolling row of tabs above a square photograph,
 * which can also be swiped.
 */
export function Explorer() {
  const set = useSet(services.length);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number, focus = false) => {
    const n = services.length;
    const k = ((i % n) + n) % n;
    set.go(k);
    const tab = tabs.current[k];
    if (!tab) return;
    if (focus) tab.focus({ preventScroll: true });
    /* Phone: keep the chosen tab inside the scrolling row. */
    const box = tab.parentElement;
    if (box && box.scrollWidth > box.clientWidth) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.scrollTo({ left: tab.offsetLeft - 20, behavior: calm ? "auto" : "smooth" });
    }
  };

  const onKeyDown = (ev: KeyboardEvent<HTMLDivElement>) => {
    const step =
      ev.key === "ArrowRight" || ev.key === "ArrowDown"
        ? 1
        : ev.key === "ArrowLeft" || ev.key === "ArrowUp"
          ? -1
          : 0;
    if (step) {
      ev.preventDefault();
      select(set.at + step, true);
    } else if (ev.key === "Home") {
      ev.preventDefault();
      select(0, true);
    } else if (ev.key === "End") {
      ev.preventDefault();
      select(services.length - 1, true);
    }
  };

  /* Swipe on the photograph (phone). */
  const start = useRef<{ x: number; y: number } | null>(null);
  const swipe = {
    onPointerDown: (ev: PointerEvent<HTMLDivElement>) => {
      start.current = { x: ev.clientX, y: ev.clientY };
    },
    onPointerUp: (ev: PointerEvent<HTMLDivElement>) => {
      const from = start.current;
      start.current = null;
      if (!from) return;
      const dx = ev.clientX - from.x;
      const dy = ev.clientY - from.y;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.5) select(set.at + (dx < 0 ? 1 : -1));
    },
    onPointerCancel: () => {
      start.current = null;
    },
  };

  return (
    <section className={cx("dk wn", s.ex)}>
      <div className={s.exBg} {...swipe}>
        {services.map((sv, i) => (
          <div className={cx("lay", i === set.at && "on")} key={sv.slug}>
            <Pic src={sv.photo.src} pos={sv.photo.pos} alt="" fill sizes="100vw" />
          </div>
        ))}
        <Tint o={0.78} />
      </div>

      <div className={cx("g12", s.exIn)}>
        <div className={s.exNav}>
          <div className={cx("lb c-cp", s.exLabel)}>Explore</div>
          <div
            className={s.exTabs}
            role="tablist"
            aria-label="Services"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
          >
            {services.map((sv, i) => (
              <button
                type="button"
                role="tab"
                key={sv.slug}
                id={`ex-tab-${sv.slug}`}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                className={cx(s.exTab, i === set.at && s.on)}
                aria-selected={i === set.at}
                aria-controls={`ex-panel-${sv.slug}`}
                tabIndex={i === set.at ? 0 : -1}
                onClick={() => select(i)}
                onPointerEnter={(ev) => {
                  if (ev.pointerType === "mouse") set.go(i);
                }}
              >
                {sv.name}
              </button>
            ))}
          </div>
        </div>

        <div className={s.exPanels}>
          {services.map((sv, i) => {
            const p = panels[sv.slug];
            return (
              <div
                className={cx(s.exPanel, i === set.at && s.on)}
                key={sv.slug}
                role="tabpanel"
                id={`ex-panel-${sv.slug}`}
                aria-labelledby={`ex-tab-${sv.slug}`}
              >
                <h3 className={cx("se", s.exTitle)}>{p.title}</h3>
                <p className={s.exText}>{p.text}</p>
                <ul className="pts b">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div>
                  <Link className="lk" href={sv.href}>
                    <span>View service</span>
                    <Arrow />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
