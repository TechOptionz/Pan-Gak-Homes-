/**
 * Site-wide details.
 *
 * The four square-bracket values are real gaps the client still has to fill.
 * Replace them here and they change everywhere: menu, footer, contact page,
 * repairs page and the quote confirmation.
 *
 * `phoneHref` and `emailHref` are the link targets. Leave them empty until the
 * real values are known; the links then render as `tel:` and `mailto:` with no
 * number or address, exactly as in the design.
 */
export const site = {
  name: "PAN GAK HOME",
  tagline: "Carpentry and Construction",

  phone: "[PHONE]",
  email: "[EMAIL]",
  serviceArea: "[SERVICE AREA]",
  hours: "[HOURS]",

  /** Digits only, with country code, e.g. "+61400000000". */
  phoneHref: "",
  /** The address itself, e.g. "hello@example.com". */
  emailHref: "",

  /** Used for metadataBase. Set to the production origin before launch. */
  url: "http://localhost:3000",
} as const;

export const telHref = `tel:${site.phoneHref}`;
export const mailHref = `mailto:${site.emailHref}`;
