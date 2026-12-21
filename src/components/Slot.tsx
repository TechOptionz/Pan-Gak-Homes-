import type { CSSProperties } from "react";
import { images } from "@/content/images";
import { cx } from "@/lib/ui";
import { Pic, type PicProps } from "./Pic";

type Props = Omit<PicProps, "src" | "alt"> & {
  /** The slot's name in src/content/images.ts, e.g. "closing-about-1". */
  name: string;
};

/**
 * A place for a photograph that may not exist yet. Shows the image registered
 * under `name` in src/content/images.ts, or a marked placeholder frame of the
 * same shape until one is added. Takes the same sizing and crop props as <Pic>.
 */
export function Slot({ name, ...pic }: Props) {
  const image = images[name];
  if (image) {
    return (
      <Pic
        {...pic}
        src={image.src}
        alt={image.alt}
        pos={image.pos ?? pic.pos}
        zoom={image.zoom ?? pic.zoom}
      />
    );
  }

  const vars: Record<string, string> = {};
  if (pic.ratio) vars["--ar"] = pic.ratio.replace("/", " / ");
  if (pic.mRatio) vars["--arm"] = pic.mRatio.replace("/", " / ");

  return (
    <div
      className={cx("im ph", pic.fill && "fill", pic.className)}
      style={vars as CSSProperties}
      data-slot={name}
      {...(pic.reveal ? { "data-im": "" } : {})}
    >
      <div className="imz">
        <div className="phx">
          <span className="lb">[Photograph]</span>
          <span className="phn">{name}</span>
        </div>
      </div>
    </div>
  );
}
