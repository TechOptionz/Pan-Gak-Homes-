import Image from "next/image";
import Link from "next/link";
import { ClosingPhoto } from "@/components/Closing";
import { Arrow } from "@/components/icons";
import { Lines } from "@/components/Lines";
import { Pic, Tint, type PicProps } from "@/components/Pic";
import { Plates } from "@/components/Plates";
import { QuoteLink } from "@/components/QuoteLink";
import { SwipeRow } from "@/components/SwipeRow";
import { TopRow } from "@/components/TopRow";
import { serviceBySlug, type ServiceSlug } from "@/content/services";
import { cx } from "@/lib/ui";
import s from "./home.module.css";

/* Service tiles, in the order they are swiped on the phone. `cls` places each
   on the staggered desktop grid. */
const tiles: { slug: ServiceSlug; cls: string; photo: PicProps }[] = [
  { slug: "custom-homes", cls: s.t1, photo: { src: "p2", ratio: "4/5", pos: "50% 36%" } },
  {
    slug: "home-renovations",
    cls: s.t2,
    photo: { src: "p3", ratio: "3/2", pos: "55% 70%", zoom: 1.35 },
  },
  { slug: "decking", cls: s.t3, photo: { src: "p5", ratio: "3/4", pos: "40% 30%" } },
  { slug: "framing", cls: s.t4, photo: { src: "p4", ratio: "3/4", pos: "50% 25%" } },
  { slug: "repairs", cls: s.t5, photo: { src: "p7", ratio: "1/1", pos: "58% 56%", zoom: 1.25 } },
  { slug: "finish-carpentry", cls: s.t6, photo: { src: "p6", ratio: "4/5", pos: "50% 30%" } },
];

const craft: [string, string][] = [
  ["Set-out", "Measured twice, marked once"],
  ["Timber", "Selected board by board"],
  ["Joinery", "Cut to close, not to fill"],
  ["Fixing", "Sized for the load and the weather"],
  ["Finish", "Sanded, sealed and checked in daylight"],
];

const plates: PicProps[] = [
  { src: "p8", pos: "50% 45%", zoom: 1.5 },
  { src: "p9", pos: "24% 40%", zoom: 1.6 },
  { src: "p6", pos: "45% 82%" },
  { src: "p5", pos: "50% 20%" },
  { src: "p7", pos: "58% 54%", zoom: 1.7 },
];

const steps: { n: string; title: string; text: string; photo: PicProps }[] = [
  {
    n: "01",
    title: "Consultation",
    text: "We meet on site or over your drawings, listen to what you want to build, and look at what the site or the existing building will allow.",
    photo: { src: "p1", pos: "42% 40%", zoom: 1.5 },
  },
  {
    n: "02",
    title: "Design and quote",
    text: "We work from your plans, or with your architect or designer, to settle the scope. You receive a written quote that sets out what is included.",
    photo: { src: "p7", pos: "68% 84%", zoom: 1.5 },
  },
  {
    n: "03",
    title: "Framing",
    text: "Floors, walls and roof are set out and framed. This is the stage that decides how straight everything after it will be.",
    photo: { src: "p4", pos: "50% 28%" },
  },
  {
    n: "04",
    title: "Lock-up",
    text: "The building is made weathertight: roof on, external cladding, windows and external doors fitted.",
    photo: { src: "p2", pos: "50% 30%", zoom: 1.7 },
  },
  {
    n: "05",
    title: "Finish carpentry",
    text: "Internal doors, stairs, trims and built-in joinery are fitted, then prepared for final finishes.",
    photo: { src: "p6", pos: "50% 72%" },
  },
  {
    n: "06",
    title: "Handover",
    text: "We walk through the finished work with you, resolve anything outstanding, and hand over.",
    photo: { src: "p3", pos: "50% 55%" },
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero: drawn, framed, finished ---------- */}
      <section className={s.hero}>
        <TopRow tone="light" />
        <div className={cx("g12", s.heroGrid)}>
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

        <div className={cx("stg t2", s.stage)}>
          <div className="pin">
            {/* next/image fill needs a positioned box of its own: the pin is sticky. */}
            <div className={s.frame}>
              <Image className={s.dr} src="/images/draw.webp" alt="" fill sizes="100vw" loading="eager" />
              <Image
                className={s.ph}
                src="/images/p1.jpg"
                alt="Timber-clad gable house among trees"
                fill
                sizes="100vw"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className={s.edge} />
            <div className={cx("lb", s.sl, s.sl1)}>01 &nbsp; Drawn</div>
            <div className={cx("lb", s.sl, s.sl2)}>02 &nbsp; Finished</div>
          </div>
        </div>
      </section>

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
            <Pic src="p9" ratio="4/5" pos="20% 50%" reveal />
          </div>
          <div className={s.aboutRule} />
          <div className={s.aboutB}>
            <Pic src="p8" ratio="3/2" pos="50% 45%" reveal sizes="(min-width: 900px) 25vw, 70vw" />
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
                <Link className={cx("tile", s.svTile, t.cls)} href={sv.href} key={t.slug}>
                  <div className={s.svBox}>
                    <Pic
                      {...t.photo}
                      mRatio="4/5"
                      reveal
                      sizes="(min-width: 900px) 40vw, 78vw"
                    />
                    <Tint o={0.38} />
                  </div>
                  <div className={cx("se h3", s.svName)}>{sv.name}</div>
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
              src="/images/p3.jpg"
              alt="Kitchen with timber beams and a timber island top"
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
              mOrder={[2, 3, 4, 0, 1]}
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
          <div className="prl">
            <i />
          </div>
          <ol className="trk mpl">
            {steps.map((st, i) => (
              <li className="stp" key={st.n} aria-label={`Step ${st.n}: ${st.title}`}>
                <Pic {...st.photo} reveal sizes="(min-width: 900px) 448px, 96px" />
                <div className="tx">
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
