"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import { photos, type PhotoId } from "@/components/Pic";
import { cx, pad2 } from "@/lib/ui";
import s from "./home.module.css";

export type HeroSlide = {
  /** A photograph id from <Pic> (e.g. "p1", "exterior-02"). */
  src: PhotoId;
  /** Crop focus (object-position), and the phone's when it differs. */
  pos?: string;
  mPos?: string;
};

type Props = {
  slides: HeroSlide[];
  /** The heading and lead, laid over the photographs. */
  children: ReactNode;
};

/**
 * The Home hero: full-height photographs that cross-fade, with the heading
 * over them and a bar of controls along the foot.
 *
 * The bar's progress line is a CSS animation, and the slide changes when that
 * animation ends, so the line and the change cannot drift apart. It also means
 * that with reduced motion (animations off) nothing advances by itself and the
 * arrows still work.
 *
 * Only the first photograph is in the server markup. The others are mounted
 * once it has loaded, and a slide is not shown until its file has arrived.
 */
export function HeroSlides({ slides, children }: Props) {
  const n = slides.length;
  /* `was` is the photograph being covered: it stays in place underneath while
     the new one fades in over it. */
  const [at, setAt] = useState({ i: 0, was: -1 });
  const [paused, setPaused] = useState(false);
  const [rest, setRest] = useState(false);
  const loaded = useRef<boolean[]>([]);
  /* The progress line has run out but the next file has not arrived yet. */
  const waiting = useRef(false);

  const { i, was } = at;
  const next = (i + 1) % n;

  const go = (to: number) => {
    waiting.current = false;
    const k = ((to % n) + n) % n;
    setAt((a) => (k === a.i ? a : { i: k, was: a.i }));
  };

  const onLoad = (k: number) => {
    loaded.current[k] = true;
    if (k === 0) setRest(true);
    if (waiting.current && k === next) go(k);
  };

  const onLineEnd = () => {
    if (loaded.current[next]) go(next);
    else waiting.current = true;
  };

  return (
    <section className={cx("dk", s.hero)}>
      <div className={cx(s.media, was !== -1 && s.moved)}>
        {slides.map((sl, k) => {
          if (k > 0 && !rest) return null;
          const vars: Record<string, string> = {};
          if (sl.pos) vars["--op"] = sl.pos;
          if (sl.mPos) vars["--opm"] = sl.mPos;
          return (
            <div
              className={cx(s.slide, k === i && s.on, k === was && s.was)}
              style={vars as CSSProperties}
              aria-hidden={k !== i}
              key={sl.src}
            >
              <div className={s.zoom}>
                <Image
                  src={photos[sl.src].file}
                  alt={photos[sl.src].alt}
                  fill
                  sizes="100vw"
                  onLoad={() => onLoad(k)}
                  {...(k === 0
                    ? { loading: "eager" as const, fetchPriority: "high" as const }
                    : {})}
                />
              </div>
            </div>
          );
        })}
        <div className={s.shade} />
      </div>

      {children}

      <div className={cx(s.bar, paused && s.paused)} role="group" aria-label="Photographs">
        <div className={s.count}>
          <span className="lb" aria-hidden="true">
            {pad2(i + 1)}
          </span>
          <div className={s.segs}>
            {slides.map((sl, k) => (
              <button
                type="button"
                className={s.seg}
                aria-label={`Photograph ${k + 1} of ${n}`}
                aria-current={k === i ? "true" : undefined}
                onClick={() => go(k)}
                key={sl.src}
              >
                <i className={cx(k < i && s.done)}>
                  {k === i ? <b onAnimationEnd={onLineEnd} /> : null}
                </i>
              </button>
            ))}
          </div>
          <span className="lb" aria-hidden="true">
            {pad2(n)}
          </span>
        </div>
        <div className={s.ctrl}>
          <button
            type="button"
            className={s.pp}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused((p) => !p)}
          >
            <Icon name={paused ? "play" : "pause"} />
          </button>
          <button
            type="button"
            className="rb"
            aria-label="Previous photograph"
            onClick={() => go(i - 1)}
          >
            <Icon name="prev" />
          </button>
          <button
            type="button"
            className="rb"
            aria-label="Next photograph"
            onClick={() => go(i + 1)}
          >
            <Icon name="next" />
          </button>
        </div>
      </div>
    </section>
  );
}
