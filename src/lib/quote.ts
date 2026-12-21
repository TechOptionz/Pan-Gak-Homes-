/* Quote request: shape and validation, shared by the client form and the
   server action so both apply the same rules. */

export type QuoteRequest = {
  services: string[];
  propertyType: string;
  location: string;
  timing: string;
  description: string;
  name: string;
  email: string;
  phone: string;
  preferredContact: string;
  bestTime: string;
  files: { name: string; size: number; type: string }[];
};

export type QuoteField = "services" | "name" | "email" | "phone";
export type QuoteErrors = Partial<Record<QuoteField, string>>;

export const emptyQuote: QuoteRequest = {
  services: [],
  propertyType: "",
  location: "",
  timing: "",
  description: "",
  name: "",
  email: "",
  phone: "",
  preferredContact: "",
  bestTime: "",
  files: [],
};

/* Error copy is from brief/03_WEBSITE_CONTENT.md (QUOTE-04). */
const MESSAGES: Record<QuoteField, string> = {
  services: "Choose at least one service, or “Not sure yet”.",
  name: "Enter your full name.",
  email: "Enter an email address, like name@example.com.",
  phone: "Enter a phone number we can reach you on.",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateField(field: QuoteField, data: QuoteRequest): string | undefined {
  switch (field) {
    case "services":
      return data.services.length ? undefined : MESSAGES.services;
    case "name":
      return data.name.trim() ? undefined : MESSAGES.name;
    case "email":
      return EMAIL.test(data.email.trim()) ? undefined : MESSAGES.email;
    case "phone":
      return data.phone.replace(/\D/g, "").length >= 6 ? undefined : MESSAGES.phone;
  }
}

export function validateQuote(data: QuoteRequest): QuoteErrors {
  const errors: QuoteErrors = {};
  (["services", "name", "email", "phone"] as const).forEach((f) => {
    const msg = validateField(f, data);
    if (msg) errors[f] = msg;
  });
  return errors;
}

/** Which step of the form a field lives on. */
export const fieldStep: Record<QuoteField, 1 | 2 | 3> = {
  services: 1,
  name: 3,
  email: 3,
  phone: 3,
};

/* Choices offered by the form (brief/03_WEBSITE_CONTENT.md, QUOTE-03 and -04). */
export const propertyTypes = ["House", "Apartment or unit", "Commercial", "Other"];
export const timings = ["As soon as possible", "Within 3 months", "3–6 months", "Planning ahead"];
export const contactPrefs = ["Phone", "Email"];
export const bestTimes = ["Morning", "Afternoon", "Evening"];
