import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/ui";
import { Lines } from "./Lines";
import { Pic, Tint, type PicProps } from "./Pic";
import { QuoteLink } from "./QuoteLink";
import { Slot } from "./Slot";

type PanelProps = {
  label: string;
  /** Heading lines on desktop, and on the phone when the breaks differ. */
  lines: ReactNode[];
  mLines?: ReactNode[];
  /** Names the two image slots beside the heading: closing-<slot>-1 and closing-<slot>-2
      (see src/content/images.ts). */
  slot: string;
  /** Service preselected in the quote form. */
  service?: string;
  /** "walnut" is the Finish Carpentry version: walnut panel, champagne lines. */
  tone?: "beige" | "walnut";
  /** Section classes, e.g. "sec flush". */
  className?: string;
};

/**
 * Closing panel: a hairline-framed panel with a heading, "Request a quote" and
 * "Contact us", beside a staggered pair of photographs.
 */
export function ClosingPanel({
  label,
  lines,
  mLines,
  slot,
  service,
  tone = "beige",
  className = "sec flush",
}: PanelProps) {
  const walnut = tone === "walnut";
  return (
    <section className={className}>
      <div className={cx("cp", walnut && "wn dk")}>
        <div className="cpt">
          <div className="lb">{label}</div>
          <h2 className="se h1" data-rv>
            <Lines d={lines} m={mLines} />
          </h2>
          <div className="acts" data-fd>
            <QuoteLink variant={walnut ? "od" : "btn"} service={service}>
              Request a quote
            </QuoteLink>
            <Link className="lk" href="/contact">
              <span>Contact us</span>
            </Link>
          </div>
        </div>
        <div className="cpi">
          <Slot name={`closing-${slot}-1`} ratio="4/5" reveal sizes="(min-width: 900px) 22vw, 42vw" />
          <Slot name={`closing-${slot}-2`} ratio="4/5" reveal sizes="(min-width: 900px) 22vw, 42vw" />
        </div>
      </div>
    </section>
  );
}

type PhotoProps = {
  /** The small line above the heading. */
  lead: string;
  lines: ReactNode[];
  mLines?: ReactNode[];
  photo: PicProps;
  service?: string;
  /** Tint strength over the photograph. */
  tint?: number;
};

/** Closing photograph: a tinted full-bleed photograph with a centred heading and button. */
export function ClosingPhoto({ lead, lines, mLines, photo, service, tint = 0.82 }: PhotoProps) {
  return (
    <section className="cph dk">
      <Pic fill reveal sizes="100vw" {...photo} />
      <Tint o={tint} />
      <div className="cpx">
        <p className="b" data-fd>
          {lead}
        </p>
        <h2 className="se h1" data-rv>
          <Lines d={lines} m={mLines} />
        </h2>
        <div className="cpa" data-fd>
          <QuoteLink variant="od" service={service}>
            Request a quote
          </QuoteLink>
        </div>
      </div>
    </section>
  );
}
