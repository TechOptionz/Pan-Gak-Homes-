import Image from "next/image";
import Link from "next/link";
import { QuoteLink } from "./QuoteLink";
import { cx } from "@/lib/ui";

type Tone = "light" | "dark";

type Props = {
  /** Ground behind the row on desktop: walnut logo on light, ivory-gold on dark. */
  tone?: Tone;
  /** Ground behind the row on the phone, when it differs from desktop. */
  mTone?: Tone;
};

const logo = {
  light: "/images/logo-wa-lockup.png",
  dark: "/images/logo-iv-lockup.png",
} as const;

/* The lockup (monogram, name and strapline) is 1565 x 761. Declared at its
   largest displayed size so a small file is requested; CSS sets the height. */
const SIZE = { width: 222, height: 108 };

/**
 * The first-screen row: the full logo centred and, on desktop, a "Request a
 * quote" link at the right. It sits at the top of each page's first section
 * and scrolls away with it. The section must be position: relative.
 */
export function TopRow({ tone = "light", mTone }: Props) {
  const phone = mTone ?? tone;
  const split = phone !== tone;
  return (
    <div className={cx("top", tone === "light" ? "c-wa" : "c-iv")}>
      <Link className="top-logo" href="/" aria-label="PAN GAK HOME, homepage">
        <Image
          className={cx("logo", split && "d-only")}
          src={logo[tone]}
          alt="PAN GAK HOME"
          {...SIZE}
          loading="eager"
        />
        {split ? (
          <Image className="logo m-only" src={logo[phone]} alt="PAN GAK HOME" {...SIZE} loading="eager" />
        ) : null}
      </Link>
      <QuoteLink variant="lk">Request a quote</QuoteLink>
    </div>
  );
}
