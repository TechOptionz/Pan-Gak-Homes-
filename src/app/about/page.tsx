import type { Metadata } from "next";
import Link from "next/link";
import { ClosingPanel } from "@/components/Closing";
import { Arrow } from "@/components/icons";
import { Lines } from "@/components/Lines";
import { PageHero } from "@/components/PageHero";
import { Pic, Tint, type PicProps } from "@/components/Pic";
import { Statement } from "@/components/Statement";
import { site } from "@/config/site";
import { cx, pad2 } from "@/lib/ui";
import s from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "Carpenters and builders who give the hidden work the same care as the visible.",
};

/* A photograph is used once on this page. The closing panel takes bench-01 and
   bench-02 (see src/content/images.ts), so they are not used above it. */

/* Approach: the three habits, each with a photograph of it being done. */
const habits: { title: string; text: string; photo: PicProps }[] = [
  {
    title: "Measure before we cut.",
    text: "And check before we fix. Set-out is done from the drawings and confirmed against the site, because the two do not always agree.",
    photo: {
      src: "/images/framing-stages-1.jpg",
      alt: "Hands snapping a blue chalk line on a concrete slab beside a set of drawings",
      pos: "50% 30%",
    },
  },
  {
    title: "Choose timber for its place.",
    text: "We choose timber for where it will live: what it has to carry, how wet it will get, and how it will look in ten years.",
    photo: { src: "detail-02", pos: "50% 50%" },
  },
  {
    title: "Finish what we start.",
    text: "Down to the last length of trim. A job is finished when its details are, and not before.",
    photo: { src: "p9", pos: "24% 50%" },
  },
];

const values: { name: string; text: string; photo: PicProps }[] = [
  {
    name: "Precision",
    text: "Straight, level and square, checked at every stage.",
    photo: {
      src: "/images/framing-stages-3.jpg",
      alt: "Gloved hand holding a spirit level against a timber stud, the bubble centred",
      pos: "50% 40%",
    },
  },
  {
    name: "Reliability",
    text: "We say what we will do, and when. Then we do it.",
    photo: { src: "p6", pos: "50% 75%" },
  },
  {
    name: "Materials",
    text: "The right timber for the place it will live.",
    photo: { src: "p5", pos: "50% 70%" },
  },
];

const clients: { name: string; text: string }[] = [
  {
    name: "Homeowners",
    text: "New homes, renovations and repairs, with a written quote that sets out what is included.",
  },
  {
    name: "Builders",
    text: "Framing and finish carpentry, set out to the drawings and to the line.",
  },
  {
    name: "Architects and designers",
    text: "We work from your drawings and settle the scope with you before the build starts.",
  },
  {
    name: "Commercial clients",
    text: "Framing, fit-outs and finish carpentry for commercial interiors.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        variant="duo"
        label="About"
        lines={["We build in timber,", <em key="a">start to finish.</em>]}
        mLines={["We build", "in timber,", <em key="a">start to finish.</em>]}
        lead={
          <p>
            From the first set-out line to the last coat of finish. PAN GAK HOME is a carpentry
            and construction company: we build, renovate, repair and finish homes and commercial
            spaces.
          </p>
        }
        extra={
          <a className="lk" href="#approach">
            <span>How we approach the work</span>
          </a>
        }
        image={{ src: "p7", pos: "56% 50%" }}
        image2={{ src: "framing-02", pos: "50% 50%" }}
      />

      {/* ---------- Who we are ---------- */}
      <section className="sec">
        <div className="mx">
          <div className="hr" />
        </div>
        <Statement
          label="Who we are"
          title={[
            "We start with the structure, because",
            "a straight frame is what makes",
            "a fine finish possible.",
          ]}
          mTitle={[
            "We start with the structure,",
            "because a straight frame is what",
            "makes a fine finish possible.",
          ]}
        >
          <p className="bl" data-fd>
            Most of what makes a building last is out of sight once the job is done: the set-out,
            the frame, the fixings. We give that work the same attention as the joinery you will
            see every day, because one decides how the other sits.
          </p>
          <p className="b" data-fd>
            We take on work of every size, from a single repair to a complete new home, for
            residential and commercial clients.
          </p>
          <div data-fd>
            <Link className="lk" href="/services/custom-homes">
              <span>See the process</span>
              <Arrow />
            </Link>
          </div>
        </Statement>
      </section>

      {/* ---------- Approach ---------- */}
      <section className="sec be" id="approach">
        <div className={cx("g12", s.head)}>
          <div className={s.headL}>
            <div className="lb">Approach</div>
            <h2 className={cx("se h2", s.title)} data-rv>
              <Lines d={["Three habits", "shape every job."]} />
            </h2>
          </div>
        </div>
        <ol className={s.habits}>
          {habits.map((h, i) => (
            <li className={s.habit} key={h.title}>
              <Pic
                {...h.photo}
                ratio="4/5"
                mRatio="3/2"
                reveal
                sizes="(min-width: 900px) 31vw, 100vw"
              />
              <div className={s.habitText}>
                <div className="lb c-bd">{pad2(i + 1)}</div>
                <h3 className="se h3">{h.title}</h3>
                <p className="b">{h.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- At the bench ---------- */}
      <section className={cx("dk", s.band)}>
        <Pic src="bench-03" fill reveal pos="50% 55%" sizes="100vw" />
        <Tint o={0.66} />
        <div className={s.bandText}>
          <div className="lb c-cp">At the bench</div>
          <p className="se qt c-cp">Chisels, planes and squares. Kept sharp, kept true.</p>
        </div>
      </section>

      {/* ---------- Values ---------- */}
      <section className="sec">
        <div className={cx("g12", s.head)}>
          <div className={s.headL}>
            <div className="lb">Values</div>
            <h2 className={cx("se h2", s.title)} data-rv>
              <Lines d={["The standard", "we work to."]} />
            </h2>
          </div>
        </div>
        <ul className={s.values}>
          {values.map((v, i) => (
            <li className={cx("dk", s.value)} key={v.name}>
              <Pic {...v.photo} alt="" fill reveal sizes="(min-width: 900px) 31vw, 100vw" />
              <div className={s.valueShade} />
              <div className={s.valueText}>
                <div className="lb c-cp">{pad2(i + 1)}</div>
                <h3 className="se h3">{v.name}</h3>
                <p className="b">{v.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Who we work with ---------- */}
      <section className="sec wn dk">
        <div className={cx("g12", s.with)}>
          <div className={s.withL}>
            <div className="lb c-cp">Who we work with</div>
            <h2 className={cx("se h2", s.title)} data-rv>
              <Lines d={["Homeowners, builders,", "architects and designers."]} />
            </h2>
            <p className="b" data-fd>
              We work for homeowners, and alongside builders, architects and designers, across{" "}
              {site.serviceArea}.
            </p>
            <div className={cx("acts", s.withActs)} data-fd>
              <Link className="btn od" href="/services">
                See what we do
                <Arrow />
              </Link>
              <Link className="lk" href="/contact">
                <span>Get in touch</span>
              </Link>
            </div>
          </div>
          <ul className={s.withList}>
            {clients.map((c, i) => (
              <li className={s.withRow} data-fd key={c.name}>
                <span className="lb c-cp">{pad2(i + 1)}</span>
                <div>
                  <h3 className="se h3">{c.name}</h3>
                  <p className="b">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className={s.gap} />

      <ClosingPanel
        label="Start a project"
        lines={["Start with", "a conversation."]}
        slot="about"
      />
    </>
  );
}
