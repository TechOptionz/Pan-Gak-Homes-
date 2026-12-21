/**
 * The six services: names, one-line descriptors and routes.
 * Used by the menu, footer, home tiles, services index, other-services block
 * and the quote form chips.
 */
export type ServiceSlug =
  | "custom-homes"
  | "home-renovations"
  | "decking"
  | "framing"
  | "repairs"
  | "finish-carpentry";

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** Short name shown in the navigation bar. */
  barName: string;
  descriptor: string;
  href: string;
  /** Photograph used when this service is shown in the other-services block. */
  photo: { src: string; pos: string };
};

export const services: Service[] = [
  {
    slug: "custom-homes",
    name: "Custom Homes",
    barName: "Custom Homes",
    descriptor: "New homes built from the drawings up",
    href: "/services/custom-homes",
    photo: { src: "p2", pos: "50% 38%" },
  },
  {
    slug: "home-renovations",
    name: "Home Renovations",
    barName: "Renovations",
    descriptor: "Existing homes reworked, extended and renewed",
    href: "/services/home-renovations",
    photo: { src: "p3", pos: "50% 60%" },
  },
  {
    slug: "decking",
    name: "Decking",
    barName: "Decking",
    descriptor: "Timber and composite decks, built on sound structure",
    href: "/services/decking",
    photo: { src: "p5", pos: "40% 35%" },
  },
  {
    slug: "framing",
    name: "Framing",
    barName: "Framing",
    descriptor: "Wall, floor and roof frames, straight and square",
    href: "/services/framing",
    photo: { src: "p4", pos: "50% 30%" },
  },
  {
    slug: "repairs",
    name: "Repairs",
    barName: "Repairs",
    descriptor: "Careful fixes to doors, floors, decks and timber",
    href: "/services/repairs",
    photo: { src: "p7", pos: "55% 55%" },
  },
  {
    slug: "finish-carpentry",
    name: "Finish Carpentry",
    barName: "Finish Carpentry",
    descriptor: "Doors, stairs, joinery and the details that are seen",
    href: "/services/finish-carpentry",
    photo: { src: "p6", pos: "50% 70%" },
  },
];

export const serviceBySlug = (slug: ServiceSlug): Service => {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
};

export const serviceByName = (name: string): Service | undefined =>
  services.find((x) => x.name === name);

/** Chips offered in step 1 of the quote form. */
export const quoteServiceOptions = [...services.map((s) => s.name), "Not sure yet"];
