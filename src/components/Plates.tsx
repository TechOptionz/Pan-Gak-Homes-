"use client";

import { useSet } from "@/lib/useSet";
import { pad2 } from "@/lib/ui";
import { Icon } from "./icons";
import { Pic, type PicProps } from "./Pic";

type Props = {
  /** The photographs, in desktop order. */
  items: PicProps[];
  /**
   * Order on the phone, as indexes into `items`, when it differs from desktop.
   * E.g. [2, 3, 4, 0, 1] shows items[2] first.
   */
  mOrder?: number[];
  ratio?: string;
  /** Names for the buttons, e.g. "detail" gives "Previous detail" / "Next detail". */
  noun?: string;
  sizes?: string;
};

/**
 * A manual carousel with a counter: buttons, arrow keys, and swipe on touch
 * screens. No auto-advance. Which layer shows is decided in CSS from the set's
 * position (data-at) and each layer's desktop and phone position, so the
 * server-rendered page is already correct at both widths.
 */
export function Plates({ items, mOrder, ratio = "3/2", noun = "image", sizes }: Props) {
  const set = useSet(items.length);
  const phonePos = (i: number) => (mOrder ? mOrder.indexOf(i) : i);

  return (
    <div className="plates" data-at={set.at} onKeyDown={set.onKeyDown} {...set.swipe}>
      <div className="im" data-im style={{ aspectRatio: ratio.replace("/", " / ") }}>
        {items.map((item, i) => (
          <div className="lay" data-d={i} data-m={phonePos(i)} key={i}>
            <Pic fill sizes={sizes} {...item} />
          </div>
        ))}
      </div>
      <div className="plc">
        <div className="lb c-bd cnt" aria-live="polite">
          {pad2(set.at + 1)} / {pad2(items.length)}
        </div>
        <button
          type="button"
          className="rb"
          aria-label={`Previous ${noun}`}
          onClick={() => set.shift(-1)}
        >
          <Icon name="prev" />
        </button>
        <button type="button" className="rb" aria-label={`Next ${noun}`} onClick={() => set.shift(1)}>
          <Icon name="next" />
        </button>
      </div>
    </div>
  );
}
