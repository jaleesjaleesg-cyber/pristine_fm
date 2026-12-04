"use client";

import Image from "next/image";
import Link from "next/link";
import { useSiteTheme } from "@/components/theme/ThemeProvider";
import { Breadcrumbs, Eyebrow } from "@/components/ui/Section";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ProcessSection, TrustBadges } from "@/components/sections/shared";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { accreditations, contact, pricing, processSteps, whatsappLink } from "@/content/site";
import { photos } from "@/content/media";
import { cn } from "@/lib/cn";

const QUOTE_BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Get a quote", path: "/get-a-quote/" },
];

const SWISS_STEP_CODES = ["01 / BRIEF", "02 / FREE SITE CHECK", "03 / 48H QUOTE", "04 / DEPLOYMENT"] as const;

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic (Refined Obsidian Dark)
   ────────────────────────────────────────────────────────────────────────── */

function ClassicQuote() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pb-16 text-white md:pb-24">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <HeroBackdrop photo={photos.handlerNight} opacity={0.4} />
        </div>
        <div className="wrap pt-[calc(var(--header-h)+40px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+56px)]">
          <Breadcrumbs items={[{ name: "Get a quote", path: "/get-a-quote/" }]} />
          <div className="mt-10 grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>No obligation, no pressure</Eyebrow>
              <h1 className="mt-6 font-display text-[clamp(2.6rem,1.5rem+4.6vw,5.4rem)] text-white">
                <SplitWords text="Get a free quote" immediate delay={0.1} />
              </h1>
              <Reveal delay={0.3}>
                <p className="mt-7 text-lg leading-relaxed text-[#C4C4C4] md:text-xl">
                  Tell us about the site and the cover you need. We will book your free site risk assessment check and
                  send a tailored quote within 48 hours. No obligation, no pressure.
                </p>
              </Reveal>
              <Stagger as="ul" className="mt-10 space-y-3">
                <StaggerItem
                  as="li"
                  className="flex gap-4 rounded-xl border border-line-strong bg-night-2/85 p-5 backdrop-blur"
                >
                  <Icon name="doc" size={22} className="mt-0.5 shrink-0 text-white" />
                  <span>
                    <span className="block font-semibold text-white">Free Site Risk Assessment Check</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#C4C4C4]">
                      We visit your site, look at the risks and plan the right cover.
                    </span>
                  </span>
                </StaggerItem>
                <StaggerItem
                  as="li"
                  className="flex gap-4 rounded-xl border border-line-strong bg-night-2/85 p-5 backdrop-blur"
                >
                  <Icon name="clock" size={22} className="mt-0.5 shrink-0 text-white" />
                  <span>
                    <span className="block font-semibold text-white">Tailored quote within 48 hours</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#C4C4C4]">
                      Security guards from {pricing.guard.from} and patrol dog teams from {pricing.dog.from} per hour.
                      Your rate depends on the site.
                    </span>
                  </span>
                </StaggerItem>
                <StaggerItem
                  as="li"
                  className="flex gap-4 rounded-xl border border-white/25 bg-[#1F1F1F] p-5 backdrop-blur"
                >
                  <Icon name="bolt" size={22} className="mt-0.5 shrink-0 text-[#FF7B73]" />
                  <span>
                    <span className="block font-semibold text-white">Urgent cover?</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#D4D4D4]">
                      Call the control room on{" "}
                      <a href={contact.phone.href} className="font-semibold tabular text-white underline underline-offset-4">
                        {contact.phone.display}
                      </a>{" "}
                      or{" "}
                      <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-white underline underline-offset-4"
                      >
                        message us on WhatsApp
                      </a>
                      .
                    </span>
                  </span>
                </StaggerItem>
              </Stagger>
            </div>
            <Reveal delay={0.2} className="lg:col-span-7">
              <div
                id="quote-form-card"
                className="scroll-mt-28 rounded-2xl border border-line-strong bg-night-2/90 p-6 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl md:p-9"
              >
                <h2 className="font-display text-3xl text-white">Your requirements</h2>
                <p className="mt-2 text-sm text-[#C4C4C4]">
                  All fields marked <span className="font-semibold text-[#FF7B73]">*</span> are required.
                </p>
                <EnquiryForm variant="quote" className="mt-7" id="quote-form" />
                <p className="mt-4 text-xs leading-relaxed text-[#B3B3B3]">
                  We use your details only to prepare your quote and arrange your free site risk assessment check.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <div className="bg-night">
        <div className="wrap py-14">
          <TrustBadges />
        </div>
      </div>
      <ProcessSection tone="bone" image="kennels" />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 2: Minimal (Warm Alabaster Editorial Consultation Desk)
   ────────────────────────────────────────────────────────────────────────── */

function MinimalQuote() {
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
  const META = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#5C5C5C]";
  const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]";

  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
      <JsonLd data={breadcrumbJsonLd(QUOTE_BREADCRUMBS)} />

      {/* ── Serene Editorial Header ── */}
      <section aria-labelledby="minimal-quote-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] pb-12 pt-10 md:pb-16 md:pt-14">
        <div className={WRAP}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#5C5C5C]">
              <li>
                <Link href="/" className={cn("transition-colors hover:text-[#171717]", FOCUS)}>
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#171717]">
                Get a quote
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className={META}>No Obligation · Free Site Risk Assessment</p>
              <h1
                id="minimal-quote-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2.5rem,1.45rem+3.4vw,4.35rem)] leading-[1.06] text-balance text-[#171717]",
                )}
              >
                Get a free quote
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-pretty text-[1.02rem] leading-[1.72] text-[#4A4A4A]">
                Tell us about your site and the cover you need. We arrange your free site risk assessment check and
                send a clear written quote within 48 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2-Column Split: Hairline Commitments + Verified Strip / Quote Form ── */}
      <section aria-label="Quote details and specification form" className="bg-[#FAF9F6] py-14 md:py-20">
        <div className={cn(WRAP, "grid items-start gap-12 lg:grid-cols-12 lg:gap-16")}>
          {/* Left: 3 hairline assurance commitments + verified SIA/NASDU/ICO strip */}
          <div className="lg:col-span-5">
            <p className={META}>Our Commitment</p>
            <ol className="mt-5 divide-y divide-[#E6E4DE] border-y border-[#E6E4DE]">
              <li className="grid grid-cols-[32px_1fr] gap-4 py-6">
                <span className="font-mono text-[0.74rem] font-medium tabular text-[#5C5C5C]">01</span>
                <div>
                  <h2 className="text-[1.04rem] font-semibold text-[#171717]">Free Site Risk Assessment</h2>
                  <p className="mt-1.5 text-[0.94rem] leading-[1.68] text-[#4A4A4A]">
                    We inspect your boundaries, access points, lighting and high-risk areas at zero cost before
                    recommending cover.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[32px_1fr] gap-4 py-6">
                <span className="font-mono text-[0.74rem] font-medium tabular text-[#5C5C5C]">02</span>
                <div>
                  <h2 className="text-[1.04rem] font-semibold text-[#171717]">Written Quote in 48 Hours</h2>
                  <p className="mt-1.5 text-[0.94rem] leading-[1.68] text-[#4A4A4A]">
                    Transparent hourly rates with static security guards from{" "}
                    <span className="font-semibold tabular text-[#171717]">{pricing.guard.from}/hr</span> and patrol
                    dog teams from{" "}
                    <span className="font-semibold tabular text-[#171717]">{pricing.dog.from}/hr</span>.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[32px_1fr] gap-4 py-6">
                <span className="font-mono text-[0.74rem] font-medium tabular text-[#5C5C5C]">03</span>
                <div>
                  <h2 className="text-[1.04rem] font-semibold text-[#171717]">Urgent 24/7 Cover</h2>
                  <p className="mt-1.5 text-[0.94rem] leading-[1.68] text-[#4A4A4A]">
                    Need cover tonight? Call the control room free on{" "}
                    <a
                      href={contact.phone.href}
                      className={cn(
                        "font-semibold tabular text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]",
                        FOCUS,
                      )}
                    >
                      {contact.phone.display}
                    </a>{" "}
                    or{" "}
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "font-semibold text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]",
                        FOCUS,
                      )}
                    >
                      message us on WhatsApp
                    </a>
                    .
                  </p>
                </div>
              </li>
            </ol>

            {/* Verified SIA / NASDU / ICO Strip */}
            <div className="mt-8 rounded-lg border border-[#E6E4DE] bg-[#F3F1EC] p-6">
              <p className={META}>Verified Credentials</p>
              <ul className="mt-4 divide-y divide-[#E6E4DE]">
                <li className="pb-4">
                  <a
                    href={accreditations.sia.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn("group flex items-center gap-4", FOCUS)}
                  >
                    <span className="flex h-11 w-12 shrink-0 items-center justify-center rounded border border-[#E6E4DE] bg-[#FFFFFF] p-1">
                      <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-8 w-auto" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.92rem] font-semibold text-[#171717] group-hover:underline">
                        {accreditations.sia.name}
                      </span>
                      <span className="block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                        Verify on Home Office register ↗
                      </span>
                    </span>
                  </a>
                </li>
                <li className="py-4">
                  <a
                    href={accreditations.nasdu.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn("group flex items-center gap-4", FOCUS)}
                  >
                    <span className="flex h-11 w-12 shrink-0 items-center justify-center rounded border border-[#E6E4DE] bg-[#FFFFFF] px-1">
                      <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-auto w-full" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.92rem] font-semibold text-[#171717] group-hover:underline">
                        NASDU Member {accreditations.nasdu.membership}
                      </span>
                      <span className="block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                        Level 2 Award handlers · View certificate ↗
                      </span>
                    </span>
                  </a>
                </li>
                <li className="pt-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-12 shrink-0 items-center justify-center rounded border border-[#E6E4DE] bg-[#FFFFFF] px-1">
                      <Image src={accreditations.ico.logo} alt="" width={400} height={225} className="h-6 w-auto object-contain" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.92rem] font-semibold text-[#171717]">ICO Registered &amp; BS 7858 Vetted</span>
                      <span className="block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                        UK GDPR compliant · Guard Dogs Act 1975
                      </span>
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Crisp #FFFFFF bordered full quote form (#quote-form-card) */}
          <div className="lg:col-span-7">
            <div
              id="quote-form-card"
              className="scroll-mt-28 rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7 md:p-10"
            >
              <p className={META}>Site Specification</p>
              <h2 className={cn(SERIF, "mt-3 text-[2rem] leading-[1.12] text-[#171717]")}>Your requirements</h2>
              <p className="mt-2 text-[0.92rem] text-[#5C5C5C]">
                All fields marked <span className="font-semibold text-[#B91C1C]">*</span> are required.
              </p>
              <EnquiryForm variant="quote" className="mt-7" id="quote-form" />
              <p className="mt-4 text-xs leading-relaxed text-[#5C5C5C]">
                We use your details only to prepare your quote and arrange your free site risk assessment check.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Horizontal 4-Step Editorial Process Bar ── */}
      <section aria-labelledby="minimal-quote-process" className="border-t border-[#E6E4DE] bg-[#F3F1EC] py-20 md:py-24">
        <div className={WRAP}>
          <div className="max-w-2xl">
            <p className={META}>How It Works</p>
            <h2
              id="minimal-quote-process"
              className={cn(
                SERIF,
                "mt-4 text-[clamp(1.9rem,1.25rem+2vw,2.85rem)] leading-[1.1] text-[#171717]",
              )}
            >
              From first call to boots on site.
            </h2>
          </div>

          <ol className="mt-12 grid border-t border-[#D6D3CB] sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li
                key={step.title}
                className={cn(
                  "border-b border-[#D6D3CB] py-7 lg:border-b-0 lg:py-8",
                  i > 0 && "lg:border-l lg:pl-7",
                  i < processSteps.length - 1 && "lg:pr-7",
                  i % 2 === 1 && "sm:border-l sm:pl-6 lg:pl-7",
                  i % 2 === 0 && "sm:pr-6 lg:pr-7",
                )}
              >
                <span className={cn(SERIF, "block text-[2rem] leading-none tabular text-[#5C5C5C]")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[1.06rem] font-semibold leading-snug text-[#171717]">{step.title}</h3>
                <p className="mt-2.5 text-[0.92rem] leading-[1.66] text-[#4A4A4A]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 3: Corporate (British Institutional Navy B2B Desk)
   ────────────────────────────────────────────────────────────────────────── */

function CorporateQuote() {
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const HEADING =
    "font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] font-bold tracking-[-0.025em]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1F36]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";

  return (
    <div className="bg-[#F4F6F9] text-[#334155] antialiased selection:bg-[#0F1F36] selection:text-[#FFFFFF]">
      <JsonLd data={breadcrumbJsonLd(QUOTE_BREADCRUMBS)} />

      {/* ── Deep British Navy Header Banner ── */}
      <section
        aria-labelledby="corporate-quote-title"
        data-surface="dark"
        className="border-b border-[#0F1F36] bg-[#0F1F36] py-12 text-[#FFFFFF] md:py-16"
      >
        <div className={WRAP}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.11em] text-[#CBD5E1]">
              <li>
                <Link href="/" className={cn("transition-colors hover:text-[#FFFFFF]", FOCUS_DARK)}>
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#FFFFFF]">
                Get a quote
              </li>
            </ol>
          </nav>

          <div className="mt-7 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#CBD5E1]">
                  Procurement &amp; Site Risk Assessment Desk
                </p>
              </div>
              <h1
                id="corporate-quote-title"
                className={cn(
                  HEADING,
                  "mt-4 text-[clamp(2.25rem,1.45rem+2.6vw,3.55rem)] leading-[1.08] text-balance text-[#FFFFFF]",
                )}
              >
                Request a tailored site security quote
              </h1>
              <p className="mt-4 max-w-2xl text-[1.02rem] leading-[1.68] text-[#CBD5E1]">
                Submit your site requirements to arrange a free on-site risk assessment check and receive a clear
                written commercial proposal within 48 hours.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15">
                <div className="bg-[#162B4A] p-4">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#CBD5E1]">Static Guards</p>
                  <p className={cn(HEADING, "mt-1.5 text-[1.45rem] tabular text-[#FFFFFF]")}>
                    {pricing.guard.from}
                    <span className="ml-0.5 text-[0.8rem] font-medium text-[#CBD5E1]">/hr</span>
                  </p>
                </div>
                <div className="bg-[#162B4A] p-4">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#CBD5E1]">K9 Dog Teams</p>
                  <p className={cn(HEADING, "mt-1.5 text-[1.45rem] tabular text-[#FFFFFF]")}>
                    {pricing.dog.from}
                    <span className="ml-0.5 text-[0.8rem] font-medium text-[#CBD5E1]">/hr</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Cool Slate Procurement Dossier + Specification Form ── */}
      <section aria-label="Procurement summary and quote form" className="bg-[#F4F6F9] py-14 md:py-20">
        <div className={cn(WRAP, "grid items-start gap-10 lg:grid-cols-12")}>
          {/* Left: Procurement Dossier Summary */}
          <div className="space-y-5 lg:col-span-5">
            {/* Transparent Rates Card */}
            <div className="rounded-lg border border-[#DCE3EC] border-t-2 border-t-[#0F1F36] bg-[#FFFFFF] p-6">
              <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.11em] text-[#475569]">
                Transparent Guide Rates
              </p>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-md border border-[#DCE3EC] bg-[#F4F6F9] p-4">
                  <p className="text-[0.8rem] font-semibold text-[#0F1F36]">SIA Security Guards</p>
                  <p className={cn(HEADING, "mt-1.5 text-[1.6rem] leading-none tabular text-[#0F1F36]")}>
                    {pricing.guard.from}
                    <span className="ml-0.5 text-[0.82rem] font-medium text-[#475569]">/hr</span>
                  </p>
                  <p className="mt-1.5 text-[0.78rem] leading-snug text-[#475569]">From {pricing.guard.from} to £22.30</p>
                </div>
                <div className="rounded-md border border-[#DCE3EC] bg-[#F4F6F9] p-4">
                  <p className="text-[0.8rem] font-semibold text-[#0F1F36]">K9 Patrol Dog Teams</p>
                  <p className={cn(HEADING, "mt-1.5 text-[1.6rem] leading-none tabular text-[#0F1F36]")}>
                    {pricing.dog.from}
                    <span className="ml-0.5 text-[0.82rem] font-medium text-[#475569]">/hr</span>
                  </p>
                  <p className="mt-1.5 text-[0.78rem] leading-snug text-[#475569]">From {pricing.dog.from} to £22.40</p>
                </div>
              </div>
              <p className="mt-4 text-[0.86rem] leading-[1.6] text-[#3D4C61]">{pricing.note}</p>
            </div>

            {/* 48h Written Proposal SLA */}
            <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-6">
              <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.11em] text-[#475569]">
                48-Hour Proposal SLA
              </p>
              <ul className="mt-4 space-y-3.5 text-[0.92rem] text-[#334155]">
                <li className="flex items-start gap-3">
                  <Icon name="check" size={17} strokeWidth={2.3} className="mt-0.5 shrink-0 text-[#0F1F36]" />
                  <span>
                    <strong className="font-semibold text-[#0F1F36]">Free Site Risk Assessment Check:</strong> On-site
                    walkthrough of boundaries, access gates, lighting and vulnerable zones.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="check" size={17} strokeWidth={2.3} className="mt-0.5 shrink-0 text-[#0F1F36]" />
                  <span>
                    <strong className="font-semibold text-[#0F1F36]">Written Quote Within 48 Hours:</strong> Clear
                    hourly rates, shift schedule and draft assignment instructions — no obligation.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="check" size={17} strokeWidth={2.3} className="mt-0.5 shrink-0 text-[#0F1F36]" />
                  <span>
                    <strong className="font-semibold text-[#0F1F36]">Vetted UK Personnel:</strong> SIA-licensed, BS
                    7858 vetted officers and NASDU Level 2 patrol dog handlers.
                  </span>
                </li>
              </ul>
            </div>

            {/* Direct Urgent Control Room Card */}
            <div
              data-surface="dark"
              className="rounded-lg border border-[#0F1F36] border-l-2 border-l-[#B91C1C] bg-[#0F1F36] p-6 text-[#FFFFFF]"
            >
              <p className="flex items-center gap-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.11em] text-[#CBD5E1]">
                <span className="h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                Urgent 24/7 Cover Needed Tonight?
              </p>
              <p className="mt-2.5 text-[0.92rem] leading-[1.6] text-[#CBD5E1]">
                Skip the form and speak directly with our 24/7 UK control room for immediate deployment.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-md bg-[#FFFFFF] px-4 text-[0.88rem] font-bold tabular text-[#0F1F36] transition-colors hover:bg-[#E2E8F0]",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="phone" size={15} />
                  {contact.phone.display}
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-md border border-white/25 bg-white/5 px-4 text-[0.88rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-white/15",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="whatsapp" size={15} className="text-[#4ADE80]" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Verified SIA / NASDU / ICO Badges */}
            <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-5">
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.11em] text-[#475569]">
                Audited Accreditations &amp; Governance
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <li>
                  <a
                    href={accreditations.sia.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex h-full flex-col justify-between rounded-md border border-[#DCE3EC] bg-[#F4F6F9] p-3.5 transition-colors hover:border-[#0F1F36]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-8 w-auto object-contain" />
                    <span className="mt-2.5 block text-[0.8rem] font-semibold leading-snug text-[#0F1F36]">
                      SIA Approved Contractor ↗
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={accreditations.nasdu.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex h-full flex-col justify-between rounded-md border border-[#DCE3EC] bg-[#F4F6F9] p-3.5 transition-colors hover:border-[#0F1F36]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-7 w-auto object-contain object-left" />
                    <span className="mt-2.5 block text-[0.8rem] font-semibold leading-snug text-[#0F1F36]">
                      NASDU {accreditations.nasdu.membership} ↗
                    </span>
                  </a>
                </li>
                <li>
                  <div className="flex h-full flex-col justify-between rounded-md border border-[#DCE3EC] bg-[#F4F6F9] p-3.5">
                    <Image src={accreditations.ico.logo} alt="" width={400} height={225} className="h-6 w-auto object-contain object-left" />
                    <span className="mt-2.5 block text-[0.8rem] font-semibold leading-snug text-[#0F1F36]">
                      ICO Registered
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Crisp #FFFFFF Quote Specification Form (#quote-form-card) */}
          <div className="lg:col-span-7">
            <div
              id="quote-form-card"
              className="scroll-mt-28 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-7 shadow-[0_12px_32px_-20px_rgba(15,31,54,0.12)] md:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE3EC] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-[2px] w-5 bg-[#B91C1C]" aria-hidden="true" />
                  <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#475569]">
                    Site Quote Specification
                  </span>
                </div>
                <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#0F1F36]">
                  48h Written Proposal
                </span>
              </div>
              <h2 className={cn(HEADING, "mt-5 text-[1.75rem] leading-tight text-[#0F1F36]")}>Your requirements</h2>
              <p className="mt-2 text-[0.9rem] text-[#475569]">
                All fields marked <span className="font-semibold text-[#B91C1C]">*</span> are required.
              </p>
              <EnquiryForm variant="quote" className="mt-7" id="quote-form" />
              <p className="mt-4 text-xs leading-relaxed text-[#475569]">
                We use your details only to prepare your quote and arrange your free site risk assessment check.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Horizontal 4-Step Navy Mobilisation Bar ── */}
      <section
        aria-labelledby="corporate-quote-process"
        data-surface="dark"
        className="border-t border-[#0F1F36] bg-[#0F1F36] py-16 text-[#FFFFFF] md:py-20"
      >
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#CBD5E1]">
                  01–04 · Mobilisation Protocol
                </p>
              </div>
              <h2
                id="corporate-quote-process"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.85rem,1.25rem+1.7vw,2.6rem)] leading-[1.1] text-[#FFFFFF]",
                )}
              >
                From enquiry to boots on site
              </h2>
            </div>
            <p className="max-w-md text-[0.92rem] leading-[1.64] text-[#CBD5E1]">
              One accountable operations desk managing your site assessment, written quote, briefing and live 24/7
              oversight.
            </p>
          </div>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li
                key={step.title}
                className="rounded-lg border border-white/15 border-t-2 border-t-[#B91C1C] bg-[#162B4A] p-6"
              >
                <span className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.11em] tabular text-[#CBD5E1]">
                  STEP {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={cn(HEADING, "mt-3 text-[1.1rem] leading-snug text-[#FFFFFF]")}>{step.title}</h3>
                <p className="mt-2.5 text-[0.9rem] leading-[1.64] text-[#CBD5E1]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 4: Swiss (Stark Pure-White Collapsed-1px Architectural Grid)
   ────────────────────────────────────────────────────────────────────────── */

function SwissQuote() {
  const WRAP = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
  const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";

  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      <JsonLd data={breadcrumbJsonLd(QUOTE_BREADCRUMBS)} />

      {/* ── Swiss Masthead + 12-Col Hairline-Divided Split ── */}
      <section aria-labelledby="swiss-quote-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] pb-16 pt-8 md:pb-20 md:pt-12">
        <div className={WRAP}>
          {/* 3-cell hairline masthead rule */}
          <div className="grid grid-cols-1 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 py-2.5 sm:pr-5">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2">
                  <li>
                    <Link href="/" className={cn("text-[#525252] transition-colors hover:text-[#0A0A0A]", FOCUS)}>
                      HOME
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-[#0A0A0A]">
                    GET A QUOTE
                  </li>
                </ol>
              </nav>
            </div>
            <div className="flex items-center py-2.5 sm:justify-center sm:px-5">
              <span className="tabular">
                GUARDS FROM {pricing.guard.from}/HR · K9 FROM {pricing.dog.from}/HR
              </span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-end sm:pl-5">
              <span>48H WRITTEN PROPOSAL</span>
            </div>
          </div>

          {/* Tight Display Heading Row */}
          <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#525252]">
                <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                <span className="tabular text-[#0A0A0A]">01</span>
                <span aria-hidden="true">/</span>
                <span>QUOTATION SPECIFICATION</span>
              </p>
              <h1
                id="swiss-quote-title"
                className="mt-4 text-[clamp(2.6rem,1.6rem+3.8vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Get a free quote
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.98rem] leading-[1.68] text-[#3F3F3F]">
                Submit your site location, risk profile and cover hours. We arrange a free site risk assessment check
                and issue a tailored written quote within 48 hours.
              </p>
            </div>
          </div>

          {/* 12-Col Hairline-Divided Split */}
          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
            {/* Left: 3-row collapsed 1px specification ledger + mono verification strip */}
            <div className="flex flex-col bg-[#FFFFFF] lg:col-span-5">
              <div className="border-b border-[#E2E2E2] bg-[#F7F7F7] px-6 py-3.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                SPECIFICATION LEDGER
              </div>

              <ol className="divide-y divide-[#E2E2E2]">
                <li className="bg-[#FFFFFF] p-6 md:p-7">
                  <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    <span className="tabular text-[#0A0A0A]">01</span> / FREE SITE CHECK
                  </p>
                  <h2 className="mt-3 text-[1.12rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">
                    Free Site Risk Assessment Check
                  </h2>
                  <p className="mt-2 text-[0.92rem] leading-[1.64] text-[#3F3F3F]">
                    On-site inspection of access gates, fencing, lighting and high-risk compounds at zero cost and zero
                    obligation.
                  </p>
                </li>

                <li className="bg-[#FFFFFF] p-6 md:p-7">
                  <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    <span className="tabular text-[#0A0A0A]">02</span> / 48H PROPOSAL
                  </p>
                  <h2 className="mt-3 text-[1.12rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">
                    Written Quote in 48 Hours
                  </h2>
                  <p className="mt-2 text-[0.92rem] leading-[1.64] text-[#3F3F3F]">
                    Static SIA guards from{" "}
                    <span className="font-bold tabular text-[#0A0A0A]">{pricing.guard.from}/hr</span> and NASDU Level 2
                    patrol dog teams from{" "}
                    <span className="font-bold tabular text-[#0A0A0A]">{pricing.dog.from}/hr</span>. Exact rate
                    confirmed in writing.
                  </p>
                </li>

                <li data-surface="dark" className="bg-[#0A0A0A] p-6 text-[#FFFFFF] md:p-7">
                  <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#D4D4D4]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    <span className="tabular text-[#FFFFFF]">03</span> / URGENT DISPATCH
                  </p>
                  <h2 className="mt-3 text-[1.12rem] font-bold tracking-[-0.015em] text-[#FFFFFF]">
                    Need Cover Tonight?
                  </h2>
                  <p className="mt-2 text-[0.92rem] leading-[1.64] text-[#D4D4D4]">
                    Call the 24/7 UK control room directly or message WhatsApp dispatch with your site postcode.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <a
                      href={contact.phone.href}
                      className={cn(
                        "inline-flex h-10 items-center gap-2 rounded-none bg-[#FFFFFF] px-4 font-mono text-[0.8rem] font-bold tabular text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5]",
                        FOCUS_DARK,
                      )}
                    >
                      <Icon name="phone" size={14} />
                      {contact.phone.display}
                    </a>
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "inline-flex h-10 items-center gap-2 rounded-none border border-white/30 px-4 font-mono text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-white/10",
                        FOCUS_DARK,
                      )}
                    >
                      WHATSAPP ↗
                    </a>
                  </div>
                </li>
              </ol>

              {/* Mono verification strip */}
              <div className="mt-auto border-t border-[#E2E2E2] bg-[#F7F7F7]">
                <div className="border-b border-[#E2E2E2] px-6 py-2.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                  VERIFIED COMPLIANCE RECORD
                </div>
                <ul className="grid grid-cols-3 gap-px bg-[#E2E2E2] font-mono text-[0.68rem] uppercase tracking-[0.08em]">
                  <li className="bg-[#FFFFFF]">
                    <a
                      href={accreditations.sia.registerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "flex h-full flex-col justify-between p-4 text-[#0A0A0A] transition-colors hover:bg-[#F7F7F7]",
                        FOCUS,
                      )}
                    >
                      <span className="font-bold">SIA ACS ↗</span>
                      <span className="mt-1 text-[#525252]">APPROVED</span>
                    </a>
                  </li>
                  <li className="bg-[#FFFFFF]">
                    <a
                      href={accreditations.nasdu.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "flex h-full flex-col justify-between p-4 text-[#0A0A0A] transition-colors hover:bg-[#F7F7F7]",
                        FOCUS,
                      )}
                    >
                      <span className="font-bold">NASDU ↗</span>
                      <span className="mt-1 tabular text-[#525252]">{accreditations.nasdu.membership}</span>
                    </a>
                  </li>
                  <li className="bg-[#FFFFFF] p-4 text-[#0A0A0A]">
                    <span className="block font-bold">ICO &amp; BS 7858</span>
                    <span className="mt-1 block text-[#525252]">REGISTERED</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right: Stark square #FFFFFF bordered quote form (#quote-form-card) */}
            <div className="bg-[#FFFFFF] lg:col-span-7">
              <div
                id="quote-form-card"
                style={{ boxShadow: "none" }}
                className="scroll-mt-28 rounded-none border-0 bg-[#FFFFFF] p-7 md:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E2E2] pb-4 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                  <span className="flex items-center gap-2 text-[#0A0A0A]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    02 / QUOTE FORM
                  </span>
                  <span className="text-[#525252]">REQUIRED FIELDS MARKED *</span>
                </div>
                <h2 className="mt-5 text-[1.85rem] font-bold leading-tight tracking-[-0.03em] text-[#0A0A0A]">
                  Your requirements
                </h2>
                <p className="mt-1.5 text-[0.9rem] text-[#3F3F3F]">
                  All fields marked <span className="font-bold text-[#C81E1E]">*</span> are required.
                </p>
                <EnquiryForm variant="quote" className="mt-7" id="quote-form" />
                <p className="mt-4 font-mono text-[0.7rem] leading-relaxed text-[#525252]">
                  We use your details only to prepare your quote and arrange your free site risk assessment check.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4-Col Hairline Deployment Table ── */}
      <section aria-labelledby="swiss-quote-process" className="bg-[#F7F7F7] py-16 md:py-22">
        <div className={WRAP}>
          <div className="grid items-end gap-6 border-b border-[#E2E2E2] pb-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#525252]">
                <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                <span className="tabular text-[#0A0A0A]">03</span>
                <span aria-hidden="true">/</span>
                <span>DEPLOYMENT PROTOCOL</span>
              </p>
              <h2
                id="swiss-quote-process"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                From first brief to boots on site.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.94rem] leading-[1.66] text-[#3F3F3F]">
                Four audited stages from initial site enquiry to SIA officers and NASDU Level 2 dog teams operating on
                site.
              </p>
            </div>
          </div>

          <ol className="mt-8 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="flex flex-col bg-[#FFFFFF] p-6 md:p-7">
                <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.11em] tabular text-[#525252]">
                  {SWISS_STEP_CODES[i] ?? `0${i + 1}`}
                </span>
                <h3 className="mt-4 text-[1.1rem] font-bold leading-snug tracking-[-0.015em] text-[#0A0A0A]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-[1.64] text-[#3F3F3F]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 5: Heritage (Deep British Pine, Warm Linen & Muted Brass Executive)
   ────────────────────────────────────────────────────────────────────────── */

function HeritageQuote() {
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
  const EYEBROW_DARK = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]";
  const EYEBROW_LIGHT = "font-mono text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[#785C34]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162420]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A87A]";

  return (
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
      <JsonLd data={breadcrumbJsonLd(QUOTE_BREADCRUMBS)} />

      {/* ── Deep British Pine Header Banner ── */}
      <section
        aria-labelledby="heritage-quote-title"
        data-surface="dark"
        className="bg-[#162420] py-12 text-[#FCFBFA] md:py-16"
      >
        <div className={WRAP}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.11em] text-[#D4DCD8]">
              <li>
                <Link href="/" className={cn("transition-colors hover:text-[#FCFBFA]", FOCUS_DARK)}>
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#FCFBFA]">
                Get a quote
              </li>
            </ol>
          </nav>

          <div className="mt-7 max-w-3xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]" />
              <p className={EYEBROW_DARK}>Free Site Risk Assessment · 48-Hour Written Quote</p>
            </div>
            <h1
              id="heritage-quote-title"
              className={cn(
                SERIF,
                "mt-5 text-[clamp(2.5rem,1.45rem+3.4vw,4.35rem)] leading-[1.06] text-balance text-[#FCFBFA]",
              )}
            >
              Arrange a tailored site quote
            </h1>
            <p className="mt-5 max-w-2xl text-[1.04rem] leading-[1.72] text-[#D4DCD8]">
              Share your site details and required cover. We arrange a complimentary site risk assessment check and
              prepare a clear written proposal within 48 hours, with no obligation.
            </p>
          </div>
        </div>
      </section>

      {/* ── Warm Linen Body: Ivory Assurance Cards + Deep Pine Urgent Callout + Ivory Quote Form ── */}
      <section aria-label="Quote assurances and specification form" className="bg-[#F5F3EE] py-14 md:py-20">
        <div className={WRAP}>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Ivory Assurance Cards + Deep Pine Urgent Callout */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-6">
                <span aria-hidden="true" className="block h-[2px] w-7 bg-[#9A7B4F]" />
                <p className={cn(EYEBROW_LIGHT, "mt-3.5")}>01 · Complimentary Inspection</p>
                <h2 className={cn(SERIF, "mt-2 text-[1.5rem] leading-tight text-[#1A1E1D]")}>
                  Free Site Risk Assessment Check
                </h2>
                <p className="mt-2.5 text-[0.94rem] leading-[1.68] text-[#4A524F]">
                  We visit your site in person to inspect boundaries, access points, lighting and risk areas before
                  planning the right mix of officers or patrol dog teams.
                </p>
              </div>

              <div className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-6">
                <span aria-hidden="true" className="block h-[2px] w-7 bg-[#9A7B4F]" />
                <p className={cn(EYEBROW_LIGHT, "mt-3.5")}>02 · Transparent Written Rates</p>
                <h2 className={cn(SERIF, "mt-2 text-[1.5rem] leading-tight text-[#1A1E1D]")}>
                  Tailored Proposal in 48 Hours
                </h2>
                <p className="mt-2.5 text-[0.94rem] leading-[1.68] text-[#4A524F]">
                  Static security guards from{" "}
                  <span className="font-semibold tabular text-[#162420]">{pricing.guard.from}/hr</span> and NASDU Level
                  2 patrol dog teams from{" "}
                  <span className="font-semibold tabular text-[#162420]">{pricing.dog.from}/hr</span>. Exact rates
                  depend on site location, hours and risk.
                </p>
              </div>

              {/* Deep Pine Urgent Callout */}
              <div
                data-surface="dark"
                className="rounded-lg border border-[#162420] border-t-2 border-t-[#C5A87A] bg-[#162420] p-7 text-[#FCFBFA]"
              >
                <p className={EYEBROW_DARK}>Urgent 24/7 Deployment</p>
                <h2 className={cn(SERIF, "mt-2.5 text-[1.6rem] leading-tight text-[#FCFBFA]")}>
                  Need cover on site tonight?
                </h2>
                <p className="mt-2.5 text-[0.92rem] leading-[1.66] text-[#D4DCD8]">
                  Speak directly with our 24/7 UK control room for short-notice K9 patrols, static guarding or waking
                  watch.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md bg-[#FCFBFA] px-5 text-[0.9rem] font-semibold tabular text-[#162420] transition-colors hover:bg-[#ECE9E0]",
                      FOCUS_DARK,
                    )}
                  >
                    <Icon name="phone" size={15} />
                    {contact.phone.display}
                  </a>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md border border-white/25 px-4 text-[0.88rem] font-medium text-[#FCFBFA] transition-colors hover:border-[#C5A87A] hover:bg-white/10",
                      FOCUS_DARK,
                    )}
                  >
                    <Icon name="whatsapp" size={15} className="text-[#4ADE80]" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Composed Ivory Quote Card (#quote-form-card) */}
            <div className="lg:col-span-7">
              <div
                id="quote-form-card"
                className="scroll-mt-28 rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#9A7B4F] bg-[#FCFBFA] p-7 md:p-10"
              >
                <p className={EYEBROW_LIGHT}>Site Requirements · 48-Hour Proposal</p>
                <h2 className={cn(SERIF, "mt-3 text-[2rem] leading-[1.12] text-[#1A1E1D]")}>Your requirements</h2>
                <p className="mt-2 text-[0.92rem] text-[#4A524F]">
                  All fields marked <span className="font-semibold text-[#B91C1C]">*</span> are required.
                </p>
                <EnquiryForm variant="quote" className="mt-7" id="quote-form" />
                <p className="mt-4 text-xs leading-relaxed text-[#4A524F]">
                  We use your details only to prepare your quote and arrange your free site risk assessment check.
                </p>
              </div>
            </div>
          </div>

          {/* Verified Accreditation Plaques */}
          <ul className="mt-14 grid gap-5 sm:grid-cols-3" aria-label="Verified accreditations">
            <li>
              <a
                href={accreditations.sia.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex h-full items-center gap-4 rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-5 transition-colors hover:border-[#9A7B4F]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-[#E0DDD4] bg-[#FFFFFF] p-1.5">
                  <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-9 w-auto" />
                </span>
                <span>
                  <span className="block text-[0.95rem] font-semibold text-[#1A1E1D]">{accreditations.sia.name}</span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#785C34]">
                    Home Office register ↗
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={accreditations.nasdu.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex h-full items-center gap-4 rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-5 transition-colors hover:border-[#9A7B4F]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex h-12 w-14 shrink-0 items-center justify-center rounded border border-[#E0DDD4] bg-[#FFFFFF] px-1.5">
                  <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-auto w-full" />
                </span>
                <span>
                  <span className="block text-[0.95rem] font-semibold text-[#1A1E1D]">
                    NASDU Member {accreditations.nasdu.membership}
                  </span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#785C34]">
                    Level 2 Award · Certificate ↗
                  </span>
                </span>
              </a>
            </li>
            <li>
              <div className="flex h-full items-center gap-4 rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-5">
                <span className="flex h-12 w-14 shrink-0 items-center justify-center rounded border border-[#E0DDD4] bg-[#FFFFFF] px-1.5">
                  <Image src={accreditations.ico.logo} alt="" width={400} height={225} className="h-6 w-auto object-contain" />
                </span>
                <span>
                  <span className="block text-[0.95rem] font-semibold text-[#1A1E1D]">ICO &amp; BS 7858 Vetted</span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#4A524F]">
                    Guard Dogs Act 1975 · BS 8517-1
                  </span>
                </span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* ── 4-Col Ivory Mobilisation Bar with Brass Numerals ── */}
      <section aria-labelledby="heritage-quote-process" className="border-t border-[#E0DDD4] bg-[#FCFBFA] py-20 md:py-24">
        <div className={WRAP}>
          <div className="max-w-2xl">
            <p className={EYEBROW_LIGHT}>Mobilisation Process</p>
            <h2
              id="heritage-quote-process"
              className={cn(
                SERIF,
                "mt-4 text-[clamp(1.95rem,1.25rem+2vw,2.9rem)] leading-[1.1] text-[#1A1E1D]",
              )}
            >
              From first call to boots on site.
            </h2>
          </div>

          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] p-6">
                <span aria-hidden="true" className="block h-[2px] w-7 bg-[#9A7B4F]" />
                <span className={cn(SERIF, "mt-4 block text-[2.1rem] leading-none tabular text-[#785C34]")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3.5 text-[1.06rem] font-semibold leading-snug text-[#1A1E1D]">{step.title}</h3>
                <p className="mt-2 text-[0.91rem] leading-[1.66] text-[#4A524F]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme Switcher Export
   ────────────────────────────────────────────────────────────────────────── */

export function QuoteView() {
  const { theme } = useSiteTheme();

  switch (theme) {
    case "2":
      return <MinimalQuote />;
    case "3":
      return <CorporateQuote />;
    case "4":
      return <SwissQuote />;
    case "5":
      return <HeritageQuote />;
    default:
      return <ClassicQuote />;
  }
}
