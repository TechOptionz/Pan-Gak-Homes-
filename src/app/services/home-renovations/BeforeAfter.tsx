"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { Icon } from "@/components/icons";
import { Pic, type PicProps } from "@/components/Pic";
import { cx } from "@/lib/ui";
import s from "./home-renovations.module.css";

type Props = {
  /** The same photograph is shown twice; the "before" copy is toned down in CSS
      until real before and after photographs are supplied. */
  before: PicProps;
  after: PicProps;
};

const clamp = (v: number) => Math.min(100, Math.max(0, v));

/**
 * Before and after comparison. Drag anywhere on the picture, use the arrow
 * keys on the handle (5% a press; Home and End jump to the ends), or press
 * "Before" / "After" to slide all the way across. Vertical page scrolling is
 * never blocked (touch-action: pan-y).
 */
export function BeforeAfter({ before, after }: Props) {
  /* Position of the divider from the left, 0 to 100. Left of it is "before". */
  const [x, setX] = useState(50);
  /* True while the divider is sliding to a chip's target (adds the transition). */
  const [glide, setGlide] = useState(false);
  const dragging = useRef(false);

  const fromPointer = (ev: PointerEvent<HTMLDivElement>) => {
    const r = ev.currentTarget.getBoundingClientRect();
    setGlide(false);
    setX(clamp(((ev.clientX - r.left) / r.width) * 100));
  };

  const onPointerDown = (ev: PointerEvent<HTMLDivElement>) => {
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    dragging.current = true;
    ev.currentTarget.setPointerCapture(ev.pointerId);
    fromPointer(ev);
  };
  const onPointerMove = (ev: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) fromPointer(ev);
  };
  const stop = () => {
    dragging.current = false;
  };

  const onKeyDown = (ev: KeyboardEvent<HTMLButtonElement>) => {
    let move: ((v: number) => number) | null = null;
    if (ev.key === "ArrowLeft" || ev.key === "ArrowDown") move = (v) => v - 5;
    else if (ev.key === "ArrowRight" || ev.key === "ArrowUp") move = (v) => v + 5;
    else if (ev.key === "Home") move = () => 0;
    else if (ev.key === "End") move = () => 100;
    if (!move) return;
    const step = move;
    ev.preventDefault();
    setGlide(false);
    setX((v) => clamp(step(v)));
  };

  const slideTo = (target: number) => {
    setGlide(true);
    setX(target);
  };

  return (
    <>
      <div
        className={cx(s.ba, glide && s.glide)}
        style={{ "--x": `${x}%` } as CSSProperties}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stop}
        onPointerCancel={stop}
      >
        <div className={s.bf}>
          <Pic {...before} fill sizes="(min-width: 900px) 84vw, 100vw" />
        </div>
        <div className={s.af}>
          <Pic {...after} fill sizes="(min-width: 900px) 84vw, 100vw" />
        </div>
        <div className={cx("lb", s.tg, s.tgL)}>Before</div>
        <div className={cx("lb", s.tg, s.tgR)}>After</div>
        <div className={s.hd} />
        <button
          type="button"
          className={s.kn}
          role="slider"
          aria-label="Comparison position"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(x)}
          onKeyDown={onKeyDown}
        >
          <Icon name="drag" />
        </button>
      </div>
      <div className={s.baFoot}>
        <p className="sm">Drag the handle, or use the arrow keys.</p>
        <div className={s.baChips}>
          <button type="button" className="chip" onClick={() => slideTo(100)}>
            Before
          </button>
          <button type="button" className="chip" onClick={() => slideTo(0)}>
            After
          </button>
        </div>
      </div>
    </>
  );
}
