import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./icons";
import { cx } from "@/lib/ui";

type Props = {
  children: ReactNode;
  /** Preselects this service in the quote form, e.g. "Decking". */
  service?: string;
  /**
   * "btn"  filled walnut button (the main action)
   * "od"   outlined button for dark grounds
   * "lk"   underlined text link
   * "bare" no styling; the caller supplies className
   */
  variant?: "btn" | "od" | "lk" | "bare";
  arrow?: boolean;
  className?: string;
};

/**
 * A link to the quote form. With scripts running, <QuoteDrawer> intercepts the
 * click (it listens for `data-quote`) and opens the drawer over the current
 * page; without them it is an ordinary link to /quote.
 */
export function QuoteLink({ children, service = "", variant = "btn", arrow = true, className }: Props) {
  const cls =
    variant === "btn" ? "btn" : variant === "od" ? "btn od" : variant === "lk" ? "lk" : undefined;
  const href = service ? `/quote?service=${encodeURIComponent(service)}` : "/quote";
  return (
    <Link href={href} className={cx(cls, className)} data-quote={service}>
      {variant === "lk" ? <span>{children}</span> : children}
      {arrow && variant !== "bare" ? <Arrow /> : null}
    </Link>
  );
}
