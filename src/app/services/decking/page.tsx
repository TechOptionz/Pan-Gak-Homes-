import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ClosingPanel } from "@/components/Closing";
import { FaqSection } from "@/components/FaqSection";
import { Lines } from "@/components/Lines";
import { OtherServices } from "@/components/OtherServices";
import { PageHero } from "@/components/PageHero";
import { Pic, Tint, type PicProps } from "@/components/Pic";
import { QuoteLink } from "@/components/QuoteLink";
import { Slot } from "@/components/Slot";
import { SwipeRow } from "@/components/SwipeRow";
import { cx } from "@/lib/ui";
import { Anatomy } from "./Anatomy";
import { deckParts } from "./parts";
import s from "./decking.module.css";

export const metadata: Metadata = {
  title: "Decking",
  description: "Timber and composite decks built on sound structure.",
};

const SERVICE = "Decking";

const materials: { name: string; photo: PicProps; facts: [string, string][] }[] = [
  {
    name: "Hardwood",
    photo: { src: "p5", pos: "30% 22%", zoom: 1.5, mPos: "74% 80%", mZoom: 2.4 },
    facts: [
      ["Appearance", "Dense, rich grain; silvers if left unsealed"],
      ["Upkeep", "Oiling to keep its colour"],
      ["Suited to", "Decks where the timber itself is the feature"],
    ],
  },
  {
    name: "Treated softwood",
    photo: { src: "p4", pos: "42% 33%", zoom: 2.6 },
    facts: [
      ["Appearance", "Lighter, even tone; takes stain or paint"],
      ["Upkeep", "Regular sealing or staining"],
      ["Suited to", "Larger areas and practical budgets"],
    ],
  },
  {
    name: "Composite",
    photo: { src: "p5", pos: "60% 88%", zoom: 1.9 },
    facts: [
      ["Appearance", "Uniform colour and texture"],
      ["Upkeep", "Washing only"],
      ["Suited to", "Low-maintenance decks"],
    ],
  },
];

const scope: [string, ReactNode][] = [
  [
    "Design and set-out",
    "Levels, falls, stairs and board direction worked out before any timber is ordered.",
  ],
  ["Substructure", "Footings, posts, bearers and joists."],
  ["Boards and fixing", "Boards laid, gapped and fixed; edges and ends finished."],
  ["Steps, balustrades and screens", "Built to match the deck."],
  [
    "Care and repairs",
    <>
      Board replacement, re-fixing and refinishing of existing decks.{" "}
      <Link href="/services/repairs">See Repairs.</Link>
    </>,
  ],
];

const questions = [
  "Which decking material should I choose?",
  "Does a deck need approval?",
  "How long will a deck last?",
  "How often does a timber deck need oiling?",
  "Can you replace the boards on an existing frame?",
  "Do you build pergolas, steps and balustrades?",
].map((q) => ({ q }));

export default function DeckingPage() {
  return (
    <>
      <PageHero
        label="Decking"
        lines={["Timber, outdoors,", "done properly."]}
        image={{ src: "p5", pos: "50% 40%" }}
        service={SERVICE}
      />

      {/* ---------- The service ---------- */}
      <section className="sec be">
        <div className="mx">
          <div className="hr" />
        </div>
        <div className={cx("g12", s.intro)}>
          <div className={cx("lb", s.introLabel)}>The service</div>
          <div className={s.introText}>
            <h2 className="se h3" data-rv>
              <Lines d={["A deck is a small structure", "that lives outside all year."]} />
            </h2>
            <p className="bl" data-fd>
              Sun, rain and foot traffic test it every day. We build decks on a substructure sized
              for the span and the ground, with fixings chosen for the conditions, so the surface
              you see stays flat and tight.
            </p>
            <p className="b" data-fd>
              We also build what belongs with a deck: steps, balustrades, screens and pergolas.
            </p>
            <div data-fd>
              <QuoteLink service={SERVICE}>Request a quote</QuoteLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Materials ---------- */}
      <section className="sec be flush">
        <div className="g12">
          <div className={s.matHead}>
            <div className="lb">Materials</div>
            <h2 className="se h2" data-rv>
              <Lines d={["Choose the board."]} />
            </h2>
          </div>
        </div>
        <div className={s.matWrap}>
          <SwipeRow label="Decking materials" className={s.matGrid}>
            {materials.map((m) => (
              <div className={cx("tile", s.mat)} key={m.name}>
                <div className={cx("dk", s.matBox)}>
                  <Pic
                    {...m.photo}
                    ratio="4/5"
                    reveal
                    sizes="(min-width: 900px) 28vw, 78vw"
                  />
                  <Tint o={0.35} />
                  <h3 className={cx("se h3", s.matName)}>{m.name}</h3>
                </div>
                <dl className={s.facts}>
                  {m.facts.map(([term, text]) => (
                    <div className={s.fact} key={term}>
                      <dt className="lb">{term}</dt>
                      <dd className="sm">{text}</dd>
                    </div>
                  ))}
                </dl>
                <div className="hr" />
                <div className={s.matAsk}>
                  <QuoteLink variant="lk" service={SERVICE}>
                    Ask about this material
                  </QuoteLink>
                </div>
              </div>
            ))}
          </SwipeRow>
        </div>
      </section>

      {/* ---------- How it is built ---------- */}
      <section className="sec">
        <div className="g12">
          <div className={s.anaHead}>
            <div className="lb">How it is built</div>
            <h2 className="se h2" data-rv>
              <Lines
                d={["What you see is a sixth", "of the work."]}
                m={["What you see is a", "sixth of the work."]}
              />
            </h2>
          </div>
        </div>
        {/* One photograph per part: slots decking-anatomy-1 to decking-anatomy-6. */}
        <Anatomy
          frames={deckParts.map((part, i) => (
            <Slot
              key={part.name}
              name={`decking-anatomy-${i + 1}`}
              fill
              sizes="(min-width: 900px) 58vw, 100vw"
            />
          ))}
        />
      </section>

      {/* ---------- Scope ---------- */}
      <section className="sec be">
        <div className={cx("g12", s.scope)}>
          <div className={s.scopeHead}>
            <div className="lb">Scope</div>
            <h2 className="se h2" data-rv>
              <Lines d={["What we", "take on"]} m={["What we take on"]} />
            </h2>
          </div>
          <div className={s.scopeRows}>
            {scope.map(([name, text]) => (
              <div className={cx("srow", s.scopeRow)} data-fd key={name}>
                <h3 className="snm">{name}</h3>
                <p className="b">{text}</p>
              </div>
            ))}
            <div className="hr" />
          </div>
        </div>
      </section>

      <FaqSection items={questions} service={SERVICE} />
      <OtherServices current="decking" />

      <ClosingPanel
        label="Start a deck"
        lines={["Measure the space.", "We will draw the deck."]}
        mLines={["Measure the", "space. We will", "draw the deck."]}
        slot="decking"
        service={SERVICE}
      />
    </>
  );
}
