"use client";

import Link from "next/link";
import { photos } from "@/content/media";
import { contact, whatsappLink } from "@/content/site";
import { Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";

const NEXT_STEPS = [
  {
    code: "01",
    title: "We call you back",
    body: "To understand the site, the risks and the hours you need covered.",
  },
  {
    code: "02",
    title: "Free site risk assessment check",
    body: "We visit the site and plan the right mix of guards and dog teams.",
  },
  {
    code: "03",
    title: "Tailored quote",
    body: "A written quote within 48 hours, with no obligation.",
  },
] as const;

const THANK_YOU_WHATSAPP = whatsappLink(
  "Hello Pristine FM, I have just submitted a website enquiry and would like to send site photos/details to speed up my quote.",
);

const RECOVERY_LINKS = [
  { label: "K9 Security", href: "/k9-security/", group: "K9 Patrol" },
  { label: "Patrol Dogs", href: "/patrol-dogs/", group: "K9 Patrol" },
  { label: "Manchester", href: "/manchester/", group: "Regional" },
  { label: "Static & Retail Guarding", href: "/static-site-security/", group: "Guarding" },
  { label: "Construction Sites", href: "/construction-site-security/", group: "Sectors" },
  { label: "Vacant Property", href: "/vacant-property-security/", group: "Sectors" },
  { label: "All Services", href: "/services/", group: "Directory" },
  { label: "Blog & News", href: "/blogs/", group: "Guides" },
  { label: "Contact", href: "/contact-us/", group: "Control Room" },
] as const;

/* ══════════════════════════════════════════════════════════════════════════
   THANK YOU VIEW — 5 GENUINELY DISTINCT FRONTENDS
   ══════════════════════════════════════════════════════════════════════════ */

function ClassicThankYou() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink py-32">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <HeroBackdrop photo={photos.handlerNightBond} opacity={0.35} />
      </div>
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <Eyebrow>Enquiry received</Eyebrow>
          <h1 className="mt-6 font-display text-[clamp(2.4rem,1.4rem+4vw,4.8rem)] text-white">
            <SplitWords text="Thank you. We have your enquiry." immediate delay={0.1} />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#c2c2c2] md:text-xl">
              Your details have reached our control room. A member of the team will be in touch within 24 hours.
            </p>
          </Reveal>
          <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={contact.phone.href} size="lg" icon="phone">
              Urgent? Call {contact.phone.display}
            </ButtonLink>
            <ButtonLink href={THANK_YOU_WHATSAPP} size="lg" variant="whatsapp" icon="whatsapp">
              Speed up your quote: send site photos
            </ButtonLink>
          </Reveal>
          <Reveal delay={0.5} className="mt-6">
            <ButtonLink href="/" variant="ghost" size="sm" arrow>
              Back to the homepage
            </ButtonLink>
          </Reveal>
        </div>

        <Stagger as="ol" className="space-y-3 lg:col-span-5">
          {NEXT_STEPS.map((n, i) => (
            <StaggerItem
              as="li"
              key={n.title}
              className="flex gap-4 rounded-xl border border-line bg-night-2/85 p-5 backdrop-blur"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cta font-label text-white">
                {i + 1}
              </span>
              <span>
                <span className="block font-semibold text-white">{n.title}</span>
                <span className="mt-0.5 block text-sm text-[#c2c2c2]">{n.body}</span>
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function ThankYouView() {
  return <ClassicThankYou />;
}

/* ══════════════════════════════════════════════════════════════════════════
   NOT FOUND (404) VIEW — 5 GENUINELY DISTINCT FRONTENDS
   ══════════════════════════════════════════════════════════════════════════ */

function ClassicNotFound() {
  return (
    <section className="relative isolate flex min-h-[82svh] items-center overflow-hidden bg-ink py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid opacity-45 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]"
      />
      <div className="wrap relative">
        <Eyebrow>Error 404</Eyebrow>
        <p
          aria-hidden="true"
          className="mt-6 font-display text-[clamp(5.5rem,4rem+10vw,12rem)] leading-[0.82] tracking-[-0.06em] text-white/10"
        >
          404
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,1.4rem+3.4vw,4.2rem)] text-white">
          This page is off our patrol route.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-[#c2c2c2]">
          The page you were looking for has moved or no longer exists. Try one of these, or call the 24/7 control room
          on{" "}
          <a href={contact.phone.href} className="whitespace-nowrap font-semibold text-white underline underline-offset-4">
            {contact.phone.display}
          </a>
          .
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/" arrow>
            Back to the homepage
          </ButtonLink>
          <ButtonLink href="/get-a-quote/" variant="outline">
            Get a quote
          </ButtonLink>
        </div>
        <ul className="mt-12 flex max-w-3xl flex-wrap gap-2">
          {RECOVERY_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-flex rounded-full border border-line-strong bg-night-2 px-4 py-2 text-sm text-[#c2c2c2] transition-colors hover:border-white/45 hover:text-white"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function NotFoundView() {
  return <ClassicNotFound />;
}
