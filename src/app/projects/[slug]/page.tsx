import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { Lines } from "@/components/Lines";
import { PageHero } from "@/components/PageHero";
import { Pic, Tint } from "@/components/Pic";
import { serviceByName } from "@/content/services";
import { getNextProject, getProject, getProjects, type ProjectImage } from "@/lib/projects";
import { cx } from "@/lib/ui";
import s from "./project.module.css";

type Props = { params: Promise<{ slug: string }> };

/* Every project page is prerendered from its file. The whole page depends on
   the address, so there is no shared shell to show while it loads: let the
   navigation wait for the (static) page instead. */
export const instant = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: [...project.summary].join(" "),
  };
}

/* The gallery repeats this run of four frames: full width, centred portrait,
   full width, then a pair (wide beside a small square). */
const groupsOf = (images: ProjectImage[]) => {
  const groups: { kind: "full" | "centre" | "pair"; images: ProjectImage[] }[] = [];
  for (let i = 0; i < images.length; ) {
    const k = groups.length % 4;
    if (k === 3) {
      groups.push({ kind: "pair", images: images.slice(i, i + 2) });
      i += 2;
    } else {
      groups.push({ kind: k === 1 ? "centre" : "full", images: [images[i]] });
      i += 1;
    }
  }
  return groups;
};

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = getNextProject(project);

  const rows: [string, React.ReactNode][] = [
    ["Scope", project.scope],
    [
      "Services",
      project.services.map((name, i) => {
        const sv = serviceByName(name);
        return (
          <Fragment key={name}>
            {i ? ", " : null}
            {sv ? <Link href={sv.href}>{name}</Link> : name}
          </Fragment>
        );
      }),
    ],
    ["Timber and materials", project.materials],
    ["Duration", project.duration],
    ["Location", project.location],
    ["Year", project.year],
  ];

  return (
    <>
      <PageHero
        variant="cover"
        label={project.title}
        parent={{ href: "/projects", label: "Projects" }}
        lines={project.headline}
        mLines={project.headlineMobile}
        image={{ src: project.cover.src, alt: project.cover.alt, pos: project.cover.pos }}
        count={project.year}
        note={project.services.join(", ")}
      />

      <div className={cx("mx", s.back)}>
        <Link className="lk" href="/projects">
          <span>All projects</span>
        </Link>
      </div>

      <section className={s.block}>
        <div className="mx">
          <div className="hr" />
        </div>
        <div className={cx("g12", s.details)}>
          <div className={cx("lb", s.detLabel)}>Details</div>
          <div className={s.detBody}>
            <h2 className="se h2" data-rv>
              <Lines d={project.summary} m={project.summaryMobile} />
            </h2>
            <div className={s.rows}>
              {rows.map(([label, value]) => (
                <div className={cx("srow b", s.row)} data-fd key={label}>
                  <div className="lb">{label}</div>
                  <div>{value}</div>
                </div>
              ))}
              <div className="hr" />
            </div>
          </div>
        </div>
      </section>

      <section className={cx(s.block, s.gallery)}>
        {groupsOf(project.gallery).map((g, i) =>
          g.kind === "pair" ? (
            <div className={s.pair} key={i}>
              <div className={s.pairA}>
                <Pic {...g.images[0]} ratio="3/2" reveal sizes="(min-width: 900px) 66vw, 100vw" />
              </div>
              {g.images[1] ? (
                <div className={s.pairB}>
                  <Pic {...g.images[1]} ratio="1/1" reveal sizes="(min-width: 900px) 25vw, 60vw" />
                </div>
              ) : null}
            </div>
          ) : g.kind === "centre" ? (
            <div className={s.centre} key={i}>
              <Pic {...g.images[0]} ratio="4/5" reveal sizes="(min-width: 900px) 50vw, 80vw" />
            </div>
          ) : (
            <div className={s.full} key={i}>
              <Pic {...g.images[0]} ratio="16/9" reveal sizes="100vw" />
            </div>
          ),
        )}
      </section>

      {next ? (
        <section className={s.block}>
          <Link className={cx("tile", s.next)} href={`/projects/${next.slug}`}>
            <div className="mx">
              <h2 className="se h1" data-rv>
                <Lines d={["Next project"]} />
              </h2>
              <div className={cx("hr", s.nextRule)} />
              <div className={cx("dk", s.nextBox)}>
                <Pic
                  src={next.cover.src}
                  alt={next.cover.alt}
                  pos={next.cover.pos}
                  ratio="16/9"
                  mRatio="3/2"
                  reveal
                  sizes="100vw"
                />
                <Tint o={0.28} />
                <div className={cx("sm", s.nextOv)}>
                  <span>{next.title}</span>
                  <span>{next.year}</span>
                </div>
              </div>
              <div className={cx("b", s.nextCap)}>
                <span>{next.title}</span>
                <span>{next.year}</span>
              </div>
            </div>
          </Link>
        </section>
      ) : null}
    </>
  );
}
