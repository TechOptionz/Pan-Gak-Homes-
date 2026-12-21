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

/* Links after "Services" in the header; "Home" comes before it. */
const after = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const isCurrent = (href: string, path: string) =>
  href === "/projects" ? path === href || path.startsWith("/projects/") : path === href;

/**
 * The header and the quote drawer. They live in one component because only one
 * of the phone menu and the drawer may be open at a time, and both make the
 * page behind them inert.
 *
 * The header is fixed: logo at the left, then the page links (Services opens a
 * dropdown of the six services) and "Request a quote". It slides away while
 * the page is scrolled down and returns on the first scroll up. Under 900px
 * the links are replaced by a menu button that opens them as a panel.
 *
 * Any link carrying `data-quote` (see <QuoteLink>) opens the drawer instead of
 * navigating, with the named service preselected. On /quote itself the form is
 * already on the page, so links are left alone.
 */
export function SiteChrome() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  /* The Services dropdown in the header, and the Services list in the phone menu. */
  const [svc, setSvc] = useState(false);
  const [msv, setMsv] = useState(false);
  /* `scrolled`: the page has left the top, so the header draws its hairline.
     `hidden`: the page is being scrolled down, so the header is out of the way. */
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  /* `run` counts openings; `form` changes when a fresh form is wanted (after a
     request has been sent). Otherwise the drawer keeps what was typed. */
  const [quote, setQuote] = useState({ open: false, service: "", run: 0, form: 0 });
  const wasSent = useRef(false);

  const navRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const svcRef = useRef<HTMLDivElement>(null);
  const svcBtn = useRef<HTMLButtonElement>(null);
  /* True while a mouse is over the Services dropdown. */
  const hover = useRef(false);

  const closeMenu = useCallback(() => setMenu(false), []);
  const closeSvc = useCallback(() => setSvc(false), []);
  const closeQuote = useCallback(() => setQuote((q) => ({ ...q, open: false })), []);

  useFocusTrap(navRef, menu, closeMenu);
  useFocusTrap(drawerRef, quote.open, closeQuote);

  /* Close everything when the route changes. */
  const [seenPath, setSeenPath] = useState(path);
  if (path !== seenPath) {
    setSeenPath(path);
    setMenu(false);
    setSvc(false);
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
      setSvc(false);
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

  /* The header leaves on a scroll down and returns on a scroll up. Near the
     top of the page it always shows. */
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 8);
      if (y < 120) setHidden(false);
      else if (Math.abs(y - last) > 6) setHidden(y > last);
      else return;
      last = y;
    };
    const first = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* The Services dropdown closes on Escape (focus goes back to its button)
     and on a press anywhere outside it. */
  useEffect(() => {
    if (!svc) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key !== "Escape") return;
      setSvc(false);
      svcBtn.current?.focus();
    };
    const onDown = (ev: PointerEvent) => {
      if (!svcRef.current?.contains(ev.target as Node)) setSvc(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [svc]);

  /* The phone menu holds the page still while it is open, and closes if the
     window grows to the desktop layout, where it does not exist. */
  useEffect(() => {
    if (!menu) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const mq = window.matchMedia("(min-width: 900px)");
    const onChange = () => {
      if (mq.matches) setMenu(false);
    };
    mq.addEventListener("change", onChange);
    return () => {
      html.style.overflow = prev;
      mq.removeEventListener("change", onChange);
    };
  }, [menu]);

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

  const hide = hidden && !menu && !svc;
  const inServices = path.startsWith("/services");

  /* Things that stick under the top edge move down by the header's height
     while it is showing (see --hdr-off in tokens.css). */
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("hdr-up", hide);
    return () => html.classList.remove("hdr-up");
  }, [hide]);

  return (
    <>
      {menu ? <div className="scrim" onClick={closeMenu} /> : null}

      <div
        ref={navRef}
        className={cx("hdr", scrolled && "scr", hide && "hide", menu && "open")}
        inert={quote.open}
        {...(menu ? { role: "dialog", "aria-modal": true, "aria-label": "Menu" } : {})}
      >
        <header className="hbar">
          <Link className="hlogo" href="/" aria-label="PAN GAK HOME, homepage" onClick={closeMenu}>
            {/* The footer's lockup rearranged for the bar: monogram at the left, name and
                tagline beside it, so the lettering is large enough to stay sharp at
                header height. A vector file, served as-is. CSS sets the height. */}
            <Image
              className="hlock"
              src="/images/logo-wa-horizontal.svg"
              alt=""
              width={297}
              height={60}
              loading="eager"
            />
          </Link>

          <nav className="hnav" aria-label="Primary">
            <Link className="hl" href="/" aria-current={path === "/" ? "page" : undefined}>
              <span>Home</span>
            </Link>
            <div
              className="hsv"
              ref={svcRef}
              onPointerEnter={(ev) => {
                if (ev.pointerType !== "mouse") return;
                hover.current = true;
                setSvc(true);
              }}
              onPointerLeave={(ev) => {
                if (ev.pointerType !== "mouse") return;
                hover.current = false;
                setSvc(false);
              }}
              onBlur={(ev) => {
                if (!ev.currentTarget.contains(ev.relatedTarget as Node | null)) setSvc(false);
              }}
            >
              <button
                ref={svcBtn}
                type="button"
                className={cx("hl", inServices && "cur")}
                aria-expanded={svc}
                aria-controls="svc-menu"
                /* Under a mouse the list is already open, so a click keeps it open. */
                onClick={() => setSvc((v) => (hover.current ? true : !v))}
              >
                <span>Services</span>
                <Icon name="down" />
              </button>
              <div className="hdd" id="svc-menu" hidden={!svc}>
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    className="hdi"
                    href={s.href}
                    aria-current={path === s.href ? "page" : undefined}
                    onClick={closeSvc}
                  >
                    {s.name}
                  </Link>
                ))}
                <Link
                  className="hdi all"
                  href="/services"
                  aria-current={path === "/services" ? "page" : undefined}
                  onClick={closeSvc}
                >
                  All services
                  <Arrow size={16} />
                </Link>
              </div>
            </div>
            {after.map((p) => (
              <Link
                key={p.href}
                className="hl"
                href={p.href}
                aria-current={isCurrent(p.href, path) ? "page" : undefined}
              >
                <span>{p.label}</span>
              </Link>
            ))}
          </nav>

          <Link className="btn hq" href="/quote" data-quote="">
            Request a quote
            <Arrow />
          </Link>

          <button
            type="button"
            className="hm"
            aria-label={menu ? "Close menu" : "Menu"}
            aria-expanded={menu}
            aria-controls="menu"
            onClick={() => {
              setMsv(inServices);
              setMenu((m) => !m);
            }}
          >
            <Icon name="menu" />
            <Icon name="close" />
          </button>
        </header>

        {/* The phone menu: the same links as a panel under the header. */}
        <nav className="menu" id="menu" aria-label="Menu">
          <div className="mcol">
            <Link
              className="mp"
              href="/"
              aria-current={path === "/" ? "page" : undefined}
              onClick={closeMenu}
            >
              Home
            </Link>
            <button
              type="button"
              className={cx("mp mtg", inServices && "cur")}
              aria-expanded={msv}
              aria-controls="menu-svc"
              onClick={() => setMsv((v) => !v)}
            >
              Services
              <Icon name="down" />
            </button>
            <div className="msv" id="menu-svc" hidden={!msv}>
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
              <Link
                className="ms all"
                href="/services"
                aria-current={path === "/services" ? "page" : undefined}
                onClick={closeMenu}
              >
                All services
                <Arrow size={16} />
              </Link>
            </div>
            {after.map((p) => (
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
          <Link className="btn" href="/quote" data-quote="">
            Request a quote
            <Arrow />
          </Link>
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
