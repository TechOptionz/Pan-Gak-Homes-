"use client";

import { useId, useState, type ReactNode } from "react";
import { cx } from "@/lib/ui";
import { Icon } from "./icons";
import { QuoteLink } from "./QuoteLink";

export type FaqItem = {
  q: string;
  /** The answer. Leave out until the client supplies one; the row then offers "Ask us" only. */
  a?: ReactNode;
};

type Props = {
  items: FaqItem[];
  /** Service preselected in the quote form by the "Ask us" links. */
  service?: string;
};

/**
 * Ruled accordion. Every row starts closed and several may be open at once.
 * Answers are optional: add an `a` to an item and it appears above "Ask us".
 */
export function Faq({ items, service }: Props) {
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const base = useId();

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <>
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const panel = `${base}-a${i}`;
        return (
          <div className={cx("fq", isOpen && "open")} key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => toggle(i)}
              >
                {item.q}
                <Icon name="plus" />
              </button>
            </h3>
            <div className="fa b" id={panel}>
              {item.a ? <div className="fan">{item.a}</div> : null}
              <QuoteLink variant="lk" service={service}>
                Ask us
              </QuoteLink>
            </div>
          </div>
        );
      })}
      <div className="fq fqe b">
        Something else?{" "}
        <QuoteLink variant="bare" service={service} arrow={false}>
          Ask us.
        </QuoteLink>
      </div>
    </>
  );
}
