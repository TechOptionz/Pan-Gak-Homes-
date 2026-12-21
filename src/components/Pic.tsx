import Image from "next/image";
import type { CSSProperties } from "react";
import { cx } from "@/lib/ui";

/**
 * The nine stand-in photographs. Replace the files in /public/images (same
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
  p8: { file: "/images/p8.jpg", alt: "Dovetail joint at close range" },
  p9: { file: "/images/p9.jpg", alt: "Turned oak newel post and handrail" },
} as const;

export type PhotoId = keyof typeof photos;

export type PicProps = {
  /** A photograph id (p1 to p9) or a path under /public. */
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
