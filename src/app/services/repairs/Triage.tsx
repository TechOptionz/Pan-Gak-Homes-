"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/icons";
import { Pic, type PicProps } from "@/components/Pic";
import { QuoteLink } from "@/components/QuoteLink";
import { cx } from "@/lib/ui";
import s from "./repairs.module.css";

export type TriageItem = {
  title: string;
  signs: string[];
  fix: string;
  photo: PicProps;
};

/**
 * "What needs fixing?": one row open at a time.
 * Desktop: a photograph beside the list stays in view and changes with the
 * open row. Phone: the photograph sits inside the open row.
 */
export function Triage({ items, service }: { items: TriageItem[]; service: string }) {
  const [at, setAt] = useState(0);
  const base = useId();

  return (
    <div className={cx("g12", s.triage)}>
      <div className={s.rows}>
        {items.map((item, i) => {
          const open = i === at;
          const button = `${base}-b${i}`;
          const panel = `${base}-p${i}`;
          return (
            <div className={s.row} key={item.title}>
              <h3 className={s.rowHead}>
                <button
                  type="button"
                  className={cx("se h3", s.tgl)}
                  id={button}
                  aria-expanded={open}
                  aria-controls={panel}
                  onClick={() => setAt(i)}
                >
                  {item.title}
                  <Icon name="plus" />
                </button>
              </h3>
              <div
                className={cx("pan", open && "on")}
                id={panel}
                role="region"
                aria-labelledby={button}
              >
                <div className={s.body}>
                  <Pic {...item.photo} ratio="3/2" sizes="100vw" className="m-only" />
                  <div>
                    <div className="lb">Common signs</div>
                    <ul className="pts v b">
                      {item.signs.map((sign) => (
                        <li key={sign}>{sign}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="lb">What we do</div>
                    <p className={cx("b", s.fix)}>{item.fix}</p>
                    <div className={s.ask}>
                      <QuoteLink variant="lk" service={service}>
                        Ask about this repair
                      </QuoteLink>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className={cx("d-only", s.side)}>
        <div className={cx("im", s.stk)} data-im>
          {items.map((item, i) => (
            <div className={cx("lay", i === at && "on")} key={item.title}>
              <Pic {...item.photo} fill sizes="33vw" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
