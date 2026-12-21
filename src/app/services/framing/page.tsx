import type { Metadata } from "next";
import { ClosingPanel } from "@/components/Closing";
import { FaqSection } from "@/components/FaqSection";
import { Lines } from "@/components/Lines";
import { OtherServices } from "@/components/OtherServices";
import { PageHero } from "@/components/PageHero";
import { Pic } from "@/components/Pic";
import { QuoteLink } from "@/components/QuoteLink";
import { ScopeList, type ScopeRow } from "@/components/ScopeList";
import { Statement } from "@/components/Statement";
import { Slot } from "@/components/Slot";
import { serviceHero } from "@/content/services";
import { cx } from "@/lib/ui";
import s from "./framing.module.css";

export const metadata: Metadata = {
  title: "Framing",
  description: "Wall, floor and roof framing for homes, extensions and commercial fit-outs.",
};

const SERVICE = "Framing";

const scope: ScopeRow[] = [
  { name: "Wall frames", text: "Plates, studs, noggings, lintels, bracing" },
  { name: "Floor systems", text: "Bearers, joists, sheet flooring" },
  { name: "Roof framing", text: "Rafters, ridges, ceiling joists; truss installation" },
  { name: "Structural beams and posts", text: "Supply and installation to the engineer’s design" },
  { name: "Commercial partitions", text: "Internal framing for fit-outs" },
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
        variant="split"
        flip
        {...serviceHero(SERVICE)}
        lines={["Straight, plumb", <em key="a">and square.</em>]}
        lead="The frame is the part of a building nobody sees and everything depends on. We set out and build timber frames for new homes, extensions and commercial interiors, to the drawings and to the line."
        image={{ src: "p4", pos: "50% 10%" }}
      />

      {/* ---------- Scope ---------- */}
      <section className="sec">
        <ScopeList
          label="Scope"
          title={["What is", "included"]}
          mTitle={["What is included"]}
          lead="Every part of the frame, built to the drawings."
          rows={scope}
        />
      </section>

      {/* ---------- Photographs ---------- */}
      <section className={s.photos}>
        <div className="g12">
          <h2 className={cx("se h1", s.photosTitle)} data-rv>
            <Lines d={["A frame sets every line", "that follows."]} />
          </h2>
        </div>
        <div className={s.wide}>
          <Pic src="framing-01" ratio="21/9" mRatio="3/2" pos="50% 55%" reveal sizes="100vw" />
        </div>
        <div className={cx("g12", s.pair)}>
          <div className={cx("d-only", s.pairA)}>
            <Pic src="framing-02" ratio="3/2" pos="40% 50%" reveal sizes="50vw" />
          </div>
          <div className={s.pairB}>
            <Pic
              src="bench-01"
              ratio="3/2"
              pos="50% 50%"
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
        <Statement label="Trade" title={["Send the drawings.", "We will price the frame."]}>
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
        </Statement>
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
        mLines={["Send the drawings.", "We will price", "the frame."]}
        slot="framing"
        service={SERVICE}
      />
    </>
  );
}
