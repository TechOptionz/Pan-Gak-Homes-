import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { FaqItem } from "@/components/Faq";
import { FaqSection } from "@/components/FaqSection";
import { Lines } from "@/components/Lines";
import { OtherServices } from "@/components/OtherServices";
import { PageHero } from "@/components/PageHero";
import { Pic } from "@/components/Pic";
import { QuoteLink } from "@/components/QuoteLink";
import { mailHref, site, telHref } from "@/config/site";
import { serviceHero } from "@/content/services";
import { cx } from "@/lib/ui";
import { Triage, type TriageItem } from "./Triage";
import s from "./repairs.module.css";

export const metadata: Metadata = {
  title: { absolute: "Carpentry Repairs — PAN GAK HOME" },
  description: "Repairs to doors, windows, floors, stairs, decks and structural timber.",
};

const SERVICE = "Repairs";

const triage: TriageItem[] = [
  {
    title: "Doors and windows",
    signs: ["Sticking or dragging", "Gaps and draughts", "Locks that no longer line up"],
    fix: "We check the frame as well as the door. We plane, re-hang or replace, and adjust hardware so it closes cleanly.",
    photo: { src: "oak-door", pos: "50% 45%" },
  },
  {
    title: "Floors and stairs",
    signs: ["Squeaks and movement", "Soft or damaged boards", "Loose treads or balustrades"],
    fix: "We find what has moved underneath, re-fix or replace it, and match new boards to the old.",
    photo: { src: "oak-stair", pos: "50% 62%" },
  },
  {
    title: "Decks, pergolas and fences",
    signs: ["Loose or split boards", "Rusting fixings", "Posts that move"],
    fix: "We check the structure first, then replace boards, fixings or posts as needed.",
    photo: { src: "decking-01", pos: "40% 85%" },
  },
  {
    title: "Structural timber",
    signs: [
      "Sagging, cracking or bounce",
      "Doors going out of square",
      "Visible damage to beams or posts",
    ],
    fix: "We assess the cause and repair or replace the member, with an engineer’s input where required.",
    photo: { src: "framing-01", pos: "50% 50%" },
  },
  {
    title: "Water and pest damage",
    signs: [
      "Soft, stained or crumbling timber",
      "Swollen trims",
      "Damage found during other work",
    ],
    fix: "We remove affected timber back to sound material and rebuild. The source of the damage needs to be dealt with first.",
    photo: { src: "exterior-02", pos: "60% 55%", zoom: 1.35 },
  },
];

const steps: [string, string][] = [
  [
    "Tell us",
    "Describe the problem and add a photograph if you can. It helps us understand the job before we visit.",
  ],
  ["We assess", "We look at the problem and its cause, and tell you what the repair involves."],
  [
    "We repair",
    "We carry out the work, finish it to match what is around it, and leave the area clean.",
  ],
];

/* Answers are not written yet. Add `a: "…"` to a question to show one. */
const faq: FaqItem[] = [
  { q: "Is there a minimum job size or call-out fee?" },
  { q: "How quickly can you come?" },
  { q: "Do you handle insurance repairs?" },
  { q: "Can you match existing timber and profiles?" },
  { q: "Do you deal with the cause of water or pest damage?" },
  { q: "Do you take on small jobs?" },
];

const contact: { label: string; value: string; action?: ReactNode }[] = [
  {
    label: "Call",
    value: site.phone,
    action: (
      <a className="lk" href={telHref}>
        <span>Call now</span>
      </a>
    ),
  },
  {
    label: "Email",
    value: site.email,
    action: (
      <a className="lk" href={mailHref}>
        <span>Write to us</span>
      </a>
    ),
  },
  {
    label: "Request a repair quote",
    value: "Three short steps",
    action: <QuoteLink service={SERVICE}>Request a repair quote</QuoteLink>,
  },
  { label: "Service area", value: site.serviceArea },
];

export default function RepairsPage() {
  return (
    <>
      <PageHero
        variant="split"
        {...serviceHero(SERVICE)}
        lines={["Small jobs, done", "with the same care", <em key="a">as large ones.</em>]}
        lead={
          <>
            <p>
              A sticking door, a soft floorboard or a loose balustrade is usually a sign of
              something underneath. We find the cause, fix it, and make the repair disappear into
              the rest of the work.
            </p>
            <p>
              <a className="lk" href={telHref}>
                <span>Or call {site.phone}</span>
              </a>
            </p>
          </>
        }
        image={{ src: "p7", pos: "56% 50%" }}
      />

      {/* ---------- What needs fixing? ---------- */}
      <section className="sec be">
        <div className="mx">
          <div className="lb">What we fix</div>
          <h2 className={cx("se h2", s.triageTitle)} data-rv>
            <Lines d={["What needs fixing?"]} />
          </h2>
        </div>
        <Triage items={triage} service={SERVICE} />
      </section>

      <section>
        <Pic src="bench-02" ratio="21/9" mRatio="3/2" pos="50% 42%" reveal sizes="100vw" />
      </section>

      {/* ---------- Three steps ---------- */}
      <section className="sec">
        <div className={cx("mx", s.stepsWrap)}>
          <ol className={s.steps}>
            {steps.map(([title, text], i) => (
              <li className={s.step} key={title}>
                <div className={cx("se dl", s.stepNum)} aria-hidden="true">
                  {i + 1}
                </div>
                <h3 className={cx("se h3", s.stepTitle)}>{title}</h3>
                <p className={cx("b", s.stepText)} data-fd>
                  {text}
                </p>
              </li>
            ))}
          </ol>
          <div className={cx("hr", s.stepsEnd)} />
        </div>
      </section>

      <FaqSection items={faq} service={SERVICE} flush />
      <OtherServices current="repairs" gap={false} />

      {/* ---------- Contact ---------- */}
      <section className="sec be">
        <div className="mx">
          {contact.map((row) => (
            <div className={cx("srow", s.contactRow)} data-fd key={row.label}>
              <div className="lb">{row.label}</div>
              <div className={cx("se h3", s.contactValue)}>{row.value}</div>
              {row.action ? <div className={s.contactAction}>{row.action}</div> : null}
            </div>
          ))}
          <div className="hr" />
        </div>
      </section>
    </>
  );
}
