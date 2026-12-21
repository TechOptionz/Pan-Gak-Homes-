"use client";

import { Icon } from "@/components/icons";
import { Pic, Tint, type PicProps } from "@/components/Pic";
import { useSet } from "@/lib/useSet";
import { cx, pad2 } from "@/lib/ui";
import s from "./about.module.css";

type Value = { name: string; text: string; photo: PicProps; mPhoto?: PicProps };

const values: Value[] = [
  {
    name: "Precision",
    text: "Straight, level and square, checked at every stage.",
    photo: { src: "p8", pos: "50% 45%" },
  },
  {
    name: "Reliability",
    text: "We say what we will do, and when. Then we do it.",
    photo: { src: "p6", pos: "50% 75%" },
  },
  {
    name: "Materials",
    text: "The right timber for the place it will live.",
    photo: { src: "p5", pos: "50% 70%" },
    mPhoto: { src: "p1", pos: "40% 52%" },
  },
];

/**
 * Three values. Desktop: one panel at a time, changed with the arrow buttons,
 * the arrow keys or a swipe. Phone: the three panels simply stack.
 */
export function Values() {
  const set = useSet(values.length);
  return (
    <section
      className={cx("dk wn", s.values)}
      aria-roledescription="carousel"
      aria-label="Our values"
      onKeyDown={set.onKeyDown}
      {...set.swipe}
    >
      {values.map((v, i) => (
        <div
          className={cx("lay", i === set.at && "on")}
          key={v.name}
          role="group"
          aria-label={`${v.name}, ${i + 1} of ${values.length}`}
        >
          <Pic
            {...v.photo}
            alt=""
            fill
            reveal
            sizes="100vw"
            className={v.mPhoto ? "d-only" : undefined}
          />
          {v.mPhoto ? (
            <Pic {...v.mPhoto} alt="" fill reveal sizes="100vw" className="m-only" />
          ) : null}
          <Tint o={0.72} />
          <div className={s.valueText}>
            <div className="lb c-cp">{v.name}</div>
            <p className="se qt c-cp">{v.text}</p>
          </div>
        </div>
      ))}
      <div className={s.valueNav}>
        <button
          type="button"
          className="rb"
          aria-label="Previous value"
          onClick={() => set.shift(-1)}
        >
          <Icon name="prev" />
        </button>
        <div className="lb" aria-live="polite">
          {pad2(set.at + 1)} / {pad2(values.length)}
        </div>
        <button type="button" className="rb" aria-label="Next value" onClick={() => set.shift(1)}>
          <Icon name="next" />
        </button>
      </div>
    </section>
  );
}
