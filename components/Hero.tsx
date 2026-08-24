import Image from "next/image";
import { Phone } from "lucide-react";
import { CtaLink } from "@/components/CtaLink";
import { QuoteForm } from "@/components/LeadForm";
import { PhoneLink } from "@/components/PhoneLink";
import { TrustStrip } from "@/components/TrustStrip";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section
      className="relative isolate flex min-h-dvh flex-col text-white"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* OPEN ITEM — replace with client-supplied gutter / roofline photography */}
        <Image
          src="/images/hero-gutters.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-header" />
      </div>

      <div className="container-page grid flex-1 items-center gap-6 pb-6 pt-[calc(var(--header-h)+1rem)] lg:grid-cols-[minmax(0,1fr)_minmax(22rem,26rem)] lg:gap-8 lg:pb-8">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-light sm:text-sm">
            Professional gutter cleaning · {SITE.serviceAreaLabel}
          </p>
          <h1
            id="hero-heading"
            className="mt-3 text-balance text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.4rem]"
          >
            Clean, flowing gutters — done right by the roofing pros you already trust.
          </h1>
          <p className="mt-3 text-pretty text-base leading-relaxed text-white/90">
            Denver’s gutters fill fast with cottonwood fluff, pine needles, fall leaves, and
            hail grit. RUCA clears them thoroughly in Lakewood, Aurora, Littleton, and nearby —
            and every visit includes a trained eye on your roof edge and fascia.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <PhoneLink location="hero" className="btn-primary min-h-11 px-5">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {SITE.phoneDisplay}
            </PhoneLink>
            <CtaLink
              href="#quote"
              location="hero"
              ctaType="form"
              className="btn-secondary min-h-11 px-5"
            >
              Get My Free Quote
            </CtaLink>
          </div>
          <p className="mt-3 text-sm text-white/75">
            From the roofing experts you already trust — launching focused gutter cleaning for
            Denver-metro homeowners.
          </p>
        </div>

        <div id="quote" className="section-anchor w-full">
          <QuoteForm variant="hero" location="hero_form" />
        </div>
      </div>

      <TrustStrip />
    </section>
  );
}
