"use client";

import type { MouseEventHandler, ReactNode } from "react";
import { trackCtaClick } from "@/lib/analytics";

type CtaLinkProps = {
  href: string;
  location: string;
  ctaType: string;
  className?: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function CtaLink({
  href,
  location,
  ctaType,
  className,
  children,
  onClick,
}: CtaLinkProps) {
  return (
    <a
      href={href}
      className={className}
      data-cta={ctaType}
      data-cta-location={location}
      onClick={(event) => {
        trackCtaClick(location, ctaType);
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
