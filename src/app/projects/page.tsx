import type { Metadata } from "next";
import { ClosingPanel } from "@/components/Closing";
import { PageHero } from "@/components/PageHero";
import { getProjectCards } from "@/lib/projects";
import { ProjectsBrowser } from "./ProjectsBrowser";

export const metadata: Metadata = {
  title: "Projects",
  description: "Completed homes, renovations, decks, frames and interiors.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        variant="cover"
        label="Projects"
        lines={["A record of work", <em key="a">we have completed.</em>]}
        lead={
          <p>
            New homes, renovations, decks, frames and interiors. Filter by service, or switch to
            the list to scan by name and year.
          </p>
        }
        slot="hero-projects"
        note="Residential and commercial"
      />

      <ProjectsBrowser projects={getProjectCards()} />

      <ClosingPanel
        label="Start a project"
        lines={["Have a project", "in mind?"]}
        slot="projects"
      />
    </>
  );
}
