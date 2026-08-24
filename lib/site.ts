/**
 * Single source of truth for business details, CTAs, and copy.
 * Update phone, service area, and pricing placeholders here — components read from this file.
 *
 * OPEN ITEMS for the client before launch:
 * - Physical mailing address + confirmed business email
 * - License / registration number
 * - Official SVG logo + confirmation of brand hex values
 * - Confirmed gutter cleaning prices (placeholders below are not RUCA’s rates)
 * - Whether gutter guards / repairs are offered as upsells
 * - Whether the 10-year workmanship guarantee applies to gutter work (do not imply it does)
 * - Attributed Google / Facebook / Yelp reviews + real gutter photos
 */

function resolveSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");

  const vercelHost = (
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    ""
  ).trim();
  if (vercelHost) {
    return vercelHost.startsWith("http")
      ? vercelHost.replace(/\/$/, "")
      : `https://${vercelHost}`;
  }

  return "https://www.rucaconsulting.com";
}

export const SITE = {
  name: "RUCA Consulting & Construction",
  shortName: "RUCA",
  tagline:
    "One of the essential things in life is a roof over your head — so make it perfect.",
  phoneDisplay: "(720) 927-6697",
  /**
   * Swap NEXT_PUBLIC_PHONE_HREF for a CallRail (or similar) tracking number
   * without changing any component code.
   */
  phoneHref: process.env.NEXT_PUBLIC_PHONE_HREF?.trim() || "tel:+17209276697",
  url: resolveSiteUrl(),
  existingSite: "https://www.rucaconsulting.com/",
  serviceAreaLabel: "Lakewood, Aurora, Littleton & the Denver metro",
  surroundingLabel: "across the Denver metro",
  experienceYears: 30,
  reputationYears: 10,
  workmanshipGuaranteeYears: 10,
  responsePromise: "within one business day — often the same day",
  cleaningFrequency: "2–3 times per year",
  social: {
    facebook: "https://www.facebook.com/rucaconsulting",
    instagram: "https://www.instagram.com/rucaconsulting/",
  },
  legal: {
    terms: "https://www.rucaconsulting.com/terms-and-conditions/",
    privacy: "https://www.rucaconsulting.com/privacy-policy/",
  },
  /** OPEN ITEM — confirm before adding to footer or schema. */
  address: {
    street: "",
    city: "",
    region: "CO",
    postalCode: "",
    country: "US",
  },
  email: "contact@rucaconsulting.com",
  /** OPEN ITEM — e.g. [Add license #] */
  license: "",
} as const;

/** Core cities called out in marketing + local SEO. */
export const SERVICE_CITIES = [
  "Lakewood",
  "Aurora",
  "Littleton",
  "Denver",
  "Arvada",
  "Westminster",
  "Thornton",
  "Centennial",
  "Englewood",
  "Highlands Ranch",
  "Parker",
  "Castle Rock",
  "Golden",
  "Wheat Ridge",
  "Boulder",
  "Broomfield",
  "Commerce City",
  "Greenwood Village",
  "Northglenn",
  "Brighton",
  "Lone Tree",
  "Castle Pines",
  "Edgewater",
  "Sheridan",
  "Ken Caryl",
  "Columbine",
  "Evergreen",
  "Conifer",
  "Morrison",
] as const;

export const TRUST_ITEMS = [
  "30+ Years Combined Roofing Experience",
  "Free Inspection With Every Cleaning",
  "We Check Your Roof & Fascia Too",
  "Locally Owned & Operated",
] as const;

export const PROCESS_STEPS = [
  {
    title: "Free quote & scheduling",
    body: "Call or request a quote. We’ll confirm scope from photos or a quick on-site look — often the same day — with honest, upfront pricing and no surprises.",
  },
  {
    title: "Full gutter & downspout debris removal",
    body: "We clear cottonwood fluff, pine needles, leaves, hail grit, and shingle granules from gutters and valleys, then haul the debris away.",
  },
  {
    title: "Flush-test every downspout",
    body: "We flush each downspout to confirm free water flow so meltwater and rain leave the roofline instead of backing up into ice dams.",
  },
  {
    title: "Roof-edge, flashing & fascia check",
    body: "Because we’re roofers first, every cleaning includes a trained visual inspection of the roof edge, flashing, and fascia — with photos and honest recommendations if repairs are needed.",
  },
] as const;

/** OPEN ITEM — replace $XXX with RUCA’s confirmed package prices before publish. */
export const PRICING_TIERS = [
  {
    id: "single-story",
    label: "Single-Story Home",
    price: "starting at $[XXX]",
    blurb: "Typical one-story homes with standard gutter access.",
    features: [
      "Full debris removal",
      "Downspout flush-test",
      "Roof-edge & fascia visual check",
      "Debris hauled away",
    ],
  },
  {
    id: "two-story",
    label: "Two-Story Home",
    price: "starting at $[XXX]",
    blurb: "Most Denver-metro two-story homes; pitch and access affect final quote.",
    features: [
      "Everything in Single-Story",
      "Safer multi-story access",
      "Photos of any issues found",
      "Honest repair recommendations",
    ],
    highlighted: true,
  },
  {
    id: "three-story",
    label: "Three-Story / Complex Roofline",
    price: "starting at $[XXX]",
    blurb: "Steeper pitches, hard-to-reach runs, and complex valleys.",
    features: [
      "Everything in Two-Story",
      "Complex valley cleaning",
      "Extra time for hard-to-reach sections",
      "Same trained roofing eye on every visit",
    ],
  },
] as const;

export const WARNING_SIGNS = [
  {
    title: "Water sheeting over the edge",
    body: "Rain cascading over the gutter lip instead of into the trough is a classic clog.",
  },
  {
    title: "Plants or weeds in the trough",
    body: "Anything growing in the gutter means soil and debris have been sitting there too long.",
  },
  {
    title: "Sagging or pulling away",
    body: "Heavy debris and ice can bend gutters or tear fasteners out of the fascia.",
  },
  {
    title: "Birds or pests nesting",
    body: "Clogged gutters make easy nesting spots — and block water flow even more.",
  },
  {
    title: "Streaking down the siding",
    body: "Dirty water overflowing stains siding and points to chronic overflow.",
  },
] as const;

export const FAQS: { question: string; answer: string }[] = [
  {
    question: "How often should I get my gutters cleaned in Denver?",
    answer:
      "Most Front Range homes need cleaning 2–3 times a year — spring and fall at minimum, plus a check after major hailstorms. Homes with gutter guards can often stretch to every 1–2 years. Cottonwood fluff, pine needles, fall leaves, and hail grit all load Denver gutters faster than many homeowners expect.",
  },
  {
    question: "Is the quote really free?",
    answer:
      "Yes. Quotes and inspections tied to gutter cleaning are free. We’ll confirm pricing from photos or an on-site look — no obligation, no hidden fees.",
  },
  {
    question: "Do you check anything besides the gutters?",
    answer:
      "Yes. Because RUCA is a licensed roofing company — not just a gutter crew — every cleaning includes a visual check of the roof edge, flashing, and fascia. Most gutter-only companies can’t offer that trained eye.",
  },
  {
    question: "What if you find damage during the cleaning?",
    answer:
      "We’ll show you photos and give you an honest, no-pressure estimate. No upselling. If something needs repair, you’ll know exactly what and why — and you decide next steps.",
  },
  {
    question: "Do you offer gutter guards or repairs?",
    answer:
      "[Confirm with client — yes/no and scope]. Ask us when you book; if we don’t handle a specific upsell in-house, we’ll tell you straight and won’t invent a sale.",
  },
  {
    question: "Does the 10-year workmanship guarantee cover gutter cleaning?",
    answer:
      "RUCA’s 10-year workmanship guarantee applies to roofing work. For gutter cleaning, we’re committed to satisfaction-guaranteed service — [confirm with client whether any separate guarantee language applies to gutter cleaning].",
  },
  {
    question: "Which areas does RUCA serve for gutter cleaning?",
    answer:
      "We serve Lakewood, Aurora, Littleton, and surrounding Denver-metro communities across the Front Range. If you’re nearby and don’t see your city listed, call — we likely still cover your neighborhood.",
  },
  {
    question: "Who do you work with?",
    answer:
      "Homeowners, property managers, realtors, and insurance agents. If you need clean, flowing gutters — and a roofing pro’s eye on the roofline — we can help.",
  },
];
