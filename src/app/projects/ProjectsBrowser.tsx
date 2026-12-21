"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Arrow } from "@/components/icons";
import { photos, Pic, Tint, type PhotoId } from "@/components/Pic";
import { services } from "@/content/services";
import type { ProjectCard } from "@/lib/projects";
import { cx } from "@/lib/ui";
import s from "./projects.module.css";

const SERVICE_FILTERS = ["All", ...services.map((sv) => sv.name)];
const TYPE_FILTERS = ["Residential", "Commercial"];

/* The staggered desktop grid repeats every five tiles: one full-width tile,
   then two offset pairs. */
const SLOTS = [s.g0, s.g1, s.g2, s.g3, s.g4];
const rowsOf = <T,>(items: T[]): T[][] => {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; ) {
    const n = i % 5 === 0 ? 1 : 2;
    rows.push(items.slice(i, i + n));
    i += n;
  }
  return rows;
};

const file = (src: string) => (src in photos ? photos[src as PhotoId].file : src);

export function ProjectsBrowser({ projects }: { projects: ProjectCard[] }) {
  const [service, setService] = useState("All");
  const [type, setType] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  const shown = (p: ProjectCard) =>
    (service === "All" || p.services.includes(service)) && (!type || p.clientType === type);
  const count = projects.filter(shown).length;

  const clear = () => {
    setService("All");
    setType("");
  };

  return (
    <section className={s.browser}>
      <div className={s.flt}>
        <div className={s.filters}>
          <div className="chips" role="group" aria-label="Service">
            {SERVICE_FILTERS.map((name) => (
              <button
                type="button"
                className="chip"
                key={name}
                aria-pressed={service === name}
                onClick={() => setService(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="chips" role="group" aria-label="Client type">
            {TYPE_FILTERS.map((name) => (
              <button
                type="button"
                className="chip"
                key={name}
                aria-pressed={type === name}
                onClick={() => setType(type === name ? "" : name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className={s.tools}>
          <div className="lb" aria-live="polite">
            {count} {count === 1 ? "project" : "projects"}
          </div>
          <div className={s.views} role="group" aria-label="View">
            <button
              type="button"
              className="chip"
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
            >
              Grid
            </button>
            <button
              type="button"
              className="chip"
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {view === "grid" ? (
        <div className={s.grid}>
          {rowsOf(projects).map((row, r) => (
            <div className={s.gridRow} key={r} hidden={!row.some(shown)}>
              {row.map((p) => {
                const i = projects.indexOf(p);
                return (
                  <Link
                    className={cx("tile", s.pc, SLOTS[i % 5])}
                    href={`/projects/${p.slug}`}
                    key={p.slug}
                    hidden={!shown(p)}
                  >
                    <div className={cx("dk", s.pcBox)}>
                      <Pic
                        src={p.cover.src}
                        alt={p.cover.alt}
                        ratio={p.cover.ratio}
                        mRatio={p.cover.mRatio}
                        pos={p.cover.pos}
                        zoom={p.cover.zoom}
                        reveal
                        sizes={i % 5 === 0 ? "100vw" : "(min-width: 900px) 50vw, 100vw"}
                      />
                      <Tint o={0.28} />
                      <div className={cx("sm", s.ov)}>
                        <span>{p.title}</span>
                        <span>{p.year}</span>
                      </div>
                    </div>
                    <div className={cx("b", s.cap)}>
                      <span>{p.title}</span>
                      <span>{p.year}</span>
                    </div>
                    <div className={s.tags}>
                      {p.services.map((t) => (
                        <span className="tag" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      ) : (
        <div className={cx("mx", s.list)}>
          {projects.map((p) => (
            <Link
              className={cx("row", s.prow)}
              href={`/projects/${p.slug}`}
              key={p.slug}
              hidden={!shown(p)}
            >
              <span className={s.pv}>
                <Image
                  src={file(p.cover.src)}
                  alt=""
                  fill
                  sizes="260px"
                  style={{ objectPosition: p.cover.pos }}
                />
              </span>
              <span className={cx("se h3", s.pName)}>{p.title}</span>
              <span className={s.pTags}>
                {p.services.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </span>
              <span className={cx("lb", s.pType)}>{p.clientType}</span>
              <span className={cx("lb", s.pYear)}>{p.year}</span>
              <span className={s.pArrow}>
                <Arrow />
              </span>
            </Link>
          ))}
          <div className="hr" />
        </div>
      )}

      {count === 0 ? (
        <div className={cx("mx", s.emp)}>
          <div className={cx("srow", s.empRow)}>
            <div className="se h3">No projects under this filter yet.</div>
            <button type="button" className="lk" onClick={clear}>
              <span>Show all projects</span>
            </button>
          </div>
          <div className="hr" />
        </div>
      ) : null}
    </section>
  );
}
