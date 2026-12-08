# Pristine FM website

Next.js (App Router) rebuild of [pristine-fm.co.uk](https://www.pristine-fm.co.uk/) for Pristine FM Limited, K9 & Security Services.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS 4 (design tokens in `src/app/globals.css`)
- Motion (Framer Motion) for reveals, page transitions, parallax and micro-interactions
- GSAP + ScrollTrigger for pinned scroll scenes (Detect/Deter/Respond, services rail, cinematic band)
- Lenis smooth scrolling (desktop, disabled for reduced motion and touch)
- Three.js + React Three Fiber for the 3D shield (lazy-loaded, desktop WebGL only)
- Zod (shared client/server validation) and Nodemailer (SMTP enquiry delivery)

## Run locally

```bash
npm install
cp .env.example .env.local   # add ENQUIRY_TRANSPORT=log to test forms without SMTP
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

## Enquiry forms

All forms (quick quote, Get a quote, Contact) post to `POST /api/enquiry/`, which validates the
data, filters bots (honeypot and minimum fill time), rate-limits by hashed IP and emails the
control room, copying the owner if `ENQUIRY_OWNER` is set. **Set the `SMTP_*` variables in production**, otherwise visitors are told the form
is unavailable and shown phone, WhatsApp and email alternatives. Successful submissions redirect
to `/thank-you/`, which records the Google Ads conversion once (only with cookie consent).

## Where things live

| Path | Contents |
| --- | --- |
| `src/content/site.ts` | Company facts: phone, email, offices, accreditations, pricing, UK threat level |
| `src/content/services.ts` | All service page copy, FAQs and navigation |
| `src/content/posts.json` | The 18 blog posts migrated from WordPress (sanitised HTML) |
| `src/content/media.ts` | Photo and video registry with alt text |
| `public/images`, `public/video` | Original company photos and videos (number plates and ID badge blurred) |
| `src/components/home` | Homepage sections |
| `src/components/templates/ServiceTemplate.tsx` | Shared service page layout |

URLs match the old WordPress site (trailing slashes, blog posts at `/{slug}/`), so existing
rankings and inbound links keep working.

## Content to keep current

- `threatLevel` in `src/content/site.ts` (shown in the top bar) is set by MI5; update it if it changes.
- The Christmas 2026 shutdown block hides itself after 5 January 2027 (`christmas.showUntil`);
  it is evaluated at build time, so redeploy after that date.
- NASDU certificate validity (31 May 2027) is shown on the site.
