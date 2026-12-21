import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import { PageHero } from "@/components/PageHero";
import s from "./quote.module.css";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Tell us what you need in three short steps.",
};

/* The same form as the quote drawer, as a page of its own. Links to
   /quote?service=Decking arrive with that service already chosen. */
export default function QuotePage() {
  return (
    <>
      <PageHero
        id="quote"
        lines={[
          <>
            Request <em>a quote</em>
          </>,
        ]}
        lead={<p>Tell us what you need and we will reply with the next step.</p>}
        cta={false}
      />
      <section className={`mx ${s.form}`}>
        <QuoteForm idPrefix="pq" readQuery />
        <div className="hr" />
      </section>
    </>
  );
}
