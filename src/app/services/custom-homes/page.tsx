import type { Metadata } from "next";
import { ClosingPhoto } from "@/components/Closing";
import type { FaqItem } from "@/components/Faq";
import { FaqSection } from "@/components/FaqSection";
import { Lines } from "@/components/Lines";
import { OtherServices } from "@/components/OtherServices";
import { PageHero } from "@/components/PageHero";
import { Pic, type PicProps } from "@/components/Pic";
import { QuoteLink } from "@/components/QuoteLink";
import { SwipeRow } from "@/components/SwipeRow";
import { cx } from "@/lib/ui";
import s from "./custom-homes.module.css";

export const metadata: Metadata = {
  title: "Custom Homes",
  description: "New homes built from your plans, from set-out to handover.",
};

const SERVICE = "Custom Homes";

const steps: { n: string; title: string; text: string; photo: PicProps }[] = [
  {
    n: "01",
    title: "Consultation",
    text: "We begin by listening. We meet on site or over your drawings, talk through what you want from the house, and look at the site: its slope, its access, its neighbours. You leave knowing what the next step is.",
    photo: { src: "exterior-02", pos: "42% 55%" },
  },
  {
    n: "02",
    title: "Design and quote",
    text: "Working from your plans, or with your architect or designer, we settle the scope and the specification. You receive a written quote that sets out what is included, so you can compare like with like.",
    photo: { src: "p8", pos: "50% 45%" },
  },
  {
    n: "03",
    title: "Framing",
    text: "The house is set out on the ground and the frame goes up: floors, walls, roof. We check for straight, plumb and square as each part is fixed, because every later trade works from these lines.",
    photo: { src: "framing-01", pos: "45% 50%" },
  },
  {
    n: "04",
    title: "Lock-up",
    text: "The roof goes on, the walls are clad, and windows and external doors are fitted. The building is now weathertight and secure, and work can move inside.",
    photo: { src: "exterior-03", pos: "50% 40%" },
  },
  {
    n: "05",
    title: "Finish carpentry",
    text: "Internal doors are hung, stairs built, skirtings and architraves fitted, and built-in joinery installed. This is the stage where the care taken in the frame shows.",
    photo: { src: "detail-01", pos: "50% 38%" },
  },
  {
    n: "06",
    title: "Handover",
    text: "We walk through the finished house with you, room by room. Anything outstanding is listed and resolved. Then the house is yours.",
    photo: { src: "p9", pos: "25% 45%", zoom: 1.2 },
  },
];

const scope: { name: string; text: string; points: string[] }[] = [
  {
    name: "Pre-construction",
    text: "We review the drawings, confirm the scope and plan the sequence of work.",
    points: ["Review of plans", "Written quote", "Programme"],
  },
  {
    name: "Structure",
    text: "Set-out, subfloor and the full timber frame.",
    points: ["Floor systems", "Wall frames", "Roof framing"],
  },
  {
    name: "Envelope and lock-up",
    text: "The building is made weathertight.",
    points: ["Roof", "Cladding", "Windows and external doors"],
  },
  {
    name: "Interiors and finish carpentry",
    text: "Internal linings, doors, stairs, trims and joinery.",
    points: ["Doors and hardware", "Stairs", "Skirtings and architraves", "Built-in joinery"],
  },
  {
    name: "Handover",
    text: "Final checks and walk-through.",
    points: ["Inspection with you", "Outstanding items resolved", "Care guidance"],
  },
];

const bring = ["Plans and elevations", "Engineering, if you have it", "Your preferred timing"];

/* Rows stay closed and carry no answers yet. Add `a` to an item to show one. */
const faq: FaqItem[] = [
  { q: "Do I need finished plans before I contact you?" },
  { q: "Do you work with my architect or designer?" },
  { q: "Do you provide design or drafting?" },
  { q: "How long does a custom home take?" },
  { q: "How is a quote put together?" },
  { q: "Who will be on site?" },
  { q: "What warranty or guarantee applies?" },
];

export default function CustomHomesPage() {
  return (
    <>
      <PageHero
        label="Custom Homes"
        lines={["A home built once,", "built properly."]}
        lead={
          <p>
            We build new homes from your plans, carrying the work from the first set-out line
            through framing and lock-up to the last piece of finish carpentry.
          </p>
        }
        image={{ src: "p2", pos: "50% 34%" }}
        service={SERVICE}
      />

      {/* ---------- The service ---------- */}
      <section className="sec">
        <div className="mx">
          <div className="hr" />
        </div>
        <div className={cx("g12", s.intro)}>
          <div className={cx("lb", s.introLabel)}>The service</div>
          <div className={s.introText}>
            <h2 className="se h3" data-rv>
              <Lines d={["A custom home is hundreds of", "decisions made in the right order."]} />
            </h2>
            <p className="bl" data-fd>
              We work from approved drawings, alongside your architect or designer, and take
              responsibility for the build from the ground up. Carpentry is our own trade, so the
              frame and the finish are done by the same hands.
            </p>
            <p className="b" data-fd>
              You deal with one team throughout, and you know what stage the work has reached and
              what comes next.
            </p>
            <div data-fd>
              <QuoteLink service={SERVICE}>Request a quote</QuoteLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Process: horizontal steps driven by vertical scroll (desktop),
           a swipe row on the phone ---------- */}
      <section className={cx("stg s-pr t35 dk bg-ch", s.process)} id="process">
        <div className="pin">
          <div className="prh">
            <div className="prt">
              <div className="lb c-cp">Our process</div>
              {/* The scroll script writes "01 / 06" here while the section is pinned. */}
              <div className="lb" data-step-count suppressHydrationWarning>
                Six steps
              </div>
            </div>
            <a className="lk skip" href="#after-process">
              <span>Skip process</span>
            </a>
          </div>
          <div className="prl">
            <i />
          </div>
          <SwipeRow label="Our process, six steps" className="trk" total={steps.length} list>
            {steps.map((st) => (
              <li className="stp" key={st.n} aria-label={`Step ${st.n}: ${st.title}`}>
                <Pic {...st.photo} sizes="(min-width: 900px) 448px, 78vw" />
                <div className="tx">
                  <div className="lb c-br">{st.n}</div>
                  <h3 className="se sth">{st.title}</h3>
                  <p className="b">{st.text}</p>
                </div>
              </li>
            ))}
            <li className="stp end" aria-label="Complete">
              <Pic
                src="exterior-04"
                pos="60% 45%"
                mPos="88% 50%"
                sizes="(min-width: 900px) 840px, 78vw"
              />
              <div className="tx">
                <div className="lb c-br">Complete</div>
                <h3 className="se h1">
                  Built to be
                  <br />
                  lived in.
                </h3>
              </div>
            </li>
          </SwipeRow>
        </div>
      </section>
      <div id="after-process" />

      {/* ---------- Scope ---------- */}
      <section className="sec">
        <div className={cx("g12", s.scope)}>
          <div className={s.scopeHead}>
            <div className="lb">Scope</div>
            <h2 className={cx("se h2", s.scopeTitle)} data-rv>
              <Lines d={["What is", "included"]} m={["What is included"]} />
            </h2>
          </div>
          <div className={s.scopeRows}>
            {scope.map((row) => (
              <div className={cx("srow", s.scopeRow)} data-fd key={row.name}>
                <div className="snm">{row.name}</div>
                <div>
                  <p className="b">{row.text}</p>
                  <ul className="pts b">
                    {row.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            <div className="hr" />
          </div>
        </div>
      </section>

      {/* ---------- Drawings ---------- */}
      <section className="sec be">
        <div className={cx("g12", s.drawings)}>
          <div className={s.drawPhoto}>
            <Pic src="framing-02" ratio="3/2" pos="40% 50%" reveal />
          </div>
          <div className={s.drawText}>
            <div className="lb">Drawings</div>
            <h2 className="se h3" data-rv>
              <Lines d={["Have drawings? Send them.", "Still planning? Talk to us early."]} />
            </h2>
            <p className="b" data-fd>
              We price and build from approved plans, and we are glad to talk with your architect
              or designer before the drawings are final, when a builder’s view on structure and
              sequence is most useful.
            </p>
            <div data-fd>
              {bring.map((item) => (
                <div className={cx("b", s.bring)} key={item}>
                  {item}
                </div>
              ))}
              <div className="hr" />
            </div>
            <div data-fd>
              <QuoteLink variant="lk" service={SERVICE}>
                Send us your plans
              </QuoteLink>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={faq} service={SERVICE} />
      <OtherServices current="custom-homes" />

      <ClosingPhoto
        lead="Have plans, or still planning?"
        lines={["Building a new home? Start here."]}
        mLines={["Building a new", "home? Start here."]}
        photo={{ src: "p1", pos: "45% 50%" }}
        service={SERVICE}
      />
    </>
  );
}
