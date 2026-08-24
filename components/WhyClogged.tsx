import {
  Droplets,
  Flower2,
  Bug,
  Paintbrush,
  TriangleAlert,
} from "lucide-react";
import { CtaLink } from "@/components/CtaLink";
import { PhoneLink } from "@/components/PhoneLink";
import { SectionHeading } from "@/components/SectionHeading";
import { SITE, WARNING_SIGNS } from "@/lib/site";

const ICONS = [Droplets, Flower2, TriangleAlert, Bug, Paintbrush];

export function WhyClogged() {
  return (
    <section
      id="why-clogged"
      className="section-anchor bg-white py-16 sm:py-20"
      aria-labelledby="why-clogged-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="why-clogged-heading"
          eyebrow="Colorado winters don’t forgive clogged gutters"
          title="Why clogged gutters are a big deal on the Front Range"
          intro="Debris traps snowmelt. Meltwater refreezes overnight into ice dams. Ice dams lift and crack shingles, bend gutters off the fascia, rot fascia boards, and — worst of all — force water under the roofline into ceilings, insulation, and walls."
        />

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h3 className="text-lg font-bold text-ink">The ice-dam chain reaction</h3>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            <li>
              <strong className="text-ink">1. Debris builds up</strong> — cottonwood fluff in
              spring, pine needles year-round, fall leaves, plus grit and shingle granules from
              Colorado hail.
            </li>
            <li>
              <strong className="text-ink">2. Meltwater gets trapped</strong> — clogged troughs
              and downspouts can’t drain overnight thaw.
            </li>
            <li>
              <strong className="text-ink">3. Ice dams form</strong> — refrozen water lifts
              shingles, tears gutters, and drives moisture into the home.
            </li>
            <li>
              <strong className="text-ink">4. Interior &amp; foundation risk</strong> — stains,
              drywall damage, mold risk, and pooling near the foundation from overflow.
            </li>
          </ol>
          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
            Most Denver-area homes need cleaning{" "}
            <strong className="text-ink">{SITE.cleaningFrequency}</strong> (spring and fall at
            minimum, plus a post-hail check). Homes with gutter guards can often stretch to every
            1–2 years.
          </p>
        </div>

        <h3 className="mt-12 text-center text-xl font-bold text-ink">
          Warning signs you shouldn’t ignore
        </h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WARNING_SIGNS.map((sign, index) => {
            const Icon = ICONS[index] ?? TriangleAlert;
            return (
              <li
                key={sign.title}
                className="rounded-2xl border border-line bg-surface p-5"
              >
                <Icon className="h-6 w-6 text-brand-dark" aria-hidden="true" />
                <h4 className="mt-3 text-base font-bold text-ink">{sign.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{sign.body}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <p className="w-full text-base font-medium text-ink sm:mr-2 sm:w-auto">
            Don’t wait for the damage — book your cleaning before the next storm.
          </p>
          <PhoneLink location="why_clogged" className="btn-primary min-h-12">
            Call {SITE.phoneDisplay}
          </PhoneLink>
          <CtaLink
            href="#quote"
            location="why_clogged"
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
