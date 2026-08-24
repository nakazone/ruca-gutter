import {
  BadgeCheck,
  Building2,
  HardHat,
  Home,
  Search,
  ShieldCheck,
  Siren,
  Users,
} from "lucide-react";
import { CtaLink } from "@/components/CtaLink";
import { PhoneLink } from "@/components/PhoneLink";
import { SectionHeading } from "@/components/SectionHeading";
import { SITE } from "@/lib/site";

const REASONS = [
  {
    icon: BadgeCheck,
    title: "30+ years combined experience",
    body: "A roofing team that knows Colorado weather — and what debris does to gutters and fascia over a season.",
  },
  {
    icon: HardHat,
    title: "Roofing expertise, not just gutters",
    body: "Every cleaning includes a trained eye on roof edge, flashing, and fascia — most gutter-only crews can’t offer that.",
  },
  {
    icon: Search,
    title: "Free inspection with every visit",
    body: "No upcharge for looking. If something’s wrong, you’ll see photos and get an honest recommendation.",
  },
  {
    icon: ShieldCheck,
    title: "Honest upfront pricing",
    body: "No hidden surprises or ladder-side upcharges. Exact quote confirmed before work begins.",
  },
  {
    icon: Building2,
    title: "Locally owned & operated",
    body: "About 10 years of established local reputation serving Lakewood, Aurora, Littleton, and the Denver metro.",
  },
  {
    icon: Users,
    title: "Homeowners, PMs, realtors & agents",
    body: "One trusted partner whether you own the home, manage the property, or represent the client.",
  },
  {
    icon: Home,
    title: "Fast scheduling",
    body: "Free, often same-day inspections and estimates so you’re not waiting weeks for a clogged-gutter fix.",
  },
  {
    icon: Siren,
    title: "Storm & hail follow-up",
    body: "Emergency availability for storm/hail-related gutter and downspout damage when waiting isn’t an option.",
  },
];

export function WhyChooseRuca() {
  return (
    <section
      id="why-ruca"
      className="section-anchor bg-surface py-16 sm:py-20"
      aria-labelledby="why-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="why-heading"
          eyebrow="Why choose RUCA"
          title="Gutter cleaning from the roofing company you already trust"
          intro="We’re launching focused gutter cleaning as a new service line — backed by the same standards that built our roofing reputation: codes followed, materials chosen carefully, and honest recommendations."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <li
              key={reason.title}
              className="rounded-2xl border border-line bg-white p-5"
            >
              <reason.icon className="h-6 w-6 text-brand-dark" aria-hidden="true" />
              <h3 className="mt-3 text-base font-bold text-ink">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{reason.body}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-sm text-muted">
          License #:{" "}
          <span className="font-medium text-ink">[Add license #]</span>
          <span className="block sm:inline sm:before:content-['_·_']">
            Confirm with the client before launch.
          </span>
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PhoneLink location="why_ruca" className="btn-primary min-h-12">
            Call {SITE.phoneDisplay}
          </PhoneLink>
          <CtaLink
            href="#quote"
            location="why_ruca"
            ctaType="form"
            className="btn-outline min-h-12"
          >
            Get My Free Quote
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
