import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-sans",
});

const title =
  "Gutter Cleaning in Lakewood, Aurora & Littleton, CO | RUCA Consulting";
const description =
  "Professional gutter cleaning from RUCA Consulting & Construction — the roofing pros you already trust. Free quotes in Lakewood, Aurora, Littleton, and the Denver metro. Every cleaning includes a roof-edge and fascia check. Call (720) 927-6697.";

function metadataBase() {
  try {
    return new URL(SITE.url);
  } catch {
    return new URL("https://www.rucaconsulting.com");
  }
}

export const metadata: Metadata = {
  metadataBase: metadataBase(),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/hero-gutters.jpg",
        width: 800,
        height: 600,
        alt: "Roofline and gutters — RUCA Consulting & Construction",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
  keywords: [
    "gutter cleaning Denver",
    "gutter cleaning Lakewood",
    "gutter cleaning Aurora CO",
    "gutter cleaning Littleton",
    "ice dam prevention Colorado",
    "roofing company gutter cleaning",
  ],
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to main content
        </a>
        {children}
        <JsonLd />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
