import Image from "next/image";
import Link from "next/link";
import { mailHref, site, telHref } from "@/config/site";
import { services } from "@/content/services";
import { Arrow } from "./icons";

/**
 * The footer on every page: the full logo, "Start a project", three link
 * groups, and the oversized wordmark that rises from a mask as the footer
 * comes into view.
 */
export function Footer() {
  return (
    <footer className="ft dk">
      <div className="fgrid">
        <div className="fbig">
          {/* The lockup (monogram, name and strapline) is 1565 x 761. Declared at its
              largest displayed size so a small file is requested; CSS sets the height. */}
          <Link className="flogo" href="/" aria-label="PAN GAK HOME, homepage">
            <Image src="/images/logo-iv-lockup.png" alt="PAN GAK HOME" width={214} height={104} />
          </Link>
          <Link className="big se h1" href="/quote" data-quote="">
            <span>Start a project</span>
            <Arrow size={40} />
          </Link>
        </div>

        <div className="fsv">
          <div className="lb c-cp fhd">Services</div>
          {services.map((s) => (
            <Link key={s.slug} className="fl" href={s.href}>
              {s.name}
            </Link>
          ))}
        </div>

        <div className="fco">
          <div className="lb c-cp fhd">Company</div>
          <Link className="fl" href="/about">
            About
          </Link>
          <Link className="fl" href="/projects">
            Projects
          </Link>
          <Link className="fl" href="/contact">
            Contact
          </Link>
          <Link className="fl" href="/quote">
            Request a quote
          </Link>
        </div>

        <div className="fct">
          <div className="lb c-cp fhd">Contact</div>
          <div className="fc2">
            <a className="fl" href={telHref}>
              {site.phone}
            </a>
            <a className="fl" href={mailHref}>
              {site.email}
            </a>
            <Link className="fl" href="/contact">
              {site.serviceArea}
            </Link>
            <Link className="fl" href="/contact">
              {site.hours}
            </Link>
          </div>
        </div>
      </div>

      <div className="fend">
        <div className="hr" />
        {/* Decorative: the brand name is in the legal line below. */}
        <div className="wm" data-im aria-hidden="true">
          <Image
            src="/images/logo-iv-word.png"
            alt=""
            width={1505}
            height={124}
            sizes="100vw"
          />
        </div>
        <div className="lg sm">
          <div>© {site.name}</div>
          <div className="lgl">
            {/* Privacy and Terms pages were not part of the design; see README notes. */}
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
