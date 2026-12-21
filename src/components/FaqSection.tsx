import { cx } from "@/lib/ui";
import { Faq, type FaqItem } from "./Faq";
import { Lines } from "./Lines";

type Props = {
  items: FaqItem[];
  /** Service preselected by the "Ask us" links. */
  service?: string;
  /** No top padding (when the section above already supplies the gap). */
  flush?: boolean;
  className?: string;
};

/**
 * The shared FAQ section of the service pages: "Questions / Asked before we
 * start" beside (desktop) or above (phone) the accordion.
 */
export function FaqSection({ items, service, flush, className }: Props) {
  return (
    <section className={cx("sec", flush && "flush", className)}>
      <div className="g12">
        <div className="fqt">
          <div className="lb">Questions</div>
          <h2 className="se h2 fqh" data-rv>
            <Lines d={["Asked before", "we start"]} m={["Asked before we start"]} />
          </h2>
        </div>
        <div className="fql">
          <Faq items={items} service={service} />
        </div>
      </div>
    </section>
  );
}
