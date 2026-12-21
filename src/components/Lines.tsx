import type { ReactNode } from "react";

type Props = {
  /** Lines as set on desktop. */
  d: ReactNode[];
  /** Lines as set on the phone, when the breaks differ. */
  m?: ReactNode[];
};

const set = (lines: ReactNode[]) =>
  lines.map((line, i) => (
    <span className="ln" key={i}>
      <span>{line}</span>
    </span>
  ));

/**
 * Heading lines for the line-by-line reveal. Put inside an element that has
 * `data-rv`:
 *
 *   <h2 className="se h1" data-rv>
 *     <Lines d={["Six services, one standard."]} m={["Six services,", "one standard."]} />
 *   </h2>
 *
 * The designer chose the line breaks, and they differ between the desktop and
 * phone compositions. When `m` is given both sets are rendered and the one
 * that does not apply is removed with `display: none`, so it is not read twice
 * by assistive technology. A line that is too long for a narrow window wraps
 * inside its own mask.
 */
export function Lines({ d, m }: Props) {
  if (!m) return <>{set(d)}</>;
  return (
    <>
      <span className="lnd">{set(d)}</span>
      <span className="lnm">{set(m)}</span>
    </>
  );
}
