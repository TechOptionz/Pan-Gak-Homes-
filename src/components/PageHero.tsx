import type { ReactNode } from "react";
import { cx } from "@/lib/ui";
import { Lines } from "./Lines";
import { Pic, type PicProps } from "./Pic";
import { QuoteLink } from "./QuoteLink";
import { Slot } from "./Slot";
import { TopRow } from "./TopRow";

type Props = {
  /** The small line above the heading: the page or service name. */
  label?: string;
  /** Heading lines on desktop, and on the phone when the breaks differ. */
  lines: ReactNode[];
  mLines?: ReactNode[];
  /** A short paragraph beside the heading (under it on the phone). */
  lead?: ReactNode;
  /** Show "Request a quote". On by default. */
  cta?: boolean;
  /** Service preselected in the quote form. */
  service?: string;
  /** The photograph under the heading. Omit both `image` and `slot` for a text-only hero. */
  image?: Omit<PicProps, "ratio" | "mRatio" | "fill">;
  /** Instead of `image`: an image slot name, shown as a placeholder until filled. */
  slot?: string;
  id?: string;
  children?: ReactNode;
};

/**
 * The hero used at the top of every page: label, display heading, an optional
 * lead and "Request a quote", then one wide photograph. One layout and one set
 * of type sizes, so every page opens the same way.
 */
export function PageHero({
  label,
  lines,
  mLines,
  lead,
  cta = true,
  service,
  image,
  slot,
  id,
  children,
}: Props) {
  const hasSide = Boolean(lead) || cta;
  const hasImage = Boolean(image) || Boolean(slot);
  return (
    <section className={cx("hero", !hasImage && "hero-plain")} id={id}>
      <TopRow tone="light" />
      <div className="g12 hero-t">
        <div className={cx("hero-l", !hasSide && "wide")}>
          {label ? <div className="lb">{label}</div> : null}
          <h1 className={cx("se dl", label && "hero-h")} data-rv>
            <Lines d={lines} m={mLines} />
          </h1>
        </div>
        {hasSide ? (
          <div className="hero-r">
            {lead ? (
              <div className="bl hero-lead" data-fd>
                {lead}
              </div>
            ) : null}
            {cta ? (
              <div className="hero-cta" data-fd>
                <QuoteLink service={service}>Request a quote</QuoteLink>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      {hasImage ? (
        <div className="hero-im">
          {image ? (
            <Pic {...image} fill reveal priority sizes="100vw" />
          ) : (
            <Slot name={slot as string} fill reveal />
          )}
        </div>
      ) : null}
      {children}
    </section>
  );
}
