import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Projects are read from content/projects/*.mdx. Each file's front matter is
 * one project; the file name is its address (/projects/<file name>).
 */

export type ProjectImage = {
  src: string;
  alt?: string;
  pos?: string;
  zoom?: number;
  ratio?: string;
  mRatio?: string;
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  order: number;
  clientType: string;
  services: string[];
  cover: ProjectImage;
  headline: string[];
  headlineMobile?: string[];
  summary: string[];
  summaryMobile?: string[];
  scope: string;
  materials: string;
  duration: string;
  location: string;
  gallery: ProjectImage[];
  next?: string;
};

/** What the Projects index needs (kept small: it is sent to the browser). */
export type ProjectCard = Pick<
  Project,
  "slug" | "title" | "year" | "clientType" | "services" | "cover"
>;

const DIR = path.join(process.cwd(), "content", "projects");

const lines = (v: unknown): string[] =>
  Array.isArray(v) ? v.map(String) : v == null ? [] : [String(v)];

let all: Project[] | null = null;

export function getProjects(): Project[] {
  if (all) return all;
  all = fs
    .readdirSync(DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map((file) => {
      const { data } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
      return {
        slug: file.replace(/\.mdx?$/, ""),
        title: String(data.title ?? ""),
        year: String(data.year ?? ""),
        order: Number(data.order ?? 0),
        clientType: String(data.clientType ?? ""),
        services: lines(data.services),
        cover: data.cover as ProjectImage,
        headline: lines(data.headline),
        headlineMobile: data.headlineMobile ? lines(data.headlineMobile) : undefined,
        summary: lines(data.summary),
        summaryMobile: data.summaryMobile ? lines(data.summaryMobile) : undefined,
        scope: String(data.scope ?? ""),
        materials: String(data.materials ?? ""),
        duration: String(data.duration ?? ""),
        location: String(data.location ?? ""),
        gallery: (data.gallery ?? []) as ProjectImage[],
        next: data.next ? String(data.next) : undefined,
      } satisfies Project;
    })
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
  return all;
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

/** The project linked under "Next project": the named one, else the following one. */
export function getNextProject(project: Project): Project | undefined {
  const list = getProjects();
  if (list.length < 2) return undefined;
  const named = project.next ? getProject(project.next) : undefined;
  if (named && named.slug !== project.slug) return named;
  const i = list.findIndex((p) => p.slug === project.slug);
  return list[(i + 1) % list.length];
}

export function getProjectCards(): ProjectCard[] {
  return getProjects().map(({ slug, title, year, clientType, services, cover }) => ({
    slug,
    title,
    year,
    clientType,
    services,
    cover,
  }));
}
