import Image from "next/image";
import { Phone } from "lucide-react";
import { CtaLink } from "@/components/CtaLink";
import { PhoneLink } from "@/components/PhoneLink";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "#why-clogged", label: "Why it matters" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#quote", label: "Free quote" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-header/90 text-white shadow-md backdrop-blur-sm">
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-4">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2.5 rounded-sm"
          aria-label={`${SITE.name} — back to top`}
        >
          <Image
            src="/logo-white.png"
            alt=""
            width={106}
            height={83}
            className="h-10 w-auto"
            priority
          />
          <span className="truncate text-sm font-medium leading-tight sm:text-base">
            {SITE.name}
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Page sections">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-white/85 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <PhoneLink
            location="header"
            className="inline-flex items-center gap-2 rounded-full px-2 py-2 text-sm font-medium text-white hover:text-brand-light sm:px-3"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{SITE.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </PhoneLink>
          <CtaLink
            href="#quote"
            location="header"
            ctaType="form"
            className="btn-primary hidden px-4 py-2 text-sm md:inline-flex"
          >
            Get a Free Quote
          </CtaLink>
        </div>
      </div>
    </header>
  );
}
