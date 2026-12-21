/**
 * Image slots.
 *
 * Every <Slot name="…"> on the site looks its name up here. While a name is
 * missing or set to null, the slot shows a marked placeholder frame with its
 * name printed on it, so each empty frame on the site tells you which line
 * below to fill. To fill
 * one, put the file in /public/images and add an entry:
 *
 *   "closing-about-1": { src: "/images/my-photo.jpg", alt: "What the photograph shows" },
 *
 * Optional: `pos` (crop focus, e.g. "50% 30%") and `zoom` (e.g. 1.2).
 * The frame's shape is set where the slot is used, so any photograph fits.
 */
export type SlotImage = {
  src: string;
  alt: string;
  pos?: string;
  zoom?: number;
};

export const images: Record<string, SlotImage | null> = {
  // Heroes (the wide frame under the page heading)
  "hero-services": null,
  "hero-projects": null,

  // Closing panels: two portrait frames (4:5) beside the closing heading
  "closing-about-1": null,
  "closing-about-2": null,
  "closing-services-1": null,
  "closing-services-2": null,
  "closing-home-renovations-1": null,
  "closing-home-renovations-2": null,
  "closing-decking-1": null,
  "closing-decking-2": null,
  "closing-framing-1": null,
  "closing-framing-2": null,
  "closing-finish-carpentry-1": null,
  "closing-finish-carpentry-2": null,
  "closing-projects-1": null,
  "closing-projects-2": null,

  // Decking, "How it is built": one frame per part, in the order of the list (4:3; 3:2 on phones)
  "decking-anatomy-1": null,
  "decking-anatomy-2": null,
  "decking-anatomy-3": null,
  "decking-anatomy-4": null,
  "decking-anatomy-5": null,
  "decking-anatomy-6": null,

  // Framing, "Set out. Stand. Check.": one frame per step
  "framing-stages-1": null,
  "framing-stages-2": null,
  "framing-stages-3": null,

  // Contact: the wide frame at the foot of the page (21:9; 3:2 on phones)
  "contact-closing-1": null,
};
