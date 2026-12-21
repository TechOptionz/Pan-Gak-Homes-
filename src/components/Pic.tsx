import Image from "next/image";
import type { CSSProperties } from "react";
import { cx } from "@/lib/ui";

/**
 * The stand-in photographs. Replace the files in /public/images (same
 * names) or point `src` at new entries here before go-live.
 */
export const photos = {
  p1: { file: "/images/p1.jpg", alt: "Timber-clad gable house among trees" },
  p2: { file: "/images/p2.jpg", alt: "Modern gable house with timber shutters" },
  p3: { file: "/images/p3.jpg", alt: "Kitchen with timber beams and a timber island top" },
  p4: { file: "/images/p4.jpg", alt: "Timber wall frame standing against the sky" },
  p5: { file: "/images/p5.jpg", alt: "Timber deck boards in raking light" },
  p6: { file: "/images/p6.jpg", alt: "Oak staircase and balustrade" },
  p7: { file: "/images/p7.jpg", alt: "Hands planing a length of timber at the bench" },
  p9: { file: "/images/p9.jpg", alt: "Turned oak newel post and handrail" },

  // Stock stand-ins added later. Sources and credits: stock-originals/credits.csv.
  // A photograph may appear on several pages, but never twice on the same page.
  "exterior-01": {
    file: "/images/exterior-01.jpg",
    alt: "Timber-clad gable house with a deck in evening light",
  },
  "exterior-02": {
    file: "/images/exterior-02.jpg",
    alt: "Weathered timber-clad house in long grass below a hillside",
  },
  "exterior-03": {
    file: "/images/exterior-03.jpg",
    alt: "Timber house with two levels of deck on timber posts",
  },
  "exterior-04": {
    file: "/images/exterior-04.jpg",
    alt: "Timber-clad cabin with a lit lamp beside a vineyard at dusk",
  },
  "exterior-05": {
    file: "/images/exterior-05.jpg",
    alt: "Timber gable cabin with deck steps among autumn trees",
  },
  "decking-01": {
    file: "/images/decking-01.jpg",
    alt: "Timber deck boards running beside a timber-clad wall at dusk",
  },
  "framing-01": { file: "/images/framing-01.jpg", alt: "Timber roof trusses against a blue sky" },
  "framing-02": {
    file: "/images/framing-02.jpg",
    alt: "A hand holding a tape measure along a length of framing timber",
  },
  "detail-01": {
    file: "/images/detail-01.jpg",
    alt: "Curved timber-veneer cabinet and wall panelling beside a stone splashback",
  },
  "detail-02": {
    file: "/images/detail-02.jpg",
    alt: "Routed finger pull in a timber drawer front, at close range",
  },
  "bench-01": {
    file: "/images/bench-01.jpg",
    alt: "Hands cutting a joint with a tenon saw at the bench",
  },
  "bench-02": {
    file: "/images/bench-02.jpg",
    alt: "Hand planes and chisels hung on a workshop wall",
  },
  "bench-03": { file: "/images/bench-03.jpg", alt: "Hand plane resting among wood shavings" },

  // Also used by image slots (src/content/images.ts), under their slot names.
  "oak-stair": {
    file: "/images/closing-projects-1.jpg",
    alt: "Oak staircase with a timber handrail beside a tall window",
  },
  "oak-door": {
    file: "/images/closing-projects-2.jpg",
    alt: "Oak front door with a brass pull handle, set in vertical timber cladding",
  },
  "deck-house": {
    file: "/images/hero-projects.jpg",
    alt: "Timber-clad single-storey house with a wide timber deck at golden hour",
  },
} as const;

export type PhotoId = keyof typeof photos;

export type PicProps = {
  /** A photograph id from the list above (e.g. "p1", "exterior-01") or a path under /public. */
  src: PhotoId | (string & {});
  /** Defaults to the photograph's standard description. Pass "" when decorative. */
  alt?: string;
  /** Aspect ratio of the frame, e.g. "4/5". Omit when the frame is sized by its parent. */
  ratio?: string;
  /** Crop: object-position, e.g. "50% 30%". */
  pos?: string;
  /** Crop: scale applied around `pos`. */
  zoom?: number;
  /** Phone overrides (below 900px). Fall back to the desktop values. */
  mRatio?: string;
  mPos?: string;
  mZoom?: number;
  /** Fill the nearest positioned ancestor instead of taking a ratio. */
  fill?: boolean;
  /** Reveal with a mask wipe when the frame scrolls into view. */
  reveal?: boolean;
  /** `sizes` for next/image. Defaults to full width on phones, half on desktop. */
  sizes?: string;
  /** First-screen image: load eagerly and at high priority. */
  priority?: boolean;
  className?: string;
};

/**
 * A photograph in a fixed frame. The crop is carried by CSS variables so the
 * same file can be reused with different crops, and so the phone crop can
 * differ from the desktop one without a second element.
 */
export function Pic({
  src,
  alt,
  ratio,
  pos,
  zoom,
  mRatio,
  mPos,
  mZoom,
  fill,
  reveal,
  sizes = "(min-width: 900px) 50vw, 100vw",
  priority,
  className,
}: PicProps) {
  const known = src in photos ? photos[src as PhotoId] : null;
  const file = known ? known.file : src;
  const text = alt ?? known?.alt ?? "";

  const vars: Record<string, string | number> = {};
  if (ratio) vars["--ar"] = ratio.replace("/", " / ");
  if (mRatio) vars["--arm"] = mRatio.replace("/", " / ");
  if (pos) vars["--op"] = pos;
  if (mPos) vars["--opm"] = mPos;
  if (zoom) vars["--z"] = zoom;
  if (mZoom) vars["--zm"] = mZoom;

  return (
    <div
      className={cx("im", fill && "fill", className)}
      style={vars as CSSProperties}
      {...(reveal ? { "data-im": "" } : {})}
    >
      <div className="imz">
        <Image
          src={file}
          alt={text}
          fill
          sizes={sizes}
          {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
        />
      </div>
    </div>
  );
}

/** The walnut tint laid over a photograph. Place it directly after <Pic>. */
export function Tint({ o }: { o: number }) {
  return <div className="tn" style={{ opacity: o }} />;
}
