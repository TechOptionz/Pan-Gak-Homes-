import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/ui";
import { Icon } from "./icons";
import { Lines } from "./Lines";
import { Pic, type PicProps } from "./Pic";
import { QuoteLink } from "./QuoteLink";
import { Slot } from "./Slot";

type Photo = Omit<PicProps, "ratio" | "mRatio" | "fill">;

/**
 * The compositions a page can open with. The type is the same in all of them
 * (label, display heading, lead); what changes is where the photograph sits.
 *
 * "stack"  heading and lead side by side, a wide photograph under them.
 *          Without a photograph this is the text-only hero (Quote, 404).
 * "cover"  the photograph fills the first screen, heading over its foot.
 * "split"  text column beside a tall photograph that runs to the window edge.
 *          `flip` puts the photograph on the left.
 * "inset"  everything centred, the photograph framed by the page margins.
 * "duo"    text beside two overlapping photographs (`image` and `image2`).
 */
export type HeroVariant = "stack" | "cover" | "split" | "inset" | "duo";

type Props = {
  variant?: HeroVariant;
  /** "split" only: photograph on the left, text on the right. */
  flip?: boolean;
  /** The small line above the heading: the page or service name. */
  label?: string;
  /** The section this page belongs to, linked before the label ("Services — Decking"). */
  parent?: { href: string; label: string };
  /** Heading lines on desktop, and on the phone when the breaks differ.
      Wrap a phrase in <em> to set it in the italic accent. */
  lines: ReactNode[];
  mLines?: ReactNode[];
  /** A short paragraph with the heading. */
  lead?: ReactNode;
  /** Show "Request a quote". On by default. */
  cta?: boolean;
  /** Something beside the button, usually a second link. */
  extra?: ReactNode;
  /** Service preselected in the quote form. */
  service?: string;
  /** The photograph. Omit both `image` and `slot` for a text-only hero. */
  image?: Photo;
  /** Instead of `image`: an image slot name, shown as a placeholder until filled. */
  slot?: string;
  /** "duo" only: the smaller photograph laid over the corner of the first. */
  image2?: Photo;
  /** A caption with the photograph: a count ("03 / 06") and a line of text. */
  count?: string;
  note?: ReactNode;
  id?: string;
  children?: ReactNode;
};

/**
 * The hero at the top of every page except Home (which has its slideshow).
 * One component, several compositions: see HeroVariant.
 */
export function PageHero({
  variant = "stack",
  flip,
  label,
  parent,
  lines,
  mLines,
  lead,
  cta = true,
  extra,
  service,
  image,
  slot,
  image2,
  count,
  note,
  id,
  children,
}: Props) {
  const hasSide = Boolean(lead) || cta || Boolean(extra);
  const hasImage = Boolean(image) || Boolean(slot);

  const eyebrow = label ? (
    <div className="lb hero-eb">
      {parent ? (
        <>
          <Link href={parent.href}>{parent.label}</Link>
          <span className="hero-sl" aria-hidden="true" />
        </>
      ) : null}
      <span>{label}</span>
    </div>
  ) : null;

  const heading = (
    <h1 className={cx("se dl", label && "hero-h")} data-rv>
      <Lines d={lines} m={mLines} />
    </h1>
  );

  const side = hasSide ? (
    <div className="hero-r">
      {lead ? (
        <div className="bl hero-lead" data-fd>
          {lead}
        </div>
      ) : null}
      {cta || extra ? (
        <div className="hero-cta" data-fd>
          {cta ? <QuoteLink service={service}>Request a quote</QuoteLink> : null}
          {extra}
        </div>
      ) : null}
    </div>
  ) : null;

  const photo = (reveal: boolean, sizes: string) =>
    image ? (
      <Pic {...image} fill reveal={reveal} priority sizes={sizes} />
    ) : slot ? (
      <Slot name={slot} fill reveal={reveal} priority sizes={sizes} />
    ) : null;

  const caption =
    count || note ? (
      <div className="hero-cap">
        {count ? <span className="lb">{count}</span> : null}
        {note ? <span className="sm">{note}</span> : null}
      </div>
    ) : null;

  const scroll = (
    <span className="lb hero-sc" aria-hidden="true">
      Scroll
      <Icon name="down" />
    </span>
  );

  if (variant === "cover" && hasImage) {
    return (
      <>
        <section className="hero hero-cover dk" id={id}>
          <div className="hero-im">
            {photo(false, "100vw")}
            <div className="hero-sh" />
          </div>
          <div className="g12 hero-t">
            <div className="hero-l">
              {eyebrow}
              {heading}
            </div>
            {side}
          </div>
          <div className="hero-ft">
            {caption ?? <span />}
            {scroll}
          </div>
        </section>
        {children}
      </>
    );
  }

  if (variant === "split" && hasImage) {
    return (
      <>
        <section className={cx("hero hero-split", flip && "flip")} id={id}>
          <div className="g12 hero-g">
            <div className="hero-l">
              {eyebrow}
              <div className="hero-b">
                {heading}
                {side}
              </div>
            </div>
            <div className="hero-m">
              <div className="hero-im">{photo(true, "(min-width: 900px) 45vw, 100vw")}</div>
              {caption ? <div className="hero-card">{caption}</div> : null}
            </div>
          </div>
        </section>
        {children}
      </>
    );
  }

  if (variant === "inset" && hasImage) {
    return (
      <>
        <section className="hero hero-inset" id={id}>
          <div className="hero-c">
            {eyebrow}
            {heading}
            {side}
          </div>
          <div className="hero-m">
            <div className="hero-im">{photo(true, "100vw")}</div>
          </div>
          <div className="hero-ft">
            {caption ?? <span />}
            {scroll}
          </div>
        </section>
        {children}
      </>
    );
  }

  if (variant === "duo" && hasImage) {
    return (
      <>
        <section className="hero hero-duo" id={id}>
          <div className="g12 hero-g">
            <div className="hero-l">
              {eyebrow}
              {heading}
              {side}
            </div>
            <div className="hero-m">
              <div className="hero-im">{photo(true, "(min-width: 900px) 40vw, 82vw")}</div>
              {image2 ? (
                <div className="hero-im2">
                  <Pic {...image2} fill reveal sizes="(min-width: 900px) 24vw, 52vw" />
                </div>
              ) : null}
            </div>
          </div>
        </section>
        {children}
      </>
    );
  }

  return (
    <section className={cx("hero hero-stack", !hasImage && "hero-plain")} id={id}>
      <div className="g12 hero-t">
        <div className={cx("hero-l", !hasSide && "wide")}>
          {eyebrow}
          {heading}
        </div>
        {side}
      </div>
      {hasImage ? <div className="hero-im">{photo(true, "100vw")}</div> : null}
      {children}
    </section>
  );
}
