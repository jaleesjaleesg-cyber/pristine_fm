"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";
import { photos } from "@/content/media";
import { accreditations, contact, whatsappLink } from "@/content/site";
import { Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

const WRAP_EDITORIAL = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
const WRAP_SWISS = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
const CORPORATE_HEADING =
  "font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] font-bold tracking-[-0.025em]";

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

function MinimalThankYou() {
  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
      <section className="py-16 lg:py-24">
        <div className={WRAP_EDITORIAL}>
          <div className="grid gap-10 rounded-xl border border-[#E6E4DE] bg-[#FFFFFF] p-8 sm:p-12 lg:grid-cols-12 lg:gap-12 lg:p-16">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E6E4DE] bg-[#F3F1EC] px-3.5 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#171717]">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#15803d] text-[#FFFFFF]">
                  <Icon name="check" size={11} strokeWidth={2.6} />
                </span>
                Enquiry received
              </div>

              <h1
                className={cn(
                  SERIF,
                  "mt-6 text-[clamp(2.25rem,1.4rem+3vw,3.9rem)] leading-[1.06] text-balance text-[#171717]",
                )}
              >
                Thank you. We have your enquiry.
              </h1>

              <p className="mt-6 max-w-xl text-[1.06rem] leading-[1.74] text-[#4A4A4A]">
                Your details have reached our 24/7 UK control room. A member of the operations team will contact you
                within 24 hours.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={contact.phone.href}
                  data-surface="dark"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#171717] px-6 text-[0.94rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]"
                >
                  <Icon name="phone" size={16} />
                  Urgent? Call {contact.phone.display}
                </a>
                <a
                  href={THANK_YOU_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-[#D6D3CB] bg-[#FAF9F6] px-5 text-[0.94rem] font-medium text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F3F1EC]"
                >
                  <Icon name="whatsapp" size={17} className="text-[#15803d]" />
                  Speed up your quote: send site photos
                </a>
              </div>

              <div className="mt-8 border-t border-[#E6E4DE] pt-6">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#171717] underline-offset-4 hover:underline"
                >
                  Back to the homepage <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[#E6E4DE] lg:pl-10">
              <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#5C5C5C]">
                What happens next
              </p>
              <ol className="mt-5 divide-y divide-[#E6E4DE] border-y border-[#E6E4DE]">
                {NEXT_STEPS.map((step) => (
                  <li key={step.code} className="grid grid-cols-[36px_1fr] gap-4 py-5">
                    <span className="font-mono text-[0.75rem] font-medium tabular text-[#5C5C5C]">{step.code}</span>
                    <div>
                      <p className="font-semibold text-[#171717]">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#4A4A4A]">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-5 font-mono text-[0.7rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                SIA Approved Contractor · NASDU {accreditations.nasdu.membership}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function CorporateThankYou() {
  return (
    <div className="bg-[#F4F6F9] text-[#3D4C61] antialiased selection:bg-[#0F1F36] selection:text-[#FFFFFF]">
      {/* Deep British Navy Confirmation Banner */}
      <header data-surface="dark" className="bg-[#0F1F36] py-14 text-[#FFFFFF] lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#B91C1C]" />
              <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#CBD5E1]">
                Enquiry Logged · 24/7 UK Control Room Notified
              </p>
            </div>
            <h1
              className={cn(
                CORPORATE_HEADING,
                "mt-5 text-[clamp(2.2rem,1.4rem+2.9vw,3.75rem)] leading-[1.06] text-[#FFFFFF]",
              )}
            >
              Thank you. We have your enquiry.
            </h1>
            <p className="mt-5 max-w-2xl text-[1.05rem] leading-[1.68] text-[#CBD5E1]">
              Your details have reached our control room. A member of the operations team will be in touch within 24
              hours.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={contact.phone.href}
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#FFFFFF] px-6 text-[0.94rem] font-semibold text-[#0F1F36] transition-colors hover:bg-[#E8EEF5]"
              >
                <Icon name="phone" size={16} />
                Urgent? Call {contact.phone.display}
              </a>
              <a
                href={THANK_YOU_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-white/30 bg-white/[0.06] px-5 text-[0.94rem] font-semibold text-[#FFFFFF] transition-colors hover:border-white hover:bg-white/[0.12]"
              >
                <Icon name="whatsapp" size={17} className="text-[#4ade80]" />
                Speed up your quote: send site photos
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Cool Slate Body with Structured White Process Cards */}
      <section className="py-14 lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[#4E5E75]">
            Next stages in your quote process
          </p>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {NEXT_STEPS.map((step) => (
              <li
                key={step.code}
                className="rounded-lg border border-[#DCE3EC] border-t-[3px] border-t-[#0F1F36] bg-[#FFFFFF] p-7"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#F4F6F9] font-mono text-xs font-bold tabular text-[#0F1F36]">
                  {step.code}
                </span>
                <h2 className={cn(CORPORATE_HEADING, "mt-5 text-[1.18rem] text-[#0F1F36]")}>{step.title}</h2>
                <p className="mt-2.5 text-[0.94rem] leading-[1.66] text-[#3D4C61]">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] px-6 py-5">
            <p className="text-sm text-[#3D4C61]">
              Need to review our operational services while you wait?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services/"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[#DCE3EC] bg-[#F4F6F9] px-4 text-sm font-semibold text-[#0F1F36] transition-colors hover:border-[#0F1F36]"
              >
                All services
              </Link>
              <Link
                href="/"
                data-surface="dark"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-[#0F1F36] px-4 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]"
              >
                Back to the homepage <Icon name="arrowRight" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SwissThankYou() {
  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      <section className="py-10 lg:py-16">
        <div className={WRAP_SWISS}>
          {/* 3-Cell Hairline Status Strip */}
          <div className="grid grid-cols-1 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 py-2.5 sm:pr-5">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              <span className="text-[#0A0A0A]">STATUS · ENQUIRY RECEIVED</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-center sm:px-5">
              <span>RESPONSE SLA · WITHIN 24 HOURS</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-end sm:pl-5">
              <a href={contact.phone.href} className="tabular text-[#0A0A0A] hover:text-[#C81E1E]">
                CONTROL ROOM · {contact.phone.display}
              </a>
            </div>
          </div>

          <div className="py-10 lg:py-14">
            <h1 className="max-w-4xl text-[clamp(2.5rem,1.4rem+4vw,5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[#0A0A0A]">
              Thank you. We have your enquiry.
            </h1>
            <p className="mt-6 max-w-2xl text-[1.04rem] leading-[1.68] text-[#3F3F3F]">
              Your details have reached our control room. A member of the team will be in touch within 24 hours.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={contact.phone.href}
                data-surface="dark"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-none bg-[#0A0A0A] px-6 text-[0.92rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#262626]"
              >
                <Icon name="phone" size={16} />
                Urgent? Call {contact.phone.display}
              </a>
              <a
                href={THANK_YOU_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-none border border-[#0A0A0A] bg-[#FFFFFF] px-5 text-[0.92rem] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F7F7F7]"
              >
                <Icon name="whatsapp" size={17} className="text-[#15803d]" />
                Speed up your quote: send site photos
              </a>
              <Link
                href="/"
                className="inline-flex h-12 items-center gap-2 px-4 font-mono text-[0.76rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A] underline underline-offset-4 hover:text-[#C81E1E]"
              >
                Return home <Icon name="arrowRight" size={14} />
              </Link>
            </div>
          </div>

          {/* Collapsed 1px Architectural 3-Column Next Steps Grid */}
          <ol className="grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-3">
            {NEXT_STEPS.map((step) => (
              <li key={step.code} className="bg-[#FFFFFF] p-7 md:p-8">
                <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                  <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                  <span className="tabular font-semibold text-[#0A0A0A]">STEP {step.code}</span>
                </p>
                <h2 className="mt-4 text-[1.22rem] font-bold tracking-[-0.02em] text-[#0A0A0A]">{step.title}</h2>
                <p className="mt-2.5 text-[0.94rem] leading-[1.66] text-[#3F3F3F]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

function HeritageThankYou() {
  return (
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
      {/* Deep British Pine Confirmation Header Banner */}
      <header data-surface="dark" className="bg-[#162420] py-14 text-[#FCFBFA] lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]/80" />
              <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]">
                Enquiry Received · 24/7 UK Control Room
              </p>
            </div>
            <h1
              className={cn(
                SERIF,
                "mt-5 text-[clamp(2.35rem,1.4rem+3.2vw,4.15rem)] leading-[1.06] text-[#FCFBFA]",
              )}
            >
              Thank you. We have your enquiry.
            </h1>
            <p className="mt-5 max-w-2xl text-[1.04rem] leading-[1.72] text-[#D4DCD8]">
              Your details have reached our control room. A member of the operations team will be in touch within 24
              hours.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <a
                href={contact.phone.href}
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#FCFBFA] px-6 text-[0.94rem] font-medium text-[#162420] transition-colors hover:bg-[#ECE9E0]"
              >
                <Icon name="phone" size={16} />
                Urgent? Call {contact.phone.display}
              </a>
              <a
                href={THANK_YOU_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-white/25 bg-white/[0.05] px-5 text-[0.94rem] font-medium text-[#FCFBFA] transition-colors hover:border-[#C5A87A] hover:bg-white/[0.1]"
              >
                <Icon name="whatsapp" size={17} className="text-[#86efac]" />
                Speed up your quote: send site photos
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Warm Linen Ground + Composed Ivory Next Steps */}
      <section className="py-14 lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#755B34]">
            What happens next
          </p>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {NEXT_STEPS.map((step) => (
              <li key={step.code} className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-7">
                <span aria-hidden="true" className="block h-[2px] w-7 bg-[#9A7B4F]" />
                <p className="mt-4 font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] tabular text-[#755B34]">
                  Stage {step.code}
                </p>
                <h2 className={cn(SERIF, "mt-2.5 text-[1.45rem] leading-snug text-[#1A1E1D]")}>{step.title}</h2>
                <p className="mt-3 text-[0.94rem] leading-[1.68] text-[#4A524F]">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] px-7 py-5">
            <p className="text-sm text-[#4A524F]">
              SIA Approved Contractor · NASDU Member {accreditations.nasdu.membership} · 24/7 UK Control Room
            </p>
            <Link
              href="/"
              data-surface="dark"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-[#162420] px-5 text-sm font-medium text-[#FCFBFA] transition-colors hover:bg-[#213630]"
            >
              Back to the homepage <Icon name="arrowRight" size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ThankYouView() {
  const { theme } = useSiteTheme();

  switch (theme) {
    case "2":
      return <MinimalThankYou />;
    case "3":
      return <CorporateThankYou />;
    case "4":
      return <SwissThankYou />;
    case "5":
      return <HeritageThankYou />;
    default:
      return <ClassicThankYou />;
  }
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
          <a href={contact.phone.href} className="font-semibold text-white underline underline-offset-4">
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

function MinimalNotFound() {
  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
      <section className="py-16 lg:py-24">
        <div className={WRAP_EDITORIAL}>
          <div className="rounded-xl border border-[#E6E4DE] bg-[#FFFFFF] p-8 sm:p-12 lg:p-16">
            <div className="max-w-3xl">
              <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#5C5C5C]">
                Error 404 · Page Not Found
              </p>
              <h1
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.3rem,1.4rem+3vw,4rem)] leading-[1.06] text-balance text-[#171717]",
                )}
              >
                This page is off our patrol route.
              </h1>
              <p className="mt-6 max-w-xl text-[1.04rem] leading-[1.72] text-[#4A4A4A]">
                The page you were looking for has moved or no longer exists. Choose a destination below, or call our
                24/7 UK control room on{" "}
                <a
                  href={contact.phone.href}
                  className="font-medium tabular text-[#171717] underline underline-offset-4"
                >
                  {contact.phone.display}
                </a>
                .
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/"
                  data-surface="dark"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#171717] px-6 text-[0.94rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]"
                >
                  Back to the homepage <Icon name="arrowRight" size={16} />
                </Link>
                <Link
                  href="/get-a-quote/"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-[#D6D3CB] bg-[#FAF9F6] px-6 text-[0.94rem] font-medium text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F3F1EC]"
                >
                  Get a quote
                </Link>
              </div>
            </div>

            <div className="mt-14 border-t border-[#E6E4DE] pt-10">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.11em] text-[#5C5C5C]">Key destinations</p>
              <ul className="mt-5 grid divide-y divide-[#E6E4DE] border-y border-[#E6E4DE] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
                {RECOVERY_LINKS.map((l) => (
                  <li key={l.href} className="border-b border-[#E6E4DE]">
                    <Link
                      href={l.href}
                      className="group flex items-center justify-between py-4 pr-4 text-[0.96rem] font-medium text-[#171717] transition-colors hover:text-[#4A4A4A]"
                    >
                      <span>{l.label}</span>
                      <Icon
                        name="arrowRight"
                        size={15}
                        className="text-[#5C5C5C] transition-transform group-hover:translate-x-1 group-hover:text-[#171717]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function CorporateNotFound() {
  return (
    <div className="bg-[#F4F6F9] text-[#3D4C61] antialiased selection:bg-[#0F1F36] selection:text-[#FFFFFF]">
      <header data-surface="dark" className="bg-[#0F1F36] py-14 text-[#FFFFFF] lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#B91C1C]" />
              <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#CBD5E1]">
                Error 404 · Route Not Found
              </p>
            </div>
            <h1
              className={cn(
                CORPORATE_HEADING,
                "mt-5 text-[clamp(2.2rem,1.4rem+2.9vw,3.7rem)] leading-[1.08] text-[#FFFFFF]",
              )}
            >
              This page is off our patrol route.
            </h1>
            <p className="mt-5 max-w-xl text-[1.04rem] leading-[1.68] text-[#CBD5E1]">
              The page you were looking for has moved or no longer exists. Select a service directory link below, or
              contact our 24/7 UK control room on{" "}
              <a
                href={contact.phone.href}
                className="font-semibold tabular text-[#FFFFFF] underline underline-offset-4"
              >
                {contact.phone.display}
              </a>
              .
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#FFFFFF] px-6 text-[0.94rem] font-semibold text-[#0F1F36] transition-colors hover:bg-[#E8EEF5]"
              >
                Back to the homepage <Icon name="arrowRight" size={16} />
              </Link>
              <Link
                href="/get-a-quote/"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-white/30 bg-white/[0.06] px-6 text-[0.94rem] font-semibold text-[#FFFFFF] transition-colors hover:border-white hover:bg-white/[0.12]"
              >
                Get a quote
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="py-14 lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[#4E5E75]">
            Operations directory
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RECOVERY_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex items-center justify-between rounded-lg border border-[#DCE3EC] border-t-[3px] border-t-[#0F1F36] bg-[#FFFFFF] px-6 py-5 transition-colors hover:border-[#94A3B8]"
                >
                  <div>
                    <span className="block font-mono text-[0.66rem] uppercase tracking-[0.09em] text-[#4E5E75]">
                      {l.group}
                    </span>
                    <span className="mt-1 block text-[1rem] font-semibold text-[#0F1F36]">{l.label}</span>
                  </div>
                  <Icon
                    name="arrowRight"
                    size={16}
                    className="text-[#0F1F36] transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

function SwissNotFound() {
  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      <section className="py-10 lg:py-16">
        <div className={WRAP_SWISS}>
          <div className="grid grid-cols-1 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 py-2.5 sm:pr-5">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              <span className="text-[#0A0A0A]">ERROR 404</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-center sm:px-5">
              <span>STATUS · OFF PATROL ROUTE</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-end sm:pl-5">
              <a href={contact.phone.href} className="tabular text-[#0A0A0A] hover:text-[#C81E1E]">
                CONTROL ROOM · {contact.phone.display}
              </a>
            </div>
          </div>

          <div className="grid gap-8 border-b border-[#E2E2E2] py-10 lg:grid-cols-12 lg:items-end lg:py-14">
            <div className="lg:col-span-4 lg:border-r lg:border-[#E2E2E2] lg:pr-8">
              <p
                aria-hidden="true"
                className="font-mono text-[clamp(4.5rem,3.5rem+5vw,8rem)] font-bold leading-[0.85] tracking-[-0.05em] tabular text-[#0A0A0A]"
              >
                404
              </p>
            </div>
            <div className="lg:col-span-8 lg:pl-4">
              <h1 className="text-[clamp(2rem,1.3rem+2.8vw,3.6rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#0A0A0A]">
                This page is off our patrol route.
              </h1>
              <p className="mt-5 max-w-xl text-[1rem] leading-[1.68] text-[#3F3F3F]">
                The page you were looking for has moved or no longer exists. Use the route index below, or call our
                24/7 UK control room on{" "}
                <a href={contact.phone.href} className="font-semibold tabular text-[#0A0A0A] underline underline-offset-4">
                  {contact.phone.display}
                </a>
                .
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/"
                  data-surface="dark"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-none bg-[#0A0A0A] px-6 text-[0.92rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#262626]"
                >
                  Back to the homepage <Icon name="arrowRight" size={15} />
                </Link>
                <Link
                  href="/get-a-quote/"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-none border border-[#0A0A0A] bg-[#FFFFFF] px-6 text-[0.92rem] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F7F7F7]"
                >
                  Get a quote
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              01 / ROUTE DIRECTORY
            </p>
            <ul className="mt-5 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2 lg:grid-cols-3">
              {RECOVERY_LINKS.map((l, idx) => (
                <li key={l.href} className="bg-[#FFFFFF]">
                  <Link
                    href={l.href}
                    className="group flex items-center justify-between p-5 transition-colors hover:bg-[#F7F7F7]"
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="font-mono text-[0.72rem] tabular text-[#525252]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-semibold text-[#0A0A0A]">{l.label}</span>
                    </span>
                    <Icon
                      name="arrowRight"
                      size={15}
                      className="text-[#0A0A0A] transition-transform group-hover:translate-x-1 group-hover:text-[#C81E1E]"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

function HeritageNotFound() {
  return (
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
      <header data-surface="dark" className="bg-[#162420] py-14 text-[#FCFBFA] lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]/80" />
              <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]">
                Error 404 · Page Not Found
              </p>
            </div>
            <h1
              className={cn(
                SERIF,
                "mt-5 text-[clamp(2.35rem,1.4rem+3.2vw,4.1rem)] leading-[1.06] text-[#FCFBFA]",
              )}
            >
              This page is off our patrol route.
            </h1>
            <p className="mt-5 max-w-xl text-[1.04rem] leading-[1.72] text-[#D4DCD8]">
              The page you were looking for has moved or no longer exists. Explore our services below, or speak with our
              24/7 UK control room on{" "}
              <a
                href={contact.phone.href}
                className="font-medium tabular text-[#FCFBFA] underline underline-offset-4 hover:text-[#C5A87A]"
              >
                {contact.phone.display}
              </a>
              .
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Link
                href="/"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#FCFBFA] px-6 text-[0.94rem] font-medium text-[#162420] transition-colors hover:bg-[#ECE9E0]"
              >
                Back to the homepage <Icon name="arrowRight" size={16} />
              </Link>
              <Link
                href="/get-a-quote/"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-white/25 bg-white/[0.05] px-6 text-[0.94rem] font-medium text-[#FCFBFA] transition-colors hover:border-[#C5A87A] hover:bg-white/[0.1]"
              >
                Get a quote
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="py-14 lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#755B34]">
            Site directory
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RECOVERY_LINKS.map((l, idx) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex items-center justify-between rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] px-6 py-5 transition-colors hover:border-[#9A7B4F]"
                >
                  <div>
                    <span className="block font-mono text-[0.68rem] uppercase tracking-[0.09em] tabular text-[#755B34]">
                      {String(idx + 1).padStart(2, "0")} · {l.group}
                    </span>
                    <span className={cn(SERIF, "mt-1 block text-[1.22rem] text-[#1A1E1D]")}>{l.label}</span>
                  </div>
                  <Icon
                    name="arrowRight"
                    size={15}
                    className="text-[#162420] transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export function NotFoundView() {
  const { theme } = useSiteTheme();

  switch (theme) {
    case "2":
      return <MinimalNotFound />;
    case "3":
      return <CorporateNotFound />;
    case "4":
      return <SwissNotFound />;
    case "5":
      return <HeritageNotFound />;
    default:
      return <ClassicNotFound />;
  }
}
