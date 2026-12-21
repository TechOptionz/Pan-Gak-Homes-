import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Arrow } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { QuoteLink } from "@/components/QuoteLink";
import { Slot } from "@/components/Slot";
import { mailHref, site, telHref } from "@/config/site";
import { cx } from "@/lib/ui";
import { CopyButton } from "./CopyButton";
import s from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, email or request a quote.",
};

const rows: { label: string; value: string; actions?: ReactNode }[] = [
  {
    label: "Call",
    value: site.phone,
    actions: (
      <a className="lk" href={telHref}>
        <span>Call now</span>
      </a>
    ),
  },
  {
    label: "Email",
    value: site.email,
    actions: (
      <>
        <a className="lk" href={mailHref}>
          <span>Write to us</span>
        </a>
        <CopyButton value={site.email} />
      </>
    ),
  },
  { label: "Service area", value: site.serviceArea },
  { label: "Hours", value: site.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        variant="split"
        label="Contact"
        lines={["Tell us about", <em key="a">the work.</em>]}
        lead={<p>Call, email or request a quote. We will reply with the next step.</p>}
        cta={false}
        image={{ src: "p6", pos: "50% 74%" }}
      />

      <section className={s.details}>
        <div className="mx">
          {rows.map((r) => (
            <div className={cx("srow", s.row)} data-fd key={r.label}>
              <div className="lb">{r.label}</div>
              <div className={cx("se h3", s.value)}>{r.value}</div>
              {r.actions ? <div className={s.acts}>{r.actions}</div> : null}
            </div>
          ))}
          <div className="hr" />
        </div>
      </section>

      <section className="sec be">
        <div className="g12">
          <div className={s.bigCol}>
            <QuoteLink variant="bare" arrow={false} className={cx("se dl", s.big)}>
              <span className={s.bigLines} data-rv>
                <span className="ln">
                  <span>
                    <u>Request</u>
                    <span className="d-only">&nbsp;</span>
                  </span>
                </span>
                <span className="ln">
                  <span className={s.bigLast}>
                    <u>a quote</u>
                    <Arrow className="m-only" />
                  </span>
                </span>
              </span>
              <Arrow className="d-only" />
            </QuoteLink>
          </div>
          <p className={cx("bl", s.bigNote)} data-fd>
            Three short steps. Add plans or photographs if you have them.
          </p>
        </div>
      </section>

      <section className={s.photo}>
        <div className="g12">
          <div className={s.photoCol}>
            <Slot
              name="contact-closing-1"
              ratio="21/9"
              mRatio="3/2"
              reveal
              sizes="(min-width: 900px) 66vw, 100vw"
            />
          </div>
        </div>
      </section>
    </>
  );
}
