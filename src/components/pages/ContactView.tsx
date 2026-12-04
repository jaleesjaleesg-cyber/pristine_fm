"use client";

import Link from "next/link";
import { useState } from "react";
import { useSiteTheme } from "@/components/theme/ThemeProvider";
import { Breadcrumbs, Eyebrow } from "@/components/ui/Section";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ContactCards } from "@/components/sections/ContactCards";
import { CoverageSection } from "@/components/sections/shared";
import { CoverageMap } from "@/components/sections/CoverageMap";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";
import { Icon, type IconName } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { accreditations, company, contact, coverageAreas, offices, whatsappLink } from "@/content/site";
import { manchesterHub } from "@/content/manchester";
import { photos } from "@/content/media";
import { cn } from "@/lib/cn";

const CONTACT_BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact-us/" },
];

type Channel = {
  code: string;
  label: string;
  value: string;
  href: string;
  note: string;
  icon: IconName;
  primary?: boolean;
  external?: boolean;
};

const CHANNELS: readonly Channel[] = [
  {
    code: "24/7 FREEPHONE",
    label: "24/7 Control Room",
    value: contact.phone.display,
    href: contact.phone.href,
    note: "Free to call, day and night",
    icon: "phone",
    primary: true,
  },
  {
    code: "WHATSAPP",
    label: "WhatsApp Dispatch (24/7)",
    value: contact.whatsapp.display,
    href: whatsappLink(),
    note: "Send site photos and details",
    icon: "whatsapp",
    external: true,
  },
  {
    code: "MOBILE",
    label: "Operations Mobile",
    value: contact.mobile.display,
    href: contact.mobile.href,
    note: "Direct operations desk line",
    icon: "phone",
  },
  {
    code: "EMAIL",
    label: "Control Room Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    note: "Site plans, tenders and written enquiries",
    icon: "mail",
  },
];

const OFFICE_CODES: Record<string, string> = {
  London: "LDN · HQ",
  Manchester: "MCR · HUB",
  Wetherby: "YKS · OPS",
};

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic (Refined Obsidian Dark)
   ────────────────────────────────────────────────────────────────────────── */

function ClassicContact() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pb-20 text-white md:pb-28">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <HeroBackdrop photo={photos.dogUnitAudi} opacity={0.4} />
        </div>
        <div className="wrap pt-[calc(var(--header-h)+40px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+56px)]">
          <Breadcrumbs items={[{ name: "Contact", path: "/contact-us/" }]} />
          <div className="mt-10 grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow>24/7 Control Room</Eyebrow>
              <h1 className="mt-6 font-display text-[clamp(2.6rem,1.5rem+4.6vw,5.4rem)] text-white">
                <SplitWords text="Talk to the control room" immediate delay={0.1} />
              </h1>
              <Reveal delay={0.3}>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#C4C4C4] md:text-xl">
                  Questions, urgent cover or a quote. Send the form and we reply within 24 hours, or call any time day
                  or night.
                </p>
              </Reveal>
              <Reveal delay={0.4} className="mt-10">
                <ContactCards />
              </Reveal>
            </div>
            <Reveal delay={0.2} className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-2xl border border-line-strong bg-night-2/90 p-6 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl md:p-8">
                <h2 className="font-display text-3xl text-white">Send us a message</h2>
                <p className="mt-2 text-[#C4C4C4]">Tell us about your site and what you need.</p>
                <EnquiryForm variant="contact" className="mt-7" id="contact-form" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <CoverageSection />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 2: Minimal (Warm Alabaster Editorial Consultation Desk)
   ────────────────────────────────────────────────────────────────────────── */

function MinimalContact() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
  const META = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#5C5C5C]";
  const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]";

  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
      <JsonLd data={breadcrumbJsonLd(CONTACT_BREADCRUMBS)} />

      {/* ── Editorial Consultation Desk Split ── */}
      <section aria-labelledby="minimal-contact-title" className="bg-[#FAF9F6] pb-20 pt-10 md:pb-28 md:pt-14">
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
                Contact
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Heading, hairline direct-contact list & 3-office hairline directory */}
            <div className="lg:col-span-6">
              <p className={META}>24/7 UK Control Room · Direct Desk</p>
              <h1
                id="minimal-contact-title"
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.5rem,1.45rem+3.4vw,4.35rem)] leading-[1.06] text-balance text-[#171717]",
                )}
              >
                Talk to the control room
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-[1.05rem] leading-[1.72] text-[#4A4A4A]">
                Questions, urgent cover tonight or a free site risk assessment. Send the form and we reply within 24
                hours, or contact our UK control room directly at any hour.
              </p>

              {/* Hairline direct-contact list */}
              <ul className="mt-10 divide-y divide-[#E6E4DE] border-y border-[#E6E4DE]" aria-label="Direct contact channels">
                {CHANNELS.map((ch) => (
                  <li key={ch.code}>
                    <a
                      href={ch.href}
                      {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={cn(
                        "group flex flex-col gap-2 py-5 transition-colors hover:bg-[#F3F1EC]/70 sm:flex-row sm:items-center sm:justify-between sm:px-3",
                        FOCUS,
                      )}
                    >
                      <div className="min-w-0">
                        <span className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-[#5C5C5C]">
                          <Icon
                            name={ch.icon}
                            size={14}
                            className={ch.icon === "whatsapp" ? "text-[#15803D]" : "text-[#171717]"}
                          />
                          {ch.label}
                        </span>
                        <span className="mt-1 block text-[0.88rem] text-[#4A4A4A]">{ch.note}</span>
                      </div>
                      <span className="flex shrink-0 items-center gap-2 text-[1.08rem] font-semibold tabular text-[#171717] [overflow-wrap:anywhere] sm:text-right sm:text-[1.15rem]">
                        {ch.value}
                        <Icon
                          name={ch.external ? "arrowUpRight" : "arrowRight"}
                          size={15}
                          className="shrink-0 text-[#5C5C5C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#171717]"
                        />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              {/* 3-office hairline directory */}
              <div className="mt-10">
                <p className={META}>Regional Offices</p>
                <ul className="mt-4 grid gap-6 border-t border-[#E6E4DE] pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#E6E4DE]">
                  {offices.map((office, idx) => (
                    <li
                      key={office.city}
                      className={cn(
                        "flex flex-col",
                        idx === 0 && "sm:pr-5",
                        idx === 1 && "sm:px-5",
                        idx === 2 && "sm:pl-5",
                      )}
                    >
                      <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#171717]">
                        {office.city}
                      </p>
                      <address className="mt-2.5 text-[0.86rem] not-italic leading-[1.65] text-[#4A4A4A]">
                        {office.lines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                      {office.city === "Manchester" && (
                        <Link
                          href="/manchester/"
                          className={cn(
                            "mt-auto inline-flex items-center gap-1 pt-3.5 text-[0.82rem] font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 transition-colors hover:decoration-[#171717]",
                            FOCUS,
                          )}
                        >
                          Manchester hub <Icon name="arrowRight" size={13} />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Crisp #FFFFFF hairline-bordered message form card */}
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7 md:p-9">
                <p className={META}>Written Enquiry · Reply Within 24 Hours</p>
                <h2 className={cn(SERIF, "mt-3 text-[2rem] leading-[1.12] text-[#171717]")}>Send us a message</h2>
                <p className="mt-2.5 text-[0.95rem] leading-[1.65] text-[#4A4A4A]">
                  Tell us about your site, postcode and the hours you need covered.
                </p>
                <EnquiryForm variant="contact" className="mt-7" id="contact-form" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Flat Warm-Stone Coverage Band ── */}
      <section aria-labelledby="minimal-contact-coverage" className="border-t border-[#E6E4DE] bg-[#F3F1EC] py-20 md:py-24">
        <div className={WRAP}>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className={META}>UK Coverage</p>
              <h2
                id="minimal-contact-coverage"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#171717]",
                )}
              >
                Local teams. National reach.
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.7] text-[#4A4A4A]">
                SIA-licensed officers and NASDU Level 2 dog handlers deploying across England and Scotland — coordinated
                from our London, Manchester and Wetherby offices.
              </p>

              <ul className="mt-8 grid grid-cols-2 gap-x-6 sm:grid-cols-3" aria-label="Coverage areas">
                {coverageAreas.map((area) => {
                  const isActive = activeRegion === area;
                  return (
                    <li key={area}>
                      <button
                        type="button"
                        onClick={() => setActiveRegion(isActive ? null : area)}
                        onMouseEnter={() => setActiveRegion(area)}
                        onMouseLeave={() => setActiveRegion(null)}
                        onFocus={() => setActiveRegion(area)}
                        onBlur={() => setActiveRegion(null)}
                        aria-pressed={isActive}
                        className={cn(
                          "flex w-full items-center gap-2.5 border-b border-[#D6D3CB] py-3 text-left text-[0.92rem] transition-colors",
                          isActive ? "font-semibold text-[#171717]" : "text-[#4A4A4A] hover:text-[#171717]",
                          FOCUS,
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                            isActive ? "bg-[#171717]" : "bg-[#9E9B93]",
                          )}
                        />
                        {area}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href="/get-a-quote/"
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-md bg-[#171717] px-5 text-[0.9rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                    FOCUS,
                  )}
                >
                  Request a site quote
                  <Icon name="arrowRight" size={15} />
                </Link>
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                  {company.yearsProtecting} years protecting UK sites
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="mx-auto w-full max-w-[440px] rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-[#E6E4DE] pb-3.5">
                  <span className={META}>Operational Footprint</span>
                  <span className="font-mono text-[0.74rem] font-medium text-[#171717]">
                    {activeRegion ?? "England & Scotland"}
                  </span>
                </div>
                <div className="mt-5">
                  <CoverageMap active={activeRegion} onHover={setActiveRegion} tone="light" />
                </div>
                <div className="mt-4 flex items-center justify-center gap-6 border-t border-[#E6E4DE] pt-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#171717]" aria-hidden="true" />
                    Coverage area
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rotate-45 border border-[#171717]" aria-hidden="true" />
                    Regional office
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 3: Corporate (British Institutional Navy B2B Desk)
   ────────────────────────────────────────────────────────────────────────── */

function CorporateContact() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const activeRegion = hoveredRegion ?? selectedRegion;

  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const HEADING =
    "font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] font-bold tracking-[-0.025em]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1F36]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";

  const otherChannels = CHANNELS.filter((c) => !c.primary);
  const regionalOffices = offices.filter((o) => o.city !== "Manchester");

  return (
    <div className="bg-[#F4F6F9] text-[#334155] antialiased selection:bg-[#0F1F36] selection:text-[#FFFFFF]">
      <JsonLd data={breadcrumbJsonLd(CONTACT_BREADCRUMBS)} />

      {/* ── Deep British Navy Header Banner ── */}
      <section
        aria-labelledby="corporate-contact-title"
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
                Contact
              </li>
            </ol>
          </nav>

          <div className="mt-7 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#CBD5E1]">
                  24/7 UK Control Room &amp; Regional Offices
                </p>
              </div>
              <h1
                id="corporate-contact-title"
                className={cn(
                  HEADING,
                  "mt-4 text-[clamp(2.25rem,1.45rem+2.6vw,3.55rem)] leading-[1.08] text-balance text-[#FFFFFF]",
                )}
              >
                Talk to the control room
              </h1>
              <p className="mt-4 max-w-2xl text-[1.02rem] leading-[1.68] text-[#CBD5E1]">
                Immediate cover, free site risk assessments and commercial security enquiries handled directly by our
                24/7 UK operations desk. Written enquiries are answered within 24 hours.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-lg border border-white/15 bg-[#162B4A] p-5">
                <p className="flex items-center gap-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.11em] text-[#CBD5E1]">
                  <span className="h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                  Operations Desk Status · 24/7
                </p>
                <p className="mt-2 text-[0.9rem] leading-[1.55] text-[#E2E8F0]">
                  SIA Approved Contractor · NASDU Member {accreditations.nasdu.membership} · Offices in London,
                  Manchester &amp; Wetherby.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Structured 2-Column B2B Control Room Desk ── */}
      <section aria-label="Control room contact desk" className="bg-[#F4F6F9] py-14 md:py-20">
        <div className={cn(WRAP, "grid items-start gap-10 lg:grid-cols-12")}>
          {/* Left: Prominent Navy 24/7 Emergency Call Card + Channels + Offices */}
          <div className="space-y-5 lg:col-span-6">
            {/* Prominent Navy 24/7 Emergency Call Card */}
            <a
              href={contact.phone.href}
              data-surface="dark"
              className={cn(
                "group block rounded-lg border border-[#0F1F36] border-t-2 border-t-[#B91C1C] bg-[#0F1F36] p-6 text-[#FFFFFF] transition-colors hover:bg-[#162B4A] sm:p-7",
                FOCUS_LIGHT,
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[#CBD5E1]">
                  24/7 Freephone Control Room
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/10 text-[#FFFFFF]">
                  <Icon name="phone" size={18} />
                </span>
              </div>
              <p className={cn(HEADING, "mt-3 text-[clamp(1.85rem,1.4rem+1.2vw,2.4rem)] leading-none tabular text-[#FFFFFF]")}>
                {contact.phone.display}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[0.9rem] text-[#CBD5E1]">Free to call, day and night — urgent cover &amp; dispatch</p>
                <span className="inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-[#FFFFFF]">
                  Call now <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>

            {/* Crisp white WhatsApp / Mobile / Email cards */}
            <ul className="grid gap-4 sm:grid-cols-3" aria-label="Additional contact channels">
              {otherChannels.map((ch) => (
                <li key={ch.code}>
                  <a
                    href={ch.href}
                    {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={cn(
                      "group flex h-full flex-col rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-5 transition-colors hover:border-[#0F1F36]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#475569]">
                        {ch.code}
                      </span>
                      <Icon
                        name={ch.icon}
                        size={17}
                        className={ch.icon === "whatsapp" ? "text-[#15803D]" : "text-[#0F1F36]"}
                      />
                    </div>
                    <span className="mt-3.5 text-[0.96rem] font-bold leading-snug tabular text-[#0F1F36] [overflow-wrap:anywhere]">
                      {ch.value}
                    </span>
                    <span className="mt-1.5 text-[0.82rem] leading-snug text-[#475569]">{ch.note}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Featured Manchester Hub Card + London & Wetherby */}
            <div className="rounded-lg border border-[#DCE3EC] border-t-2 border-t-[#B91C1C] bg-[#FFFFFF] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#0F1F36]">
                  Manchester · Featured Regional Hub
                </span>
                <span className="rounded border border-[#DCE3EC] bg-[#F4F6F9] px-2.5 py-0.5 font-mono text-[0.72rem] font-semibold tabular text-[#0F1F36]">
                  {manchesterHub.postcode}
                </span>
              </div>
              <address className="mt-2.5 text-[0.95rem] font-semibold not-italic text-[#0F1F36]">
                {manchesterHub.fullAddress}
              </address>
              <p className="mt-1.5 text-[0.88rem] leading-[1.6] text-[#3D4C61]">
                Coordinating free site risk assessments, K9 patrols and SIA guarding across Greater Manchester,
                Trafford Park, Salford Quays and the wider North West.
              </p>
              <Link
                href="/manchester/"
                data-surface="dark"
                className={cn(
                  "mt-4 inline-flex items-center gap-2 rounded-md bg-[#0F1F36] px-4 py-2 text-[0.86rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                  FOCUS_LIGHT,
                )}
              >
                View Manchester hub
                <Icon name="arrowRight" size={14} />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {regionalOffices.map((office) => (
                <div key={office.city} className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#0F1F36]">
                      {office.label}
                    </p>
                    <span className="font-mono text-[0.7rem] font-medium tabular text-[#475569]">
                      {office.postcode}
                    </span>
                  </div>
                  <address className="mt-2.5 text-[0.88rem] not-italic leading-[1.6] text-[#3D4C61]">
                    {office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Crisp #FFFFFF #DCE3EC-bordered message form card */}
          <div className="lg:col-span-6">
            <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-7 shadow-[0_12px_32px_-20px_rgba(15,31,54,0.12)] md:p-9">
              <div className="flex items-center justify-between gap-3 border-b border-[#DCE3EC] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-[2px] w-5 bg-[#B91C1C]" aria-hidden="true" />
                  <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#475569]">
                    Written Enquiry Desk
                  </span>
                </div>
                <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.08em] text-[#0F1F36]">
                  24h Reply SLA
                </span>
              </div>
              <h2 className={cn(HEADING, "mt-5 text-[1.75rem] leading-tight text-[#0F1F36]")}>Send us a message</h2>
              <p className="mt-2 text-[0.94rem] leading-[1.6] text-[#3D4C61]">
                Tell us about your site location, risk profile and cover requirements.
              </p>
              <EnquiryForm variant="contact" className="mt-7" id="contact-form" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Corporate Coverage Section ── */}
      <section aria-labelledby="corporate-contact-coverage" className="border-t border-[#DCE3EC] bg-[#FFFFFF] py-16 md:py-22">
        <div className={WRAP}>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[#475569]">
                  National Deployment Footprint
                </p>
              </div>
              <h2
                id="corporate-contact-coverage"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.8rem,1.25rem+1.6vw,2.55rem)] leading-[1.12] text-balance text-[#0F1F36]",
                )}
              >
                Local management. National deployment reach.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-[1.68] text-[#3D4C61]">
                Trained SIA officers and NASDU Level 2 patrol dog teams deploying across England and Scotland from our
                offices in London, Manchester and Wetherby.
              </p>

              <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3" aria-label="Coverage areas">
                {coverageAreas.map((area) => {
                  const isPinned = selectedRegion === area;
                  const isActive = activeRegion === area;
                  return (
                    <li key={area}>
                      <button
                        type="button"
                        aria-pressed={isPinned}
                        data-surface={isActive ? "dark" : undefined}
                        onClick={() => {
                          if (isPinned) {
                            setSelectedRegion(null);
                            setHoveredRegion(null);
                          } else {
                            setSelectedRegion(area);
                          }
                        }}
                        onMouseEnter={() => setHoveredRegion(area)}
                        onMouseLeave={() => setHoveredRegion(null)}
                        onFocus={() => setHoveredRegion(area)}
                        onBlur={() => setHoveredRegion(null)}
                        className={cn(
                          "flex w-full items-center gap-2 rounded-md border px-3 py-2.5 text-left text-[0.85rem] transition-colors",
                          isActive
                            ? "border-[#0F1F36] bg-[#0F1F36] font-semibold text-[#FFFFFF]"
                            : "border-[#DCE3EC] bg-[#FFFFFF] font-medium text-[#334155] hover:border-[#0F1F36] hover:bg-[#F4F6F9] hover:text-[#0F1F36]",
                          FOCUS_LIGHT,
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 rounded-full",
                            isActive ? "bg-[#FFFFFF]" : "bg-[#64748B]",
                          )}
                        />
                        <span className="truncate">{area}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-[#DCE3EC] pb-3.5">
                  <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#475569]">
                    Operational Footprint
                  </span>
                  <span className="font-mono text-[0.76rem] font-semibold text-[#0F1F36]">
                    {activeRegion ?? "England & Scotland"}
                  </span>
                </div>
                <div className="mx-auto mt-5 w-full max-w-[420px]">
                  <CoverageMap active={activeRegion} onHover={setHoveredRegion} tone="light" />
                </div>
                <div className="mt-5 flex items-center justify-center gap-6 border-t border-[#DCE3EC] pt-4 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#475569]">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0F1F36]" aria-hidden="true" />
                    Coverage area
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rotate-45 border-[1.5px] border-[#0F1F36] bg-[#FFFFFF]" aria-hidden="true" />
                    Regional office
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 4: Swiss (Stark Pure-White Collapsed-1px Architectural Grid)
   ────────────────────────────────────────────────────────────────────────── */

function SwissContact() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const WRAP = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
  const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]";

  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      <JsonLd data={breadcrumbJsonLd(CONTACT_BREADCRUMBS)} />

      {/* ── Masthead 3-Cell Hairline Rule + Tight Display H1 ── */}
      <section aria-labelledby="swiss-contact-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] pb-14 pt-8 md:pb-20 md:pt-12">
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
                    CONTACT
                  </li>
                </ol>
              </nav>
            </div>
            <div className="flex items-center py-2.5 sm:justify-center sm:px-5">
              <span>24/7 UK CONTROL ROOM · ACTIVE</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-end sm:pl-5">
              <a
                href={contact.phone.href}
                className={cn("tabular text-[#0A0A0A] transition-colors hover:text-[#C81E1E]", FOCUS)}
              >
                FREEPHONE {contact.phone.display}
              </a>
            </div>
          </div>

          {/* Tight display heading row */}
          <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#525252]">
                <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                <span className="tabular text-[#0A0A0A]">01</span>
                <span aria-hidden="true">/</span>
                <span>CONTROL ROOM</span>
              </p>
              <h1
                id="swiss-contact-title"
                className="mt-4 text-[clamp(2.6rem,1.6rem+3.8vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Talk to the control room
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.98rem] leading-[1.68] text-[#3F3F3F]">
                Questions, urgent cover tonight or a free site risk assessment. Send the form for a reply within 24
                hours, or contact our UK control room directly at any hour.
              </p>
            </div>
          </div>

          {/* Collapsed 1px 4-column contact grid */}
          <ul
            className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2 lg:grid-cols-4"
            aria-label="Direct contact channels"
          >
            {CHANNELS.map((ch) => (
              <li key={ch.code} className={ch.primary ? "bg-[#0A0A0A]" : "bg-[#FFFFFF]"}>
                <a
                  href={ch.href}
                  data-surface={ch.primary ? "dark" : undefined}
                  {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={cn(
                    "group flex h-full flex-col rounded-none p-6 transition-colors",
                    ch.primary
                      ? "bg-[#0A0A0A] text-[#FFFFFF] hover:bg-[#1F1F1F]"
                      : "bg-[#FFFFFF] text-[#0A0A0A] hover:bg-[#F7F7F7]",
                    FOCUS,
                  )}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[0.69rem] font-medium uppercase tracking-[0.11em]">
                    <span className={cn("flex items-center gap-2", ch.primary ? "text-[#D4D4D4]" : "text-[#525252]")}>
                      {ch.primary && <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />}
                      {ch.code}
                    </span>
                    <Icon
                      name={ch.icon}
                      size={16}
                      className={
                        ch.primary
                          ? "text-[#FFFFFF]"
                          : ch.icon === "whatsapp"
                            ? "text-[#15803D]"
                            : "text-[#0A0A0A]"
                      }
                    />
                  </div>
                  <span
                    className={cn(
                      "mt-5 font-bold leading-snug tracking-[-0.02em] tabular [overflow-wrap:anywhere]",
                      ch.primary ? "text-[1.4rem] text-[#FFFFFF]" : "text-[1.12rem] text-[#0A0A0A]",
                    )}
                  >
                    {ch.value}
                  </span>
                  <span
                    className={cn(
                      "mt-2 text-[0.84rem] leading-snug",
                      ch.primary ? "text-[#D4D4D4]" : "text-[#3F3F3F]",
                    )}
                  >
                    {ch.note}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* 3-col hairline offices row */}
          <ul
            className="mt-px grid gap-px border-x border-b border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-3"
            aria-label="Regional offices"
          >
            {offices.map((office) => {
              const isManchester = office.city === "Manchester";
              return (
                <li
                  key={office.city}
                  className={cn(
                    "flex flex-col bg-[#F7F7F7] p-6",
                    isManchester && "border-t-2 border-t-[#C81E1E] bg-[#FFFFFF]",
                  )}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[0.69rem] font-medium uppercase tracking-[0.11em]">
                    <span className="flex items-center gap-2 text-[#0A0A0A]">
                      {isManchester && <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />}
                      {OFFICE_CODES[office.city] ?? office.city.toUpperCase()}
                    </span>
                    <span className="tabular text-[#525252]">{office.postcode}</span>
                  </div>
                  <h2 className="mt-3 text-[1.08rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">{office.label}</h2>
                  <address className="mt-2 text-[0.88rem] not-italic leading-[1.6] text-[#3F3F3F]">
                    {office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  {isManchester && (
                    <Link
                      href="/manchester/"
                      className={cn(
                        "mt-auto inline-flex items-center gap-1.5 pt-4 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A] underline decoration-[#C81E1E] underline-offset-4 transition-colors hover:text-[#C81E1E]",
                        FOCUS,
                      )}
                    >
                      VIEW MANCHESTER PAGE <Icon name="arrowRight" size={13} strokeWidth={2} />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Sharp square bordered message form container + operational brief */}
          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-[#F7F7F7] p-7 lg:col-span-5 lg:p-9">
              <div>
                <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#525252]">
                  <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                  <span className="tabular text-[#0A0A0A]">02</span>
                  <span aria-hidden="true">/</span>
                  <span>ENQUIRY FORM</span>
                </p>
                <h2 className="mt-4 text-[clamp(1.7rem,1.2rem+1.4vw,2.35rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#0A0A0A]">
                  Send site details directly to operations.
                </h2>
                <p className="mt-4 text-[0.94rem] leading-[1.68] text-[#3F3F3F]">
                  Include your site postcode, property type and required hours so our managers can prepare an accurate
                  response or arrange your free site risk assessment check.
                </p>

                <dl className="mt-8 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2]">
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#525252]">WRITTEN REPLY</dt>
                    <dd className="font-mono text-[0.8rem] font-semibold tabular text-[#0A0A0A]">WITHIN 24 HOURS</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#525252]">WRITTEN QUOTE</dt>
                    <dd className="font-mono text-[0.8rem] font-semibold tabular text-[#0A0A0A]">WITHIN 48 HOURS</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#525252]">CONTROL ROOM</dt>
                    <dd className="font-mono text-[0.8rem] font-semibold tabular text-[#0A0A0A]">24/7 · 365 DAYS</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-[#E2E2E2] pt-5 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#525252]">
                SIA APPROVED CONTRACTOR · NASDU MEMBER {accreditations.nasdu.membership} · ICO REGISTERED
              </div>
            </div>

            <div className="bg-[#FFFFFF] p-7 lg:col-span-7 lg:p-10">
              <div className="flex items-center justify-between border-b border-[#E2E2E2] pb-4 font-mono text-[0.7rem] uppercase tracking-[0.11em]">
                <span className="text-[#0A0A0A]">MESSAGE SPECIFICATION</span>
                <span className="text-[#525252]">DIRECT TO CONTROL ROOM</span>
              </div>
              <EnquiryForm variant="contact" className="mt-7" id="contact-form" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Crisp White UK Coverage Map Section ── */}
      <section aria-labelledby="swiss-contact-coverage" className="bg-[#FFFFFF] py-16 md:py-22">
        <div className={WRAP}>
          <div className="grid items-end gap-6 border-b border-[#E2E2E2] pb-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#525252]">
                <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                <span className="tabular text-[#0A0A0A]">03</span>
                <span aria-hidden="true">/</span>
                <span>NATIONAL COVERAGE</span>
              </p>
              <h2
                id="swiss-contact-coverage"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                UK dispatch footprint.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.94rem] leading-[1.66] text-[#3F3F3F]">
                Vetted static officers and NASDU Level 2 K9 handlers deploying across England and Scotland — coordinated
                around the clock from London, Manchester and Wetherby.
              </p>
            </div>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between border-x border-t border-[#E2E2E2] bg-[#F7F7F7] px-4 py-3 font-mono text-[0.69rem] font-medium uppercase tracking-[0.11em]">
                <span className="text-[#525252]">ACTIVE DEPLOYMENT ZONES</span>
                <span className="tabular text-[#0A0A0A]">
                  {activeRegion ? activeRegion.toUpperCase() : "11 UK REGIONS"}
                </span>
              </div>
              <ul
                className="grid grid-cols-2 gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-3"
                aria-label="Coverage areas"
              >
                {coverageAreas.map((area) => {
                  const isActive = activeRegion === area;
                  return (
                    <li key={area} className="bg-[#FFFFFF]">
                      <button
                        type="button"
                        data-surface={isActive ? "dark" : undefined}
                        onClick={() => setActiveRegion(isActive ? null : area)}
                        onMouseEnter={() => setActiveRegion(area)}
                        onMouseLeave={() => setActiveRegion(null)}
                        onFocus={() => setActiveRegion(area)}
                        onBlur={() => setActiveRegion(null)}
                        aria-pressed={isActive}
                        className={cn(
                          "flex h-full w-full items-center gap-2.5 rounded-none px-4 py-3.5 text-left text-[0.88rem] font-medium transition-colors",
                          isActive
                            ? "bg-[#0A0A0A] text-[#FFFFFF]"
                            : "bg-[#FFFFFF] text-[#0A0A0A] hover:bg-[#F7F7F7]",
                          FOCUS,
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn("h-1.5 w-1.5 shrink-0", isActive ? "bg-[#C81E1E]" : "bg-[#A3A3A3]")}
                        />
                        <span>{area}</span>
                      </button>
                    </li>
                  );
                })}
                <li className="bg-[#F7F7F7]">
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "flex h-full w-full flex-col justify-center rounded-none px-4 py-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#3F3F3F] transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                      FOCUS,
                    )}
                  >
                    <span>24/7 DISPATCH</span>
                    <span className="mt-0.5 font-semibold tabular text-current">{contact.phone.display}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#E2E2E2] bg-[#FFFFFF]">
                <div className="flex items-center justify-between gap-3 border-b border-[#E2E2E2] px-5 py-3.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                  <span className="text-[#525252]">UK DISPATCH MATRIX</span>
                  <span className="flex items-center gap-2 text-[#0A0A0A]">
                    <span
                      className={cn("h-1.5 w-1.5", activeRegion ? "bg-[#C81E1E]" : "bg-[#0A0A0A]")}
                      aria-hidden="true"
                    />
                    {activeRegion ? activeRegion.toUpperCase() : "ENGLAND & SCOTLAND"}
                  </span>
                </div>
                <div className="mx-auto max-w-[400px] p-6 sm:p-8">
                  <CoverageMap active={activeRegion} onHover={setActiveRegion} tone="light" />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-[#E2E2E2] bg-[#F7F7F7] px-5 py-3 font-mono text-[0.66rem] uppercase tracking-[0.09em] text-[#525252]">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-[#0A0A0A]" aria-hidden="true" />
                    COVERAGE PIN
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rotate-45 border border-[#0A0A0A]" aria-hidden="true" />
                    REGIONAL OFFICE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 5: Heritage (Deep British Pine, Warm Linen & Muted Brass Executive)
   ────────────────────────────────────────────────────────────────────────── */

function HeritageContact() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
  const EYEBROW_DARK = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]";
  const EYEBROW_LIGHT = "font-mono text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[#785C34]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162420]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A87A]";

  const secondaryChannels = CHANNELS.filter((c) => !c.primary);

  return (
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
      <JsonLd data={breadcrumbJsonLd(CONTACT_BREADCRUMBS)} />

      {/* ── Deep British Pine Header Banner ── */}
      <section
        aria-labelledby="heritage-contact-title"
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
                Contact
              </li>
            </ol>
          </nav>

          <div className="mt-7 max-w-3xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]" />
              <p className={EYEBROW_DARK}>24/7 UK Control Room · Direct Desk</p>
            </div>
            <h1
              id="heritage-contact-title"
              className={cn(
                SERIF,
                "mt-5 text-[clamp(2.5rem,1.45rem+3.4vw,4.35rem)] leading-[1.06] text-balance text-[#FCFBFA]",
              )}
            >
              Talk to the control room
            </h1>
            <p className="mt-5 max-w-2xl text-[1.04rem] leading-[1.72] text-[#D4DCD8]">
              Discreet, dependable support around the clock. Call our UK control room directly for urgent site cover,
              or send your details below and our management team will reply within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* ── Warm Linen Body with Composed Ivory Cards & Message Form ── */}
      <section aria-label="Direct contact channels and enquiry form" className="bg-[#F5F3EE] py-14 md:py-20">
        <div className={cn(WRAP, "grid items-start gap-10 lg:grid-cols-12 lg:gap-12")}>
          {/* Left: Deep Pine Primary Call Card + Ivory Channels + Ivory Offices */}
          <div className="space-y-5 lg:col-span-6">
            {/* Deep Pine Primary Call Card */}
            <a
              href={contact.phone.href}
              data-surface="dark"
              className={cn(
                "group block rounded-lg border border-[#162420] border-t-2 border-t-[#C5A87A] bg-[#162420] p-7 text-[#FCFBFA] transition-colors hover:bg-[#213630]",
                FOCUS_LIGHT,
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <span className={EYEBROW_DARK}>24/7 Freephone Control Room</span>
                <Icon name="phone" size={19} className="text-[#C5A87A]" />
              </div>
              <p className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.4rem+1.4vw,2.7rem)] leading-none tabular text-[#FCFBFA]")}>
                {contact.phone.display}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[0.92rem] text-[#D4DCD8]">Free to call, day and night</p>
                <span className="inline-flex items-center gap-1.5 text-[0.86rem] font-medium text-[#C5A87A]">
                  Speak with dispatch{" "}
                  <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>

            {/* Ivory contact cards with muted brass top ticks */}
            <ul className="grid gap-4 sm:grid-cols-3" aria-label="Additional contact channels">
              {secondaryChannels.map((ch) => (
                <li key={ch.code}>
                  <a
                    href={ch.href}
                    {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={cn(
                      "group flex h-full flex-col rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-5 transition-colors hover:border-[#9A7B4F]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <span aria-hidden="true" className="block h-[2px] w-7 bg-[#9A7B4F]" />
                    <div className="mt-3.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#785C34]">
                        {ch.code}
                      </span>
                      <Icon
                        name={ch.icon}
                        size={16}
                        className={ch.icon === "whatsapp" ? "text-[#15803D]" : "text-[#162420]"}
                      />
                    </div>
                    <span className="mt-3 text-[0.95rem] font-semibold leading-snug tabular text-[#1A1E1D] [overflow-wrap:anywhere]">
                      {ch.value}
                    </span>
                    <span className="mt-1.5 text-[0.82rem] leading-snug text-[#4A524F]">{ch.note}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* 3 Regional Offices in Ivory */}
            <ul className="grid gap-4 sm:grid-cols-3" aria-label="Regional offices">
              {offices.map((office) => (
                <li
                  key={office.city}
                  className="flex flex-col rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-5"
                >
                  <span aria-hidden="true" className="block h-[2px] w-7 bg-[#9A7B4F]" />
                  <p className="mt-3.5 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#162420]">
                    {office.city}
                  </p>
                  <address className="mt-2 text-[0.85rem] not-italic leading-[1.62] text-[#4A524F]">
                    {office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  {office.city === "Manchester" && (
                    <Link
                      href="/manchester/"
                      className={cn(
                        "mt-auto inline-flex items-center gap-1 pt-4 text-[0.82rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 transition-colors hover:decoration-[#162420]",
                        FOCUS_LIGHT,
                      )}
                    >
                      Manchester hub <Icon name="arrowRight" size={13} />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Composed Ivory Message Form Card */}
          <div className="lg:col-span-6">
            <div className="rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#9A7B4F] bg-[#FCFBFA] p-7 md:p-9">
              <p className={EYEBROW_LIGHT}>Written Enquiry · Reply Within 24 Hours</p>
              <h2 className={cn(SERIF, "mt-3 text-[2rem] leading-[1.12] text-[#1A1E1D]")}>Send us a message</h2>
              <p className="mt-2 text-[0.95rem] leading-[1.68] text-[#4A524F]">
                Share your site location and requirements. Our team will follow up directly.
              </p>
              <EnquiryForm variant="contact" className="mt-7" id="contact-form" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Warm-Stone Coverage Band ── */}
      <section aria-labelledby="heritage-contact-coverage" className="border-t border-[#E0DDD4] bg-[#FCFBFA] py-20 md:py-24">
        <div className={WRAP}>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className={EYEBROW_LIGHT}>UK Coverage</p>
              <h2
                id="heritage-contact-coverage"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#1A1E1D]",
                )}
              >
                Local offices. National reach.
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.7] text-[#4A524F]">
                SIA-licensed officers and NASDU Level 2 dog handlers ready to deploy across England and Scotland —
                coordinated from London, Manchester and Wetherby.
              </p>

              <ul className="mt-8 grid grid-cols-2 gap-x-6 sm:grid-cols-3" aria-label="Coverage areas">
                {coverageAreas.map((area) => {
                  const isActive = activeRegion === area;
                  return (
                    <li key={area}>
                      <button
                        type="button"
                        onClick={() => setActiveRegion(isActive ? null : area)}
                        onMouseEnter={() => setActiveRegion(area)}
                        onMouseLeave={() => setActiveRegion(null)}
                        onFocus={() => setActiveRegion(area)}
                        onBlur={() => setActiveRegion(null)}
                        aria-pressed={isActive}
                        className={cn(
                          "flex w-full items-center gap-2.5 border-b border-[#E0DDD4] py-3 text-left text-[0.92rem] transition-colors",
                          isActive ? "font-semibold text-[#162420]" : "text-[#4A524F] hover:text-[#1A1E1D]",
                          FOCUS_LIGHT,
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                            isActive ? "bg-[#9A7B4F]" : "bg-[#B8B2A4]",
                          )}
                        />
                        {area}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="mx-auto w-full max-w-[460px] rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-[#E0DDD4] pb-3.5">
                  <span className={EYEBROW_LIGHT}>Operational Footprint</span>
                  <span className="font-mono text-[0.74rem] font-medium text-[#1A1E1D]">
                    {activeRegion ?? "England & Scotland"}
                  </span>
                </div>
                <div className="mt-5">
                  <CoverageMap active={activeRegion} onHover={setActiveRegion} tone="light" />
                </div>
                <div className="mt-4 flex items-center justify-center gap-6 border-t border-[#E0DDD4] pt-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#4A524F]">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#162420]" aria-hidden="true" />
                    Coverage area
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rotate-45 border border-[#162420]" aria-hidden="true" />
                    Regional office
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme Switcher Export
   ────────────────────────────────────────────────────────────────────────── */

export function ContactView() {
  const { theme } = useSiteTheme();

  switch (theme) {
    case "2":
      return <MinimalContact />;
    case "3":
      return <CorporateContact />;
    case "4":
      return <SwissContact />;
    case "5":
      return <HeritageContact />;
    default:
      return <ClassicContact />;
  }
}
