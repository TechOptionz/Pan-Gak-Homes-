import Image from "next/image";
import Link from "next/link";
import { ClosingPhoto } from "@/components/Closing";
import { Arrow } from "@/components/icons";
import { Lines } from "@/components/Lines";
import { Pic, Tint, type PicProps } from "@/components/Pic";
import { Plates } from "@/components/Plates";
import { ProcessNav } from "@/components/ProcessNav";
import { QuoteLink } from "@/components/QuoteLink";
import { SwipeRow } from "@/components/SwipeRow";
import { serviceBySlug, type ServiceSlug } from "@/content/services";
import { cx, pad2 } from "@/lib/ui";
import { HeroSlides, type HeroSlide } from "./HeroSlides";
import s from "./home.module.css";

/* Service tiles, in the order they are swiped on the phone. `cls` places each
   on the staggered desktop grid, and `no` is its number there, counted the way
   the grid is read (left to right, row by row). `par` is how far it drifts
   against its neighbours as the page scrolls (see data-par in <Motion>). */
const tiles: { slug: ServiceSlug; cls: string; no: number; par: number; photo: PicProps }[] = [
  {
    slug: "custom-homes",
    cls: s.t1,
    no: 1,
    par: -0.05,
    photo: { src: "exterior-01", ratio: "4/5", pos: "50% 50%" },
  },
  {
    slug: "home-renovations",
    cls: s.t2,
    no: 2,
    par: 0.04,
    photo: { src: "p3", ratio: "3/2", pos: "55% 70%", zoom: 1.35 },
  },
  { slug: "decking", cls: s.t3, no: 4, par: 0.04, photo: { src: "p5", ratio: "3/4", pos: "40% 30%" } },
  { slug: "framing", cls: s.t4, no: 3, par: -0.03, photo: { src: "p4", ratio: "3/4", pos: "50% 25%" } },
  {
    slug: "repairs",
    cls: s.t5,
    no: 6,
    par: 0.05,
    photo: { src: "p7", ratio: "1/1", pos: "58% 56%", zoom: 1.25 },
  },
  {
    slug: "finish-carpentry",
    cls: s.t6,
    no: 5,
    par: -0.04,
    photo: { src: "p6", ratio: "4/5", pos: "50% 30%" },
  },
];

/* Hero photographs, in the order they are shown: the work at close range, not
   the finished building. Each needs a wide file, because the frame is the full
   window. `pos` is the crop focus on desktop, `mPos` on the phone, where the
   frame is upright. None of these is used again further down this page. */
const slides: HeroSlide[] = [
  { src: "framing-02", pos: "50% 38%", mPos: "68% 50%" },
  { src: "bench-02", pos: "50% 40%", mPos: "60% 50%" },
  { src: "bench-01", pos: "50% 70%", mPos: "45% 50%" },
  { src: "framing-01", pos: "50% 60%", mPos: "50% 50%" },
  { src: "p9", pos: "50% 40%", mPos: "20% 50%" },
  { src: "decking-01", pos: "40% 88%", mPos: "40% 80%" },
];

const craft: [string, string][] = [
  ["Set-out", "Measured twice, marked once"],
  ["Timber", "Selected board by board"],
  ["Joinery", "Cut to close, not to fill"],
  ["Fixing", "Sized for the load and the weather"],
  ["Finish", "Sanded, sealed and checked in daylight"],
];

const plates: PicProps[] = [
  {
    src: "/images/framing-stages-1.jpg",
    alt: "Hands snapping a blue chalk line on a concrete slab beside a set of drawings",
    pos: "50% 30%",
  },
  {
    src: "/images/framing-stages-3.jpg",
    alt: "Gloved hand holding a spirit level against a timber stud, the bubble centred",
    pos: "50% 40%",
  },
  {
    src: "/images/decking-anatomy-6.jpg",
    alt: "Stainless steel screws set in a straight line in hardwood decking boards",
    pos: "50% 55%",
  },
  { src: "detail-02", pos: "50% 50%" },
  {
    src: "/images/closing-projects-2.jpg",
    alt: "Oak front door with a brass pull handle, set in vertical timber cladding",
    pos: "50% 50%",
  },
];

const steps: { n: string; title: string; text: string; photo: PicProps }[] = [
  {
    n: "01",
    title: "Consultation",
    text: "We meet on site or over your drawings, listen to what you want to build, and look at what the site or the existing building will allow.",
    photo: {
      src: "/images/process-consultation.jpg",
      alt: "Two pairs of hands over a floor plan on a site workbench, one pointing with a pencil",
      pos: "50% 50%",
    },
  },
  {
    n: "02",
    title: "Design and quote",
    text: "We work from your plans, or with your architect or designer, to settle the scope. You receive a written quote that sets out what is included.",
    photo: {
      src: "/images/process-quote.jpg",
      alt: "House drawings, a scale rule and timber samples on a desk, a hand writing on a quote",
      pos: "50% 50%",
    },
  },
  {
    n: "03",
    title: "Framing",
    text: "Floors, walls and roof are set out and framed. This is the stage that decides how straight everything after it will be.",
    photo: {
      src: "/images/framing-stages-2.jpg",
      alt: "Timber wall frame stood and braced with diagonal props on a concrete slab",
      pos: "50% 45%",
    },
  },
  {
    n: "04",
    title: "Lock-up",
    text: "The building is made weathertight: roof on, external cladding, windows and external doors fitted.",
    photo: { src: "exterior-02", pos: "42% 55%" },
  },
  {
    n: "05",
    title: "Finish carpentry",
    text: "Internal doors, stairs, trims and built-in joinery are fitted, then prepared for final finishes.",
    photo: { src: "detail-01", pos: "50% 38%" },
  },
  {
    n: "06",
    title: "Handover",
    text: "We walk through the finished work with you, resolve anything outstanding, and hand over.",
    photo: { src: "exterior-04", pos: "88% 50%" },
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero: full-height photographs with the heading over them ---------- */}
      <HeroSlides slides={slides}>
        <div className={cx("g12", s.heroBody)}>
          <div className={s.heroL}>
            <div className="lb">Carpentry and construction</div>
            <h1 className={cx("se dl", s.heroTitle)} data-rv>
              <Lines
                d={["Drawn with care.", "Framed with precision.", "Finished by hand."]}
                m={["Drawn with care.", "Framed with", "precision.", "Finished by hand."]}
              />
            </h1>
          </div>
          <div className={s.heroR}>
            <p className={cx("bl", s.lead)} data-fd>
              PAN GAK HOME builds custom homes, renovates existing ones, and carries out decking,
              framing, repairs and finish carpentry for residential and commercial clients.
            </p>
            <div className={s.cta} data-fd>
              <QuoteLink>Request a quote</QuoteLink>
            </div>
          </div>
        </div>
      </HeroSlides>

      {/* ---------- About ---------- */}
      <section className="sec">
        <div className={cx("g12", s.aboutGrid)}>
          <div className={s.aboutText}>
            <div className="hr" />
            <div className="lb">About PAN GAK HOME</div>
            <h2 className="se h3" data-rv>
              <Lines
                d={[
                  "We are carpenters and builders who treat the",
                  "hidden work with the same care as the visible.",
                ]}
                m={[
                  "We are carpenters and builders",
                  "who treat the hidden work with",
                  "the same care as the visible.",
                ]}
              />
            </h2>
            <p className="bl" data-fd>
              A frame that is straight makes every wall, door and line of trim that follows it sit
              true. That is why we give the same attention to the structure you will never see as
              to the finish you will see every day.
            </p>
            <p className="b" data-fd>
              We work with homeowners, builders, architects and commercial clients, on projects
              from a single repair to a complete new home.
            </p>
            <div data-fd>
              <Link className="lk" href="/about">
                <span>About us</span>
                <Arrow />
              </Link>
            </div>
          </div>
          <div className={s.aboutA}>
            {/* Sized by .aboutA: 4:5 on phones, the height of the text column on desktop. */}
            <Pic src="oak-stair" fill pos="50% 55%" reveal />
          </div>
          <div className={s.aboutRule} />
          <div className={s.aboutB}>
            <Pic src="p1" ratio="2/1" mRatio="3/2" pos="50% 50%" mPos="50% 48%" reveal />
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="sec be">
        <div className={cx("g12", s.svHead)}>
          <div className={s.svHeadL}>
            <div className="lb">Services</div>
            <h2 className={cx("se h1", s.svTitle)} data-rv>
              <Lines d={["Six services, one standard."]} m={["Six services,", "one standard."]} />
            </h2>
          </div>
          <div className={s.svAll}>
            <Link className="lk" href="/services">
              <span>All services</span>
              <Arrow />
            </Link>
          </div>
        </div>
        <div className={s.svRow}>
          <SwipeRow label="Services" className={s.svGrid}>
            {tiles.map((t) => {
              const sv = serviceBySlug(t.slug);
              return (
                <Link
                  className={cx("tile", s.svTile, t.cls)}
                  href={sv.href}
                  key={t.slug}
                  data-par={t.par}
                >
                  <div className={s.svBox}>
                    <Pic
                      {...t.photo}
                      mRatio="4/5"
                      reveal
                      sizes="(min-width: 900px) 40vw, 78vw"
                    />
                    <Tint o={0.38} />
                  </div>
                  <div className={s.svCap}>
                    <div className={cx("se h3", s.svName)}>{sv.name}</div>
                    <Arrow className={s.svGo} />
                    <div className={cx("lb", s.svNo)} aria-hidden="true">
                      {pad2(t.no)}
                    </div>
                  </div>
                  <div className={cx("sm", s.svDesc)}>{sv.descriptor}</div>
                </Link>
              );
            })}
          </SwipeRow>
        </div>
      </section>

      {/* ---------- Precision / Craft: the image grows between two words ---------- */}
      <section className={cx("stg t2", s.pc)}>
        <div className="pin">
          <div className={s.pcWin}>
            <Image
              src="/images/bench-03.jpg"
              alt="Hand plane resting among wood shavings"
              fill
              sizes="100vw"
            />
          </div>
          <div className={cx("lb", s.ca, s.ca1)}>Carpentry and construction</div>
          <h2 className={s.pcHead} aria-label="Precision. Craft.">
            <span className={cx("se", s.wd, s.w1)}>Precision</span>
            <span className={cx("se", s.wd, s.w2)}>Craft</span>
          </h2>
          <div className={cx("lb", s.ca, s.ca2)}>Residential and commercial</div>
        </div>
      </section>

      {/* ---------- Craftsmanship ---------- */}
      <section className={cx("sec", s.craft)}>
        <div className="mx">
          <div className="hr" />
        </div>
        <div className={cx("g12", s.craftGrid)}>
          <div className={cx("lb", s.craftLabel)}>Craftsmanship</div>
          <div className={s.craftPlates}>
            <Plates
              items={plates}
              noun="detail"
              sizes="(min-width: 900px) 58vw, 100vw"
            />
          </div>
          <div className={s.craftText}>
            <p className="bl" data-fd>
              Good carpentry is easy to recognise at close range. Joints close. Lines run level.
              Gaps are even from one end of a room to the other. These are the details we check
              before we call a job finished.
            </p>
            <div className={s.craftList}>
              {craft.map(([term, text]) => (
                <div className={cx("b", s.craftRow)} data-fd key={term}>
                  <div>{term}</div>
                  <div>{text}</div>
                </div>
              ))}
              <div className="hr" />
            </div>
            <div className={s.craftLink} data-fd>
              <Link className="lk" href="/services/finish-carpentry">
                <span>Finish carpentry</span>
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Process: horizontal steps driven by vertical scroll ---------- */}
      <section className="stg s-pr t35 dk bg-ch" id="process">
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
          <ol className="trk mpl">
            {steps.map((st, i) => (
              <li className="stp" key={st.n} aria-label={`Step ${st.n}: ${st.title}`}>
                <Pic {...st.photo} reveal sizes="(min-width: 900px) 528px, 96px" />
                <div className="tx">
                  <div className="se stn" aria-hidden="true">
                    {st.n}
                  </div>
                  <div className="lb c-br">{st.n}</div>
                  <h3 className="se sth">{st.title}</h3>
                  <p className="b">{st.text}</p>
                  {i === steps.length - 1 ? (
                    <div className="d-only" style={{ marginTop: 8 }}>
                      <Link className="lk" href="/services/custom-homes">
                        <span>See how a custom home comes together</span>
                        <Arrow />
                      </Link>
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
          <div className="pra m-only" data-fd>
            <Link className="lk" href="/services/custom-homes">
              <span>See how a custom home comes together</span>
              <Arrow />
            </Link>
          </div>
          <ProcessNav steps={steps} />
        </div>
      </section>
      <div id="after-process" />

      {/* ---------- Closing photograph ---------- */}
      <ClosingPhoto
        lead="Planning a build, a renovation or a repair?"
        lines={["Tell us what you have in mind."]}
        mLines={["Tell us what you", "have in mind."]}
        photo={{ src: "p2", pos: "50% 30%", mPos: "62% 58%", mZoom: 1.45 }}
      />
    </>
  );
}
