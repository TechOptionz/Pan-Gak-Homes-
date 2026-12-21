import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ClosingPanel } from "@/components/Closing";
import { Arrow } from "@/components/icons";
import { Lines } from "@/components/Lines";
import { PageHero } from "@/components/PageHero";
import { Pic, type PicProps } from "@/components/Pic";
import { QuoteLink } from "@/components/QuoteLink";
import { SwipeRow } from "@/components/SwipeRow";
import { services } from "@/content/services";
import { cx, pad2 } from "@/lib/ui";
import { Explorer } from "./_parts/Explorer";
import s from "./services.module.css";

export const metadata: Metadata = {
  title: "Services",
  description: "Six carpentry and construction services, from the frame to the finish.",
};

/* "Which service do I need?": a situation, and the service that answers it. */
const guide: { q: string; service: string; a: string; href: string }[] = [
  {
    q: "Building a new house from plans",
    service: "Custom Homes.",
    a: "We take the build from set-out to handover.",
    href: "/services/custom-homes",
  },
  {
    q: "Changing or extending the house you live in",
    service: "Home Renovations.",
    a: "Existing buildings need to be opened up, assessed and matched.",
    href: "/services/home-renovations",
  },
  {
    q: "A builder or architect who needs a frame stood",
    service: "Framing.",
    a: "We price and build from your drawings and engineering.",
    href: "/services/framing",
  },
  {
    q: "Adding or replacing a deck",
    service: "Decking.",
    a: "Structure, boards and fixings are designed together.",
    href: "/services/decking",
  },
  {
    q: "Fitting out a finished shell",
    service: "Finish Carpentry.",
    a: "Doors, stairs, trims and joinery are fitted as one package.",
    href: "/services/finish-carpentry",
  },
  {
    q: "Dealing with a sticking door, a soft board or a damaged frame",
    service: "Repairs.",
    a: "We assess first, then fix the cause as well as the symptom.",
    href: "/services/repairs",
  },
  {
    q: "Planning a commercial space",
    service: "Framing or Finish Carpentry.",
    a: "Partitions, linings and joinery for fit-outs.",
    href: "/services/framing",
  },
];

const sectors: {
  name: string;
  photo: PicProps;
  text: string;
  points?: string[];
  link: ReactNode;
}[] = [
  {
    name: "Residential",
    photo: { src: "p1", pos: "45% 50%" },
    text: "Homes are personal, and the work happens close to daily life. We plan around how you live, protect what is staying, and keep you informed about what is happening and when.",
    points: [
      "New homes",
      "Renovations and extensions",
      "Decks and outdoor structures",
      "Repairs and finish carpentry",
    ],
    link: "Discuss a home project",
  },
  {
    name: "Commercial",
    photo: { src: "framing-01", pos: "50% 50%" },
    text: "Commercial work runs to a programme, alongside other trades. We work from the drawings, coordinate with the site team and build to the specification.",
    link: "Discuss a commercial project",
  },
];

const stages: { name: string; text: string; photo: PicProps }[] = [
  {
    name: "Plan",
    text: "We settle the scope, the drawings and the quote before work begins.",
    photo: { src: "framing-02", pos: "42% 50%" },
  },
  {
    name: "Build",
    text: "We set out, frame and construct, checking as we go.",
    photo: { src: "bench-01", pos: "58% 50%" },
  },
  {
    name: "Finish",
    text: "We fit, trim and hand over work that is complete.",
    photo: { src: "detail-01", pos: "50% 38%" },
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        variant="inset"
        label="Services"
        lines={[
          <>
            From frame <em>to finish.</em>
          </>,
        ]}
        mLines={["From frame", <em key="a">to finish.</em>]}
        slot="hero-services"
        count={`${pad2(services.length)} services`}
        note="One standard, whatever the size of the job."
      />

      {/* ---------- The six services ---------- */}
      <section className={s.listSec}>
        <div className="mx">
          {services.map((sv, i) => (
            <Link className={cx("row", s.svRow)} href={sv.href} data-fd key={sv.slug}>
              <span className={cx("lb c-bd", s.svNum)}>{pad2(i + 1)}</span>
              <span className={cx("se h2", s.svName)}>{sv.name}</span>
              <span className={cx("b", s.svDesc)}>{sv.descriptor}</span>
              <span className={s.rowArrow}>
                <Arrow />
              </span>
            </Link>
          ))}
          <div className="hr" />
        </div>
      </section>

      {/* ---------- Explorer ---------- */}
      <Explorer />

      {/* ---------- Which service do I need? ---------- */}
      <section className="sec be">
        <div className="g12">
          <div className={s.guideHead}>
            <div className="lb">Where to start</div>
            <h2 className={cx("se h1", s.guideTitle)} data-rv>
              <Lines d={["Which service do I need?"]} m={["Which service", "do I need?"]} />
            </h2>
          </div>
        </div>
        <div className={cx("mx", s.guide)}>
          {guide.map((g) => (
            <Link className={cx("row", s.gRow)} href={g.href} data-fd key={g.q}>
              <span className={s.gQ}>{g.q}</span>
              <span className={cx("b", s.gA)}>
                <strong>{g.service}</strong> {g.a}
              </span>
              <span className={s.rowArrow}>
                <Arrow />
              </span>
            </Link>
          ))}
          <div className="hr" />
        </div>
      </section>

      {/* ---------- Residential and commercial ---------- */}
      <section className="sec">
        <div className={cx("g12", s.sectors)}>
          {sectors.map((sc) => (
            <div className={s.sector} key={sc.name}>
              <Pic {...sc.photo} ratio="3/2" reveal />
              <h2 className={cx("se h2", s.sectorName)}>{sc.name}</h2>
              <p className="b" data-fd>
                {sc.text}
              </p>
              {sc.points ? (
                <ul className="pts v b">
                  {sc.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              ) : null}
              <div data-fd>
                <QuoteLink variant="lk">{sc.link}</QuoteLink>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Plan. Build. Finish. ---------- */}
      <section className="sec flush">
        <div className={cx("mx", s.triHead)}>
          <h2 className="se h2" data-rv>
            <Lines d={["Plan. Build. Finish."]} />
          </h2>
          <div className={s.triLink} data-fd>
            <Link className="lk" href="/services/custom-homes">
              <span>The full process</span>
              <Arrow />
            </Link>
          </div>
        </div>
        <div className="mx">
          <div className="hr" />
        </div>
        <div className={s.triRow}>
          <SwipeRow label="Plan. Build. Finish." className="tri">
            {stages.map((st) => (
              <div className={s.stage} key={st.name}>
                <Pic {...st.photo} ratio="3/4" reveal sizes="(min-width: 900px) 33vw, 78vw" />
                <div className={cx("lb", s.stageName)}>{st.name}</div>
                <p className={cx("b", s.stageText)}>{st.text}</p>
              </div>
            ))}
          </SwipeRow>
        </div>
      </section>

      <ClosingPanel
        label="Start a project"
        lines={["Not sure where your", "project fits? Ask us."]}
        slot="services"
      />
    </>
  );
}
