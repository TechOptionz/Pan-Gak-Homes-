"use client";

import Link from "next/link";
import { useState } from "react";
import { services, type ServiceSlug } from "@/content/services";
import { cx } from "@/lib/ui";
import { Arrow } from "./icons";
import { Pic, Tint } from "./Pic";

type Props = {
  /** The page this block sits on; the other five services are listed. */
  current: ServiceSlug;
  /** Show on the phone only (Repairs: desktop has its own switcher in the hero). */
  phoneOnly?: boolean;
  /** Add the standard gap beneath the block. */
  gap?: boolean;
};

/**
 * Move between services without the menu.
 * Desktop: a tinted photograph; hovering or focusing a name swaps the
 * photograph and shows that service's descriptor.
 * Phone: five ruled links on walnut, descriptor under each name.
 */
export function OtherServices({ current, phoneOnly, gap = true }: Props) {
  const others = services.filter((s) => s.slug !== current);
  const [at, setAt] = useState(0);

  return (
    <>
      <section className={cx("os dk", phoneOnly && "m-only")} aria-label="Other services">
        <div className="osbg" aria-hidden="true">
          {others.map((s, i) => (
            <div className={cx("lay", i === at && "on")} key={s.slug}>
              <Pic src={s.photo.src} alt="" pos={s.photo.pos} fill sizes="100vw" />
            </div>
          ))}
          <Tint o={0.7} />
        </div>
        <div className="g12 osg">
          <div className="osc">
            <div className="lb c-cp">Other services</div>
            <div className="osl">
              {others.map((s, i) => (
                <Link
                  key={s.slug}
                  className={cx("osn", i === at && "on")}
                  href={s.href}
                  onMouseEnter={() => setAt(i)}
                  onFocus={() => setAt(i)}
                >
                  <span>
                    <span className="se nm">{s.name}</span>
                    <span className="sm">{s.descriptor}</span>
                  </span>
                  <Arrow />
                </Link>
              ))}
            </div>
          </div>
          <div className="osds" aria-hidden="true">
            {others.map((s, i) => (
              <p className={cx("bl lay osd", i === at && "on")} key={s.slug}>
                {s.descriptor}
              </p>
            ))}
          </div>
        </div>
      </section>
      {gap ? <div className={cx("osgap", phoneOnly && "m-only")} /> : null}
    </>
  );
}
