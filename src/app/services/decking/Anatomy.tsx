"use client";

import { useState, type ReactNode } from "react";
import { cx } from "@/lib/ui";
import { deckParts as parts } from "./parts";
import s from "./decking.module.css";

const num = (i: number) => `0${i + 1}`;

type Props = {
  /** One photograph per part, in the order of parts.ts (the page names the slots). */
  frames: ReactNode[];
};

/**
 * The six parts of a deck beside one photograph frame. Pointing at, focusing
 * or tapping a part shows its photograph; the frame stays in view while the
 * list is read.
 */
export function Anatomy({ frames }: Props) {
  const [at, setAt] = useState(0);

  return (
    <div className={cx("g12", s.ana)}>
      <div className={s.anaFig}>
        <div className={s.anaFrame}>
          {parts.map((p, i) => (
            <div className={cx("lay", i === at && "on")} key={p.name} aria-hidden={i !== at}>
              {frames[i]}
            </div>
          ))}
          <div className={cx("lb", s.anaTag)} aria-hidden="true">
            {num(at)} &nbsp; {parts[at].name}
          </div>
        </div>
      </div>
      <ol className={s.anaList}>
        {parts.map((p, i) => (
          <li key={p.name}>
            <button
              type="button"
              className={cx(s.ali, at === i && s.on)}
              aria-pressed={at === i}
              onMouseEnter={() => setAt(i)}
              onFocus={() => setAt(i)}
              onClick={() => setAt(i)}
            >
              <span className={cx("lb c-bd", s.aliNum)}>{num(i)}</span>
              <span>
                <span className={s.aliName}>{p.name}</span>
                <span className={cx("b", s.aliText)}>{p.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
