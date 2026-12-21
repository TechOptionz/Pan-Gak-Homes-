import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Page not found",
};

/* Not in the design handoff: built from the shared hero so a wrong address
   still looks like part of the site. */
export default function NotFound() {
  return (
    <PageHero label="404" lines={["This page could", <em key="a">not be found.</em>]} cta={false}>
      <div className="mx" style={{ marginTop: 32 }}>
        <Link className="lk" href="/">
          <span>Back to the homepage</span>
          <Arrow />
        </Link>
      </div>
    </PageHero>
  );
}
