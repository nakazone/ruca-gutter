import { MapPin } from "lucide-react";
import { CtaLink } from "@/components/CtaLink";
import { SectionHeading } from "@/components/SectionHeading";
import { SERVICE_CITIES, SITE } from "@/lib/site";

export function ServiceArea() {
  return (
    <section
      id="service-area"
      className="section-anchor bg-header py-16 text-white sm:py-20"
      aria-labelledby="area-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="area-heading"
          tone="dark"
          eyebrow="Denver metro gutter cleaning"
          title="Serving Lakewood, Aurora, Littleton & surrounding communities"
          intro={
            <>
              Front Range homes take a beating from seasonal debris and hail. If you’re in{" "}
              {SITE.serviceAreaLabel}, clogged gutters aren’t a minor chore — they’re a winter
              risk. RUCA brings the same local roofing crew homeowners already trust for storm
              work.
            </>
          }
        />

        <ul className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {SERVICE_CITIES.map((city) => (
            <li key={city}>
              <a
                href="#quote"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white/90 transition hover:border-brand-light/40 hover:bg-white/10 hover:text-white"
              >
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 text-brand-light"
                  aria-hidden="true"
                />
                {city}, CO
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-sm text-white/70">
          Don’t see your city? We still likely serve your neighborhood —{" "}
          <a
            href="#quote"
            className="font-medium text-brand-light underline-offset-2 hover:underline"
          >
            request a free quote
          </a>
          .
        </p>

        <div className="mt-8 text-center">
          <CtaLink
            href="#quote"
            location="service_area"
            ctaType="form"
            className="btn-primary min-h-12"
          >
            Get a free quote near you
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
