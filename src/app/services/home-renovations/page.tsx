import type { Metadata } from "next";
import { ClosingPanel } from "@/components/Closing";
import type { FaqItem } from "@/components/Faq";
import { FaqSection } from "@/components/FaqSection";
import { Lines } from "@/components/Lines";
import { OtherServices } from "@/components/OtherServices";
import { PageHero } from "@/components/PageHero";
import { Pic, type PicProps } from "@/components/Pic";
import { QuoteLink } from "@/components/QuoteLink";
import { Statement } from "@/components/Statement";
import { SwipeRow } from "@/components/SwipeRow";
import { serviceHero } from "@/content/services";
import { cx } from "@/lib/ui";
import { BeforeAfter } from "./BeforeAfter";
import s from "./home-renovations.module.css";

export const metadata: Metadata = {
  title: "Home Renovations",
  description: "Kitchens, bathrooms, extensions and whole-house renovations.",
};

const SERVICE = "Home Renovations";

/* "What we renovate". The rows alternate between two layouts: a wide
   photograph beside the text ("wide"), and text with a small square
   photograph at the end ("small"). */
const rooms: {
  kind: "wide" | "small";
  label: string;
  title: string;
  text: string;
  points: string[];
  photo: PicProps;
}[] = [
  {
    kind: "wide",
    label: "Kitchens and living areas",
    title: "The rooms that carry the day.",
    text: "Opening up walls, reframing openings, levelling floors and fitting the carpentry that a new kitchen and living space depend on.",
    points: ["Wall removal and beams", "Floor levelling", "Doors, trims and joinery"],
    photo: { src: "detail-01", pos: "50% 52%" },
  },
  {
    kind: "small",
    label: "Bathrooms and laundries",
    title: "Small rooms, exact work.",
    text: "Framing and preparation for wet areas, where falls, fixings and set-out have to be right before any other trade begins.",
    points: ["Reframing", "Substrate preparation", "Doors and trims"],
    photo: {
      src: "/images/framing-stages-3.jpg",
      alt: "Gloved hand holding a spirit level against a timber stud, the bubble centred",
      pos: "50% 40%",
    },
  },
  {
    kind: "wide",
    label: "Extensions and additions",
    title: "More house, same house.",
    text: "New rooms framed and tied into the existing structure, with rooflines, floor levels and details matched to what is there.",
    points: ["Structural tie-in", "Matching rooflines", "Matching existing detail"],
    photo: { src: "framing-01", pos: "50% 50%" },
  },
  {
    kind: "small",
    label: "Whole-house renovations",
    title: "Everything, in the right order.",
    text: "A full renovation staged so that structure, services and finishes follow one another without rework.",
    points: ["Staged programme", "Structural repairs", "Complete finish carpentry"],
    photo: { src: "exterior-01", pos: "50% 45%" },
  },
];

const stages: { name: string; text: string; photo: PicProps }[] = [
  {
    name: "Protect",
    text: "Floors, furniture and the rooms you are still using are covered and sealed off before work starts.",
    photo: { src: "framing-02", pos: "42% 50%" },
  },
  {
    name: "Build",
    text: "Work proceeds in stages, and you know which part of the house is affected and for how long.",
    photo: { src: "bench-01", pos: "58% 50%" },
  },
  {
    name: "Hand back",
    text: "The site is cleaned and each room is returned to you finished.",
    photo: { src: "exterior-04", pos: "88% 50%" },
  },
];

/* Rows stay closed and carry no answers yet. Add `a` to an item to show one. */
const faq: FaqItem[] = [
  { q: "Can we live in the house during the work?" },
  { q: "Do you handle approvals or permits?" },
  { q: "What happens if you find a problem once walls are opened?" },
  { q: "Can you match existing skirtings, architraves and mouldings?" },
  { q: "Do you coordinate other trades?" },
  { q: "How long will it take?" },
];

export default function HomeRenovationsPage() {
  return (
    <>
      <PageHero
        variant="cover"
        {...serviceHero(SERVICE)}
        lines={["The same house,", <em key="a">made new.</em>]}
        image={{ src: "p3", pos: "50% 55%", mPos: "35% 55%" }}
      />

      {/* ---------- The service ---------- */}
      <section className="sec">
        <div className="mx">
          <div className="hr" />
        </div>
        <Statement
          label="The service"
          title={["Renovating is building inside a", "building that already has opinions."]}
        >
          <p className="bl" data-fd>
            Walls are rarely straight, floors are rarely level, and what is behind the lining is
            not known until it is opened. We plan for that: we assess before we quote, and we tell
            you what we find.
          </p>
          <p className="b" data-fd>
            Then we make the new work sit with the old, matching lines, profiles and timber so the
            join is not the first thing you notice.
          </p>
          <div data-fd>
            <QuoteLink service={SERVICE}>Request a quote</QuoteLink>
          </div>
        </Statement>
      </section>

      {/* ---------- Before and after ---------- */}
      <section className="sec be">
        <div className="g12">
          <div className={s.baHead}>
            <div className="lb">Before and after</div>
            <h2 className={cx("se h2", s.title)} data-rv>
              <Lines d={["Drag to compare."]} />
            </h2>
          </div>
        </div>
        <div className={cx("g12", s.baGrid)}>
          <div className={s.baCol}>
            <BeforeAfter
              before={{
                src: "p9",
                alt: "Staircase before the work, shown as a stand-in",
                pos: "50% 50%",
                mPos: "32% 50%",
              }}
              after={{ src: "p9", pos: "50% 50%", mPos: "32% 50%" }}
            />
          </div>
        </div>
      </section>

      {/* ---------- What we renovate ---------- */}
      <section className="sec">
        <div className="g12">
          <div className={s.roomsHead}>
            <div className="lb">Scope</div>
            <h2 className={cx("se h2", s.title)} data-rv>
              <Lines d={["What we renovate"]} />
            </h2>
          </div>
        </div>
        <div className={cx("mx", s.rooms)}>
          {rooms.map((room) => (
            <div
              className={cx("srow", s.room, room.kind === "wide" ? s.wide : s.small)}
              key={room.label}
            >
              <div className={s.roomPhoto}>
                <Pic
                  {...room.photo}
                  ratio={room.kind === "wide" ? "3/2" : "1/1"}
                  reveal
                  sizes={
                    room.kind === "wide"
                      ? "(min-width: 900px) 40vw, 100vw"
                      : "(min-width: 900px) 15vw, 46vw"
                  }
                />
              </div>
              <div className={s.roomHead}>
                <div className="lb">{room.label}</div>
                <h3 className="se h3">{room.title}</h3>
              </div>
              <div className={s.roomBody}>
                <p className="b" data-fd>
                  {room.text}
                </p>
                <ul className="pts b">
                  {room.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <div className="hr" />
        </div>
      </section>

      {/* ---------- Protect. Build. Hand back. ---------- */}
      <section className="sec be">
        <div className="mx">
          <h2 className="se h2" data-rv>
            <Lines d={["Protect. Build. Hand back."]} />
          </h2>
          <div className={cx("hr", s.stagesRule)} />
        </div>
        <div className={s.stages}>
          <SwipeRow label="Protect. Build. Hand back." className="tri">
            {stages.map((st) => (
              <div className={s.stage} key={st.name}>
                <Pic {...st.photo} ratio="3/4" reveal sizes="(min-width: 900px) 32vw, 78vw" />
                <div className="lb">{st.name}</div>
                <p className="b">{st.text}</p>
              </div>
            ))}
          </SwipeRow>
        </div>
      </section>

      <FaqSection items={faq} service={SERVICE} />
      <OtherServices current="home-renovations" />

      <ClosingPanel
        label="Start a renovation"
        lines={["Show us the room.", "We will show you", "what it could be."]}
        service={SERVICE}
        slot="home-renovations"
      />
    </>
  );
}
