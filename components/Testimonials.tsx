import { CtaLink } from "@/components/CtaLink";
import { SectionHeading } from "@/components/SectionHeading";
import { TestimonialCard } from "@/components/TestimonialCard";

/**
 * OPEN ITEM — replace with attributed Google / Facebook / Yelp reviews before launch.
 * Themes below paraphrase real roofing-review sentiment from RUCA’s live site;
 * they are placeholders for gutter-cleaning social proof, not fabricated named quotes.
 */
const TESTIMONIALS = [
  {
    name: "[Customer name — confirm]",
    quote:
      "Showed up on time, cleaned everything thoroughly, and found a fascia issue I didn’t know about. Fixed the conversation in one visit — professional and stress-free.",
  },
  {
    name: "[Customer name — confirm]",
    quote:
      "We’ve trusted RUCA on roof work for years. Having the same crew clear our gutters — and actually look at the roof edge while they’re up there — made booking an easy yes.",
  },
  {
    name: "[Customer name — confirm]",
    quote:
      "Honest pricing, no surprises, and they explained what the overflow stains on our siding meant. Exactly the thorough, no-pressure experience we wanted.",
  },
];

export function Testimonials() {
  return (
    <section
      id="reviews"
      className="section-anchor bg-white py-16 sm:py-20"
      aria-labelledby="reviews-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="reviews-heading"
          eyebrow="Placeholder social proof"
          title="The same thorough, professional tone homeowners already describe"
          intro="These cards paraphrase themes from RUCA’s roofing reviews. Replace with real, attributable gutter or roofing reviews before publishing."
        />

        <ul className="mt-10 grid items-start gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <TestimonialCard
              key={`${item.name}-${index}`}
              name={item.name}
              quote={item.quote}
            />
          ))}
        </ul>

        <p className="mt-6 text-center text-xs text-muted">
          Placeholder content pending client-supplied Google / Facebook / Yelp reviews.
        </p>

        <div className="mt-8 text-center">
          <CtaLink
            href="#quote"
            location="testimonials"
            ctaType="form"
            className="btn-primary min-h-12"
          >
            Get that same straightforward service
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
