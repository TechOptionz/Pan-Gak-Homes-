import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ClosingPanel } from "@/components/Closing";
import { Lines } from "@/components/Lines";
import { PageHero } from "@/components/PageHero";
import { Pic } from "@/components/Pic";
import { site } from "@/config/site";
import { cx } from "@/lib/ui";
import { Values } from "./Values";
import s from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "Carpenters and builders who give the hidden work the same care as the visible.",
};

/* Four numbered statements. Each ends with an underlined link. `m` gives the
   phone's line breaks. */
const statements: { tone: string; num: string; d: ReactNode[]; m: ReactNode[] }[] = [
  {
    tone: "",
    num: "c-bd",
    d: [
      "PAN GAK HOME is a carpentry",
      "and construction company. We",
      "build, renovate, repair and finish",
      "homes and commercial spaces.",
      <a href="#approach" key="a">
        How we approach the work.
      </a>,
    ],
    m: [
      "PAN GAK HOME is a",
      "carpentry and",
      "construction company.",
      "We build, renovate,",
      "repair and finish homes",
      "and commercial spaces.",
      <a href="#approach" key="a" aria-label="How we approach the work.">
        How we approach
      </a>,
      /* Second half of the same link, wrapped by the designer onto its own line. */
      <a href="#approach" key="b" tabIndex={-1} aria-hidden="true">
        the work.
      </a>,
    ],
  },
  {
    tone: "be",
    num: "c-bd",
    d: [
      "We start with the structure,",
      "because a straight frame is what",
      "makes a fine finish possible.",
      <Link href="/services/custom-homes" key="a">
        See the process.
      </Link>,
    ],
    m: [
      "We start with the",
      "structure, because",
      "a straight frame is",
      "what makes a fine",
      "finish possible.",
      <Link href="/services/custom-homes" key="a">
        See the process.
      </Link>,
    ],
  },
  {
    tone: "wn dk",
    num: "c-cp",
    d: [
      "We work for homeowners,",
      "and alongside builders,",
      "architects and designers.",
      <Link href="/services" key="a">
        See what we do.
      </Link>,
    ],
    m: [
      "We work for",
      "homeowners, and",
      "alongside builders,",
      "architects and designers.",
      <Link href="/services" key="a">
        See what we do.
      </Link>,
    ],
  },
  {
    tone: "be",
    num: "c-bd",
    d: [
      `We work across ${site.serviceArea}.`,
      <Link href="/contact" key="a">
        Get in touch.
      </Link>,
    ],
    m: [
      "We work across",
      `${site.serviceArea}.`,
      <Link href="/contact" key="a">
        Get in touch.
      </Link>,
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        lines={["We build in timber,", "from the first set-out", "line to the last", "coat of finish."]}
        mLines={["We build in", "timber, from the", "first set-out line", "to the last coat", "of finish."]}
        image={{ src: "p4", pos: "50% 32%" }}
      />

      {/* ---------- Four statements ---------- */}
      {statements.map((st, i) => (
        <section className={cx(st.tone, s.statement)} key={i}>
          <div className="g12">
            <div className={s.num}>
              <div className={cx("lb", st.num)}>{`0${i + 1}`}</div>
            </div>
            <h2 className={cx("se h1", s.say)} data-rv>
              <Lines d={st.d} m={st.m} />
            </h2>
          </div>
        </section>
      ))}

      {/* ---------- Approach ---------- */}
      <section className="sec" id="approach">
        <div className={cx("g12", s.approach)}>
          <div className={s.apText}>
            <div className="hr" />
            <div className="lb">Approach</div>
            <h2 className="se h3" data-rv>
              <Lines d={["Three habits shape every job."]} />
            </h2>
            <p className="b" data-fd>
              We measure before we cut, and we check before we fix. Set-out is done from the
              drawings and confirmed against the site, because the two do not always agree.
            </p>
            <p className="b" data-fd>
              We choose timber for where it will live: what it has to carry, how wet it will get,
              and how it will look in ten years. And we finish what we start, down to the last
              length of trim.
            </p>
          </div>
          <div className={s.apRule} />
          <div className={s.apA}>
            <Pic src="detail-02" ratio="1/1" pos="50% 50%" reveal />
          </div>
          <div className={s.apB}>
            <Pic
              src="p9"
              ratio="3/2"
              pos="30% 45%"
              zoom={1.3}
              reveal
              sizes="(min-width: 900px) 30vw, 70vw"
            />
          </div>
        </div>
      </section>

      {/* ---------- Tools ---------- */}
      <section className={s.tools}>
        <Pic src="p7" ratio="21/9" mRatio="3/2" pos="60% 62%" reveal sizes="100vw" />
        <div className={cx("g12", s.toolsCap)}>
          <p className="sm" data-fd>
            Chisels, planes and squares. Kept sharp, kept true.
          </p>
        </div>
      </section>

      <Values />
      <div className={s.gap} />

      <ClosingPanel
        label="Start a project"
        lines={["Start with", "a conversation."]}
        slot="about"
      />
    </>
  );
}
