import { Check } from "lucide-react";
import { CtaLink } from "@/components/CtaLink";
import { SectionHeading } from "@/components/SectionHeading";
import { PRICING_TIERS } from "@/lib/site";

export function Pricing() {
  return (
    <section
      id="pricing"
      className="section-anchor bg-white py-16 sm:py-20"
      aria-labelledby="pricing-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="pricing-heading"
          eyebrow="Simple packages"
          title="Gutter cleaning priced by home size"
          intro="Exact pricing depends on gutter length, roof pitch, and accessibility — confirmed with a free on-site or photo-based quote, no surprises."
        />

        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-muted">
          {/* OPEN ITEM — replace placeholders with RUCA’s confirmed rates before launch.
              Denver-metro reference (2026, public market data only): ~$100–$250 average visit,
              or ~$0.70–$2.00 / linear foot; not RUCA’s actual pricing. */}
          Prices below are placeholders pending client confirmation.
        </p>

        <ul className="mt-10 grid gap-5 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <li
              key={tier.id}
              className={`flex flex-col rounded-2xl border p-6 ${
                "highlighted" in tier && tier.highlighted
                  ? "border-brand bg-brand/5 shadow-cta"
                  : "border-line bg-surface"
              }`}
            >
              {"highlighted" in tier && tier.highlighted ? (
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-dark">
                  Most common
                </p>
              ) : (
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Package
                </p>
              )}
              <h3 className="mt-2 text-xl font-bold text-ink">{tier.label}</h3>
              <p className="mt-2 text-2xl font-bold text-brand-dark">{tier.price}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{tier.blurb}</p>
              <ul className="mt-5 flex-1 space-y-2">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-ink">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <CtaLink
                href="#quote"
                location={`pricing_${tier.id}`}
                ctaType="pricing_tier"
                className={`mt-6 min-h-12 ${
                  "highlighted" in tier && tier.highlighted
                    ? "btn-primary"
                    : "btn-outline"
                }`}
              >
                Get quote — {tier.label}
              </CtaLink>
            </li>
          ))}
        </ul>

        <aside className="mx-auto mt-10 max-w-3xl rounded-2xl border border-line bg-surface px-6 py-5 text-center">
          <p className="text-base font-semibold text-ink">
            Ask about our Spring + Fall Maintenance Plan and save{" "}
            <span className="text-brand-dark">[XX]%</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            {/* OPEN ITEM — confirm recurring-plan discount with the client */}
            Recurring 2–3×/year plans are common in the Denver market (often ~10–20% off
            one-offs). Confirm RUCA’s plan and discount before publishing.
          </p>
        </aside>
      </div>
    </section>
  );
}
