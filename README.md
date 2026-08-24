# RUCA Gutter Cleaning Landing Page

Standalone Next.js landing page for **RUCA Consulting & Construction**. It is not a redesign of [rucaconsulting.com](https://www.rucaconsulting.com/) — it launches a focused **gutter cleaning** service line and converts visitors into a **phone call** or a **free-quote lead**.

Stack and visual system match the insurance-claims landing page (`ruca-landing`) so both assets feel like the same brand.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

Deploy on Vercel as a standard Next.js app. The only server route is `POST /api/lead`.

## Where to change business details

Edit `lib/site.ts`:

| What | Where |
| --- | --- |
| Phone number (display) | `SITE.phoneDisplay` |
| Phone `tel:` link / CallRail number | `NEXT_PUBLIC_PHONE_HREF` or `SITE.phoneHref` |
| Service area cities | `SERVICE_CITIES` |
| Service area label | `SITE.serviceAreaLabel` |
| Pricing package labels / placeholders | `PRICING_TIERS` |
| Process steps | `PROCESS_STEPS` |
| FAQ copy (also feeds JSON-LD) | `FAQS` |

Brand colors are CSS variables in `app/globals.css` (space-separated RGB channels, e.g. `--color-brand: 151 71 255` for `#9747FF`). Tailwind tokens in `tailwind.config.ts` map to those variables.

## Lead form → email / CRM

The form posts to `app/api/lead/route.ts`. That route validates the payload and is **not** tied to a vendor.

1. Set `LEAD_WEBHOOK_URL` in `.env.local` (or Vercel env) to a Zapier / Make / HubSpot / Google Sheets webhook, **or**
2. Replace the `// TODO: connect to email/CRM provider` block with Resend, SendGrid, etc.

Until a webhook is set, submissions succeed in development and are logged without PII.

## Analytics

- **Vercel Analytics** is on by default.
- **GA4**: set `NEXT_PUBLIC_GA_MEASUREMENT_ID` (e.g. `G-XXXXXXXX`).
- Events fire on phone clicks, CTA clicks, pricing-tier clicks, and form submit/success (`phone_click`, `cta_click`, `form_submit`, `form_submit_success`). Phone links use `data-cta="phone"` so CallRail or a Google Ads tag can bind later without a refactor.

## Open items for the client

Marked in copy / config — do not publish until confirmed:

- Exact brand hex values (currently extracted from live site: CTA `#9747FF`, ink `#231F20`, surface `#F8F8F8`)
- High-resolution SVG logo (current mark from the live site)
- Physical mailing address + confirmed business email
- License / registration number (`[Add license #]`)
- **Confirmed gutter cleaning prices** (`$[XXX]` placeholders — Denver market reference only)
- Recurring Spring + Fall plan discount (`[XX]%`)
- Whether gutter guards / minor repairs are offered (`[Confirm with client]`)
- Whether the 10-year workmanship guarantee extends to gutter work (currently framed as satisfaction-guaranteed cleaning only)
- Attributed Google / Facebook / Yelp reviews (current cards are placeholders)
- Real gutter / roofline photography
- Lead delivery (email/CRM webhook)

## Project layout

```
app/page.tsx              # composes the one-pager
app/api/lead/route.ts     # lead POST
components/*.tsx          # one file per section
lib/site.ts               # business copy and facts
lib/lead.ts               # form validation
```
