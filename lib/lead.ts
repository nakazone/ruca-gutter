export const PREFERRED_CONTACT = ["call", "text", "email"] as const;
export type PreferredContact = (typeof PREFERRED_CONTACT)[number];

export const FORM_VARIANTS = ["hero", "section"] as const;
export type FormVariant = (typeof FORM_VARIANTS)[number];

export const STORY_COUNTS = ["1", "2", "3+"] as const;
export type StoryCount = (typeof STORY_COUNTS)[number];

export type LeadPayload = {
  formVariant: FormVariant;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  stories: string;
  preferredContact: PreferredContact;
  notes: string;
  pricingTierInterest: string;
  consent: boolean;
};

export type FieldErrors = Partial<Record<keyof LeadPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[\d\s()+.-]{10,20}$/;

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isOneOf<T extends readonly string[]>(
  value: string,
  options: T,
): value is T[number] {
  return (options as readonly string[]).includes(value);
}

export function emptyLead(formVariant: FormVariant): LeadPayload {
  return {
    formVariant,
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    stories: "",
    preferredContact: "call",
    notes: "",
    pricingTierInterest: "",
    consent: false,
  };
}

export function validateLead(
  input: unknown,
): { data: LeadPayload } | { errors: FieldErrors } {
  const raw =
    input && typeof input === "object" ? (input as Record<string, unknown>) : {};

  const formVariant: FormVariant = isOneOf(asString(raw.formVariant), FORM_VARIANTS)
    ? (asString(raw.formVariant) as FormVariant)
    : "section";

  const preferred = asString(raw.preferredContact);
  const data: LeadPayload = {
    formVariant,
    firstName: asString(raw.firstName),
    lastName: asString(raw.lastName),
    phone: asString(raw.phone),
    email: asString(raw.email),
    address: asString(raw.address),
    stories: asString(raw.stories),
    preferredContact: isOneOf(preferred, PREFERRED_CONTACT)
      ? preferred
      : "call",
    notes: asString(raw.notes),
    pricingTierInterest: asString(raw.pricingTierInterest),
    consent: raw.consent === true || raw.consent === "true" || raw.consent === "on",
  };

  const errors: FieldErrors = {};

  if (!data.firstName) errors.firstName = "Enter your first name.";
  if (!data.lastName) errors.lastName = "Enter your last name.";
  if (!data.phone) errors.phone = "Enter a phone number.";
  else if (!PHONE_RE.test(data.phone) || data.phone.replace(/\D/g, "").length < 10) {
    errors.phone = "Enter a valid 10-digit phone number.";
  }
  if (!data.email) errors.email = "Enter your email address.";
  else if (!EMAIL_RE.test(data.email)) errors.email = "Enter a valid email address.";

  if (formVariant === "section") {
    if (!data.stories || !isOneOf(data.stories, STORY_COUNTS)) {
      errors.stories = "Select how many stories.";
    }
  }

  if (!data.consent) {
    errors.consent = "Please confirm we may follow up by call, text, or email.";
  }

  if (Object.keys(errors).length > 0) return { errors };
  return { data };
}
