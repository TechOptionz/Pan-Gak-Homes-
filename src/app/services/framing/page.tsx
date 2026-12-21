import type { Metadata } from "next";
import { ClosingPanel } from "@/components/Closing";
import { FaqSection } from "@/components/FaqSection";
import { Lines } from "@/components/Lines";
import { OtherServices } from "@/components/OtherServices";
import { PageHero } from "@/components/PageHero";
import { Pic } from "@/components/Pic";
import { QuoteLink } from "@/components/QuoteLink";
import { Slot } from "@/components/Slot";
import { cx } from "@/lib/ui";
import s from "./framing.module.css";

export const metadata: Metadata = {
  title: "Framing",
  description: "Wall, floor and roof framing for homes, extensions and commercial fit-outs.",
};

const SERVICE = "Framing";

const scope: [string, string][] = [
  ["Wall frames", "Plates, studs, noggings, lintels, bracing"],
  ["Floor systems", "Bearers, joists, sheet flooring"],
  ["Roof framing", "Rafters, ridges, ceiling joists; truss installation"],
  ["Structural beams and posts", "Supply and installation to the engineer’s design"],
  ["Commercial partitions", "Internal framing for fit-outs"],
];

const workFrom = ["Architectural drawings", "Engineering", "Your programme"];

/* The three stages of a frame. Each has its own photograph:
   slots framing-stages-1 to framing-stages-3. */
const stages: [string, string][] = [
  ["Set out", "Lines and levels are marked from the drawings and confirmed on site."],
  ["Stand", "Frames are built, stood, braced and fixed."],
  ["Check", "Straight, plumb and square, checked before handing on to the next trade."],
];

const questions = [
  "Do you work from engineering drawings?",
  "Do you supply timber, or labour only?",
  "Do you install trusses and prefabricated frames?",
  "Do you frame for commercial fit-outs?",
  "What do you need from us to price a frame?",
  "How far ahead should we book?",
].map((q) => ({ q }));

export default function FramingPage() {
  return (
    <>
      <PageHero
        label="Framing"
        lines={["Straight, plumb", "and square."]}
        lead="The frame is the part of a building nobody sees and everything depends on. We set out and build timber frames for new homes, extensions and commercial interiors, to the drawings and to the line."
        image={{ src: "p4", pos: "50% 10%" }}
        service={SERVICE}
      />

      {/* ---------- Scope ---------- */}
      <section className="sec">
        <div className={cx("g12", s.scopeHead)}>
          <div className="lb">
            Scope · <span className="d-only">Element</span>
            <span className="m-only">What is included</span>
          </div>
          <div className="lb d-only">What is included</div>
        </div>
        <dl className={cx("mx", s.scope)}>
          {scope.map(([name, text]) => (
            <div className={cx("srow b", s.scopeRow)} data-fd key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <div className="mx">
          <div className="hr" />
        </div>
      </section>

      {/* ---------- Photographs ---------- */}
      <section className={s.photos}>
        <div className="g12">
          <h2 className={cx("se h1", s.photosTitle)} data-rv>
            <Lines d={["A frame sets every line", "that follows."]} />
          </h2>
        </div>
        <div className={s.wide}>
          <Pic src="p4" ratio="21/9" mRatio="3/2" pos="50% 30%" reveal sizes="100vw" />
        </div>
        <div className={cx("g12", s.pair)}>
          <div className={cx("d-only", s.pairA)}>
            <Pic src="p4" ratio="3/2" pos="62% 20%" zoom={2.4} reveal sizes="50vw" />
          </div>
          <div className={s.pairB}>
            <Pic
              src="p7"
              ratio="3/2"
              pos="58% 54%"
              zoom={1.2}
              reveal
              sizes="(min-width: 900px) 50vw, 70vw"
            />
          </div>
        </div>
      </section>

      {/* ---------- Trade ---------- */}
      <section className="sec be">
        <div className="mx">
          <div className="hr" />
        </div>
        <div className={cx("g12", s.trade)}>
          <div className={cx("lb", s.tradeLabel)}>Trade</div>
          <div className={s.tradeText}>
            <h2 className="se h3" data-rv>
              <Lines d={["Send the drawings.", "We will price the frame."]} />
            </h2>
            <p className="bl" data-fd>
              We work from architectural and engineering drawings, fit into your programme and
              coordinate with the trades that follow.
            </p>
            <div data-fd>
              <ul className={s.from}>
                {workFrom.map((item) => (
                  <li className="b" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="hr" />
              <div className={s.tradeCta}>
                <QuoteLink service={SERVICE}>Send drawings for pricing</QuoteLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Set out. Stand. Check.: a staggered run, one frame per stage ---------- */}
      <section className="sec">
        <div className="mx">
          <h2 className="se h2" data-rv>
            <Lines d={["Set out. Stand. Check."]} />
          </h2>
          <div className={cx("hr", s.stagesRule)} />
          <ol className={s.stages}>
            {stages.map(([name, text], i) => (
              <li className={s.stage} key={name}>
                <Slot
                  name={`framing-stages-${i + 1}`}
                  ratio="4/5"
                  mRatio="3/2"
                  reveal
                  sizes="(min-width: 900px) 32vw, 100vw"
                />
                <div className={s.stageText} data-fd>
                  <div className="lb c-bd">{`0${i + 1}`}</div>
                  <h3 className="se h3">{name}</h3>
                  <p className="b">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection items={questions} service={SERVICE} flush />
      <OtherServices current="framing" />

      <ClosingPanel
        label="Price a frame"
        lines={["Send the drawings.", "We will price the frame."]}
        mLines={["Send the", "drawings. We will", "price the frame."]}
        slot="framing"
        service={SERVICE}
      />
    </>
  );
}
