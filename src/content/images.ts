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
  "hero-services": {
    src: "/images/exterior-02.jpg",
    alt: "Weathered timber-clad house in long grass below a hillside",
    pos: "48% 58%",
  },
  "hero-projects": {
    src: "/images/hero-projects.jpg",
    alt: "Timber-clad single-storey house with a wide timber deck at golden hour",
    pos: "50% 55%",
  },

  // Closing panels: two portrait frames (4:5) beside the closing heading
  "closing-about-1": {
    src: "/images/bench-01.jpg",
    alt: "Hands cutting a joint with a tenon saw at the bench",
    pos: "50% 50%",
  },
  "closing-about-2": {
    src: "/images/bench-02.jpg",
    alt: "Hand planes and chisels hung on a workshop wall",
    pos: "80% 50%",
  },
  "closing-services-1": {
    src: "/images/exterior-03.jpg",
    alt: "Timber house with two levels of deck on timber posts",
    pos: "55% 45%",
  },
  "closing-services-2": {
    src: "/images/exterior-05.jpg",
    alt: "Timber gable cabin with deck steps among autumn trees",
    pos: "50% 45%",
  },
  "closing-home-renovations-1": {
    src: "/images/detail-02.jpg",
    alt: "Routed finger pull in a timber drawer front, at close range",
  },
  "closing-home-renovations-2": {
    src: "/images/bench-03.jpg",
    alt: "Hand plane resting among wood shavings",
    pos: "65% 50%",
  },
  "closing-decking-1": {
    src: "/images/exterior-04.jpg",
    alt: "Timber-clad cabin with a lit lamp beside a vineyard at dusk",
    pos: "85% 60%",
  },
  "closing-decking-2": {
    src: "/images/exterior-01.jpg",
    alt: "Timber-clad gable house with a deck in evening light",
  },
  "closing-framing-1": {
    src: "/images/exterior-03.jpg",
    alt: "Timber house with two levels of deck on timber posts",
    pos: "30% 60%",
  },
  "closing-framing-2": {
    src: "/images/bench-02.jpg",
    alt: "Hand planes and chisels hung on a workshop wall",
    pos: "80% 50%",
  },
  "closing-finish-carpentry-1": {
    src: "/images/framing-02.jpg",
    alt: "A hand holding a tape measure along a length of framing timber",
    pos: "38% 50%",
  },
  "closing-finish-carpentry-2": {
    src: "/images/detail-02.jpg",
    alt: "Routed finger pull in a timber drawer front, at close range",
  },
  "closing-projects-1": {
    src: "/images/closing-projects-1.jpg",
    alt: "Oak staircase with a timber handrail beside a tall window",
  },
  "closing-projects-2": {
    src: "/images/closing-projects-2.jpg",
    alt: "Oak front door with a brass pull handle, set in vertical timber cladding",
  },

  // Decking, "How it is built": one frame per part, in the order of the list (4:3; 3:2 on phones)
  "decking-anatomy-1": {
    src: "/images/decking-anatomy-1.jpg",
    alt: "Galvanised post bracket set in a round concrete footing in bare soil",
    pos: "50% 40%",
  },
  "decking-anatomy-2": {
    src: "/images/decking-anatomy-2.jpg",
    alt: "Gloved hand holding a spirit level against a timber deck post in a galvanised bracket",
    pos: "50% 50%",
  },
  "decking-anatomy-3": {
    src: "/images/decking-anatomy-3.jpg",
    alt: "Timber bearer bolted to the top of a deck post through a galvanised bracket",
    pos: "50% 40%",
  },
  "decking-anatomy-4": {
    src: "/images/decking-anatomy-4.jpg",
    alt: "Timber deck joists running in parallel across the bearers, before boards are laid",
    pos: "50% 50%",
  },
  "decking-anatomy-5": {
    src: "/images/decking-anatomy-5.jpg",
    alt: "Hardwood decking boards half laid over the joists",
    pos: "50% 45%",
  },
  "decking-anatomy-6": {
    src: "/images/decking-anatomy-6.jpg",
    alt: "Stainless steel screws set in a straight line in hardwood decking boards",
    pos: "50% 55%",
  },

  // Framing, "Set out. Stand. Check.": one frame per step
  "framing-stages-1": {
    src: "/images/framing-stages-1.jpg",
    alt: "Hands snapping a blue chalk line on a concrete slab beside a set of drawings",
    pos: "50% 30%",
  },
  "framing-stages-2": {
    src: "/images/framing-stages-2.jpg",
    alt: "Timber wall frame stood and braced with diagonal props on a concrete slab",
    pos: "50% 45%",
  },
  "framing-stages-3": {
    src: "/images/framing-stages-3.jpg",
    alt: "Gloved hand holding a spirit level against a timber stud, the bubble centred",
    pos: "50% 40%",
  },

  // Contact: the wide frame at the foot of the page (21:9; 3:2 on phones)
  "contact-closing-1": {
    src: "/images/exterior-04.jpg",
    alt: "Timber-clad cabin with a lit lamp beside a vineyard at dusk",
    pos: "50% 45%",
  },
};
