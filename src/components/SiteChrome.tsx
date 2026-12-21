"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { mailHref, site, telHref } from "@/config/site";
import { services } from "@/content/services";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { cx } from "@/lib/ui";
import { Arrow, Icon } from "./icons";
import { QuoteForm } from "./QuoteForm";

/* Name shown in the bar on desktop. */
function barName(path: string): string {
  if (path === "/") return "Home";
  if (path === "/about") return "About";
  if (path === "/services") return "Services";
  if (path === "/projects") return "Projects";
  if (path.startsWith("/projects/")) return "Project";
  if (path === "/contact") return "Contact";
  if (path === "/quote") return "Quote";
  const s = services.find((x) => x.href === path);
  return s ? s.barName : "";
}

const primary = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const isCurrent = (href: string, path: string) =>
  href === "/projects" ? path === href || path.startsWith("/projects/") : path === href;

/**
 * The navigation bar with its menu card, and the quote drawer. They live in
 * one component because only one may be open at a time and both make the page
 * behind them inert.
 *
 * Any link carrying `data-quote` (see <QuoteLink>) opens the drawer instead of
 * navigating, with the named service preselected. On /quote itself the form is
 * already on the page, so links are left alone.
 */
export function SiteChrome() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  /* `run` counts openings; `form` changes when a fresh form is wanted (after a
     request has been sent). Otherwise the drawer keeps what was typed. */
  const [quote, setQuote] = useState({ open: false, service: "", run: 0, form: 0 });
  const wasSent = useRef(false);

  const navRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setMenu(false), []);
  const closeQuote = useCallback(() => setQuote((q) => ({ ...q, open: false })), []);

  useFocusTrap(navRef, menu, closeMenu);
  useFocusTrap(drawerRef, quote.open, closeQuote);

  /* Close everything when the route changes. */
  const [seenPath, setSeenPath] = useState(path);
  if (path !== seenPath) {
    setSeenPath(path);
    setMenu(false);
    if (quote.open) setQuote((q) => ({ ...q, open: false }));
  }

  /* Open the drawer from any [data-quote] link. Capture phase, so the click is
     claimed before the link navigates. */
  useEffect(() => {
    const onClick = (ev: MouseEvent) => {
      if (ev.defaultPrevented || ev.button !== 0) return;
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      const el = (ev.target as Element | null)?.closest?.("[data-quote]");
      if (!el) return;
      if (window.location.pathname === "/quote") return;
      ev.preventDefault();
      const service = el.getAttribute("data-quote") ?? "";
      setMenu(false);
      const fresh = wasSent.current;
      wasSent.current = false;
      setQuote((q) => ({
        open: true,
        service,
        run: q.run + 1,
        form: fresh ? q.form + 1 : q.form,
      }));
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  /* The page behind an open menu or drawer is inert; behind the drawer it also
     stops scrolling, and keeps its position. */
  const anyOpen = menu || quote.open;
  useEffect(() => {
    const page = document.getElementById("page");
    if (page) page.inert = anyOpen;
    return () => {
      if (page) page.inert = false;
    };
  }, [anyOpen]);

  useEffect(() => {
    if (!quote.open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    closeRef.current?.focus();
    if (drawerRef.current) drawerRef.current.scrollTop = 0;
    return () => {
      html.style.overflow = prev;
    };
  }, [quote.open, quote.run]);

  const name = barName(path);

  return (
    <>
      {menu ? <div className="scrim" onClick={closeMenu} /> : null}

      <div
        ref={navRef}
        className={cx("nav dk", menu && "open")}
        inert={quote.open}
        {...(menu ? { role: "dialog", "aria-modal": true, "aria-label": "Menu" } : {})}
      >
        <div className="menu" id="menu">
          <div className="lb c-cp">Menu</div>
          <div className="mcol">
            {primary.slice(0, 2).map((p) => (
              <Link
                key={p.href}
                className="mp"
                href={p.href}
                aria-current={isCurrent(p.href, path) ? "page" : undefined}
                onClick={closeMenu}
              >
                {p.label}
              </Link>
            ))}
            <div className="msv">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  className="ms"
                  href={s.href}
                  aria-current={path === s.href ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {s.name}
                </Link>
              ))}
            </div>
            {primary.slice(2).map((p) => (
              <Link
                key={p.href}
                className="mp"
                href={p.href}
                aria-current={isCurrent(p.href, path) ? "page" : undefined}
                onClick={closeMenu}
              >
                {p.label}
              </Link>
            ))}
          </div>
          <div className="mct">
            <a href={telHref}>{site.phone}</a>
            <a href={mailHref}>{site.email}</a>
          </div>
          <Link className="btn od" href="/quote" data-quote="">
            Request a quote
            <Arrow />
          </Link>
        </div>

        <nav className="bar" aria-label="Primary">
          <Link className="bl1" href="/" aria-label="PAN GAK HOME, homepage" onClick={closeMenu}>
            <Image src="/images/logo-iv-mono.png" alt="" width={536} height={500} />
          </Link>
          <div className="bn lb">{name}</div>
          <Link className="bq lb" href="/quote" data-quote="">
            Request a quote
            <Arrow size={16} />
          </Link>
          <button
            type="button"
            className="bm"
            aria-label={menu ? "Close menu" : "Menu"}
            aria-expanded={menu}
            aria-controls="menu"
            onClick={() => setMenu((m) => !m)}
          >
            <Icon name="menu" />
            <Icon name="close" />
          </button>
        </nav>
      </div>

      {quote.open ? <div className="scrim q" onClick={closeQuote} /> : null}
      {quote.run > 0 ? (
        <div
          ref={drawerRef}
          className="drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dq-title"
          hidden={!quote.open}
        >
          <div className="dtop">
            <button type="button" className="cls lb" onClick={closeQuote} ref={closeRef}>
              Close
              <Icon name="close" />
            </button>
          </div>
          <div className="dhead">
            <h2 id="dq-title" className="se h1">
              Request a quote
            </h2>
            <p className="b">Tell us what you need and we will reply with the next step.</p>
          </div>
          <QuoteForm
            key={quote.form}
            idPrefix="dq"
            service={quote.service}
            openRun={quote.run}
            onSent={() => {
              wasSent.current = true;
            }}
            onLeave={closeQuote}
            scrollBox={() => drawerRef.current}
          />
        </div>
      ) : null}
    </>
  );
}
