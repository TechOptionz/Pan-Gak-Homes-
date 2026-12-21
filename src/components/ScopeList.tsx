import type { ReactNode } from "react";
import { cx, pad2 } from "@/lib/ui";
import { Lines } from "./Lines";

export type ScopeRow = {
  name: string;
  text: ReactNode;
  /** Short items listed under the text, set in two columns on desktop. */
  points?: string[];
};

type Props = {
  label: string;
  /** Heading lines on desktop, and on the phone when the breaks differ. */
  title: string[];
  mTitle?: string[];
  /** One sentence under the heading. */
  lead?: ReactNode;
  rows: ScopeRow[];
};

/**
 * "What is included": a heading that stays in view on the left while a
 * numbered, ruled list of the parts of the job is read on the right.
 * Used inside a `.sec` section on the service pages.
 */
export function ScopeList({ label, title, mTitle, lead, rows }: Props) {
  return (
    <div className="g12 scp">
      <div className="scph">
        <div className="lb">{label}</div>
        <h2 className="se h2" data-rv>
          <Lines d={title} m={mTitle} />
        </h2>
        {lead ? (
          <p className="b" data-fd>
            {lead}
          </p>
        ) : null}
      </div>
      <ol className="scpl">
        {rows.map((row, i) => (
          <li className={cx("srow scpr", row.points && "has-pts")} data-fd key={row.name}>
            <span className="lb c-bd scpn" aria-hidden="true">
              {pad2(i + 1)}
            </span>
            <h3 className="snm">{row.name}</h3>
            <div className="scpb">
              <p className="b">{row.text}</p>
              {row.points ? (
                <ul className="pts">
                  {row.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
