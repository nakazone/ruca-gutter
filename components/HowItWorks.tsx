import { CtaLink } from "@/components/CtaLink";
import { PhoneLink } from "@/components/PhoneLink";
import { SectionHeading } from "@/components/SectionHeading";
import { PROCESS_STEPS, SITE } from "@/lib/site";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="section-anchor bg-surface py-16 sm:py-20"
      aria-labelledby="process-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="process-heading"
          eyebrow="What’s included"
          title="How a RUCA gutter cleaning works"
          intro="A simple, thorough process — with the differentiator most gutter-only crews can’t match."
        />

        <ol className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {PROCESS_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-line bg-white p-6"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                {step.body}
              </p>
            </li>
          ))}
        </ol>

        <aside className="mx-auto mt-10 max-w-3xl rounded-2xl border border-brand/30 bg-brand/5 px-6 py-5 text-center">
          <p className="text-base font-semibold text-ink sm:text-lg">
            Because we’re roofers first, every gutter cleaning includes a trained eye on your
            roofline — most gutter-only companies can’t offer that.
          </p>
        </aside>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PhoneLink location="how_it_works" className="btn-primary min-h-12">
            Call {SITE.phoneDisplay}
          </PhoneLink>
          <CtaLink
            href="#quote"
            location="how_it_works"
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
