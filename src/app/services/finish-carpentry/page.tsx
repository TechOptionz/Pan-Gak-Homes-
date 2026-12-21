import type { Metadata } from "next";
import { ClosingPanel } from "@/components/Closing";
import type { FaqItem } from "@/components/Faq";
import { FaqSection } from "@/components/FaqSection";
import { Lines } from "@/components/Lines";
import { OtherServices } from "@/components/OtherServices";
import { PageHero } from "@/components/PageHero";
import { Pic, Tint, type PicProps } from "@/components/Pic";
import { Plates } from "@/components/Plates";
import { serviceHero } from "@/content/services";
import { cx } from "@/lib/ui";
import s from "./finish-carpentry.module.css";

export const metadata: Metadata = {
  title: "Finish Carpentry",
  description: "Doors, stairs, trims and built-in joinery, fitted with precision.",
};

const SERVICE = "Finish Carpentry";

const details: [string, string][] = [
  ["Mitre", "Two pieces cut at matching angles to meet at a corner."],
  ["Scribe", "One piece shaped to fit exactly against the profile of another."],
  ["Reveal", "The small, even step where one surface sits back from another."],
  ["Shadow line", "A deliberate narrow gap that draws a crisp dark line between surfaces."],
  ["Housing", "A recess cut into one piece to receive the end of another."],
];

const plates: PicProps[] = [
  { src: "p9", pos: "30% 45%" },
  { src: "bench-01", pos: "55% 50%", zoom: 1.2 },
  { src: "bench-03", pos: "60% 50%" },
  { src: "decking-01", pos: "40% 88%" },
];

/* "What we make": four tiles on a staggered grid. `cls` places each one. */
const makes: { name: string; note: string; cls: string; photo: PicProps }[] = [
  {
    name: "Doors, frames and architraves",
    note: "Hung, fitted and trimmed",
    cls: s.m1,
    photo: { src: "oak-door", ratio: "4/5", pos: "50% 45%" },
  },
  {
    name: "Stairs and balustrades",
    note: "Built and fitted on site",
    cls: s.m2,
    photo: { src: "p6", ratio: "3/2", pos: "50% 78%" },
  },
  {
    name: "Built-in joinery",
    note: "Shelving, robes, window seats and wall units",
    cls: s.m3,
    photo: { src: "detail-01", ratio: "1/1", pos: "50% 42%" },
  },
  {
    name: "Wall and ceiling linings",
    note: "Timber panelling, battens and lining boards",
    cls: s.m4,
    photo: { src: "p3", ratio: "3/4", pos: "30% 0%", zoom: 1.2 },
  },
];

/* Answers are not written yet. Add `a: "…"` to a question to show one. */
const faq: FaqItem[] = [
  { q: "Do you make joinery yourselves or install it?" },
  { q: "Can you work from an interior designer’s drawings?" },
  { q: "Which timbers do you work with?" },
  { q: "Do you apply the finish (paint, oil, lacquer)?" },
  { q: "Can you match existing mouldings in an older house?" },
  { q: "Do you take on finish carpentry for another builder’s project?" },
];

export default function FinishCarpentryPage() {
  return (
    <>
      <PageHero
        variant="cover"
        {...serviceHero(SERVICE)}
        lines={["The last ten per cent", <em key="a">that everyone sees.</em>]}
        mLines={["The last ten", "per cent that", <em key="a">everyone sees.</em>]}
        image={{ src: "bench-02", pos: "50% 40%" }}
      />

      {/* ---------- The service ---------- */}
      <section className="sec">
        <div className={s.statement}>
          <div className="lb">The service</div>
          <h2 className="se h1" data-rv>
            <Lines
              d={[
                "Doors that close with one finger.",
                "Mitres that stay closed. Lines that",
                "run true from one room to the next.",
              ]}
              m={[
                "Doors that close with",
                "one finger. Mitres",
                "that stay closed. Lines",
                "that run true from",
                "one room to the next.",
              ]}
            />
          </h2>
        </div>
      </section>

      {/* ---------- Details: five terms beside the plates ---------- */}
      <section className="sec flush">
        <div className="mx">
          <div className="hr" />
        </div>
        <div className={cx("g12", s.details)}>
          <div className={s.plates}>
            <Plates items={plates} noun="plate" sizes="(min-width: 900px) 66vw, 100vw" />
          </div>
          <div className={s.terms}>
            <div className="lb">Details</div>
            <div className={s.termList}>
              {details.map(([term, text]) => (
                <div className={s.term} data-fd key={term}>
                  <div className="b">{term}</div>
                  <div className="sm">{text}</div>
                </div>
              ))}
              <div className="hr" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- What we make ---------- */}
      <section className="sec be">
        <div className="mx">
          <div className="lb">Scope</div>
          <h2 className={cx("se h2", s.makeTitle)} data-rv>
            <Lines d={["What we make"]} />
          </h2>
        </div>
        <div className={s.makes}>
          {makes.map((m) => (
            <div className={cx("tile", s.make, m.cls)} key={m.name}>
              <Pic {...m.photo} reveal sizes="(min-width: 900px) 58vw, 100vw" />
              <div className={cx("se h3", s.makeName)}>{m.name}</div>
              <div className={cx("sm", s.makeNote)}>{m.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Materials ---------- */}
      <section className={cx("dk wn", s.band)}>
        <Pic src="exterior-02" pos="45% 52%" zoom={1.3} fill reveal sizes="100vw" />
        <Tint o={0.72} />
        <div className={s.bandText}>
          <div className="lb c-cp">Materials</div>
          <p className="se qt c-cp" data-rv>
            <Lines d={["Chosen board by board.", "Finished coat by coat."]} />
          </p>
        </div>
      </section>

      <FaqSection items={faq} service={SERVICE} />
      <OtherServices current="finish-carpentry" />
      <ClosingPanel
        tone="walnut"
        label="Start the detail"
        lines={["Bring the drawings,", "or just the room."]}
        slot="finish-carpentry"
        service={SERVICE}
      />
    </>
  );
}
