import type { ReactNode } from "react";
import { Lines } from "./Lines";

type Props = {
  label: string;
  /** Heading lines on desktop, and on the phone when the breaks differ. */
  title: ReactNode[];
  mTitle?: ReactNode[];
  /** The paragraphs, list and action that answer the heading. */
  children: ReactNode;
};

/**
 * A statement and its answer, side by side: the heading fills the left of the
 * page and the text sits beside it, so neither half is left empty.
 * Used inside a `.sec` section, under its top rule.
 */
export function Statement({ label, title, mTitle, children }: Props) {
  return (
    <div className="g12 stm">
      <div className="lb stml">{label}</div>
      <h2 className="se h2 stmh" data-rv>
        <Lines d={title} m={mTitle} />
      </h2>
      <div className="stmb">{children}</div>
    </div>
  );
}
