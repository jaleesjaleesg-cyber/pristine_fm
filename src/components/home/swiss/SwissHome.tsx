"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import {
  accreditations,
  christmas,
  company,
  contact,
  coverageAreas,
  offices,
  pricing,
  processSteps,
  welfarePoints,
  whatsappLink,
} from "@/content/site";
import { k9Faqs, k9Hub, services, type ServiceGroup } from "@/content/services";
import { manchesterHub } from "@/content/manchester";
import { photos, type PhotoKey } from "@/content/media";
import { CoverageMap } from "@/components/sections/CoverageMap";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const WRAP = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
const MONO_META = "font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#717171]";
const FOCUS_LIGHT =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]";
const FOCUS_DARK =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";

const GROUP_CODES: Record<ServiceGroup, string> = {
  dogs: "K9",
  sites: "SITES",
  guarding: "GUARDING",
  fire: "FIRE",
};

type ServiceCell = {
  code: string;
  href: string;
  title: string;
  summary: string;
  group: string;
  rate: string;
};

const activeServices: ServiceCell[] = [
  {
    code: "01",
    href: `/${k9Hub.slug}/`,
    title: k9Hub.shortTitle,
    summary: k9Hub.summary,
    group: "K9",
    rate: `FROM ${pricing.dog.from}/HR`,
  },
  ...services.map((s, idx) => ({
    code: String(idx + 2).padStart(2, "0"),
    href: `/${s.slug}/`,
    title: s.navLabel,
    summary: s.summary,
    group: GROUP_CODES[s.group],
    rate: s.priceFrom ? `FROM £${s.priceFrom.toFixed(2)}/HR` : "SITE QUOTED",
  })),
];

const methodPillars: {
  index: string;
  code: string;
  title: string;
  image: PhotoKey;
  caption: string;
  body: string;
  points: readonly [string, string];
}[] = [
  {
    index: "01",
    code: "01 / DETECT",
    title: "Detect",
    image: "handlerNight",
    caption: "NIGHT PERIMETER FOOT PATROL",
    body: "Trained patrol dogs detect movement and scent across dark boundaries, compounds and blind spots well ahead of fixed cameras or solo foot patrols.",
    points: [
      "Early perimeter alert along fence lines, yards and laydown areas",
      "Covers multi-acre, unlit commercial footprints without camera dead zones",
    ],
  },
  {
    index: "02",
    code: "02 / DETER",
    title: "Deter",
    image: "dogUnitDusk",
    caption: "MARKED K9 UNIT · DUSK DEPLOYMENT",
    body: "A liveried K9 unit, compliant entrance warning signage and an SIA-licensed handler patrolling on foot make active site protection unmistakable.",
    points: [
      "Irregular foot-patrol intervals disrupt predictable site routines",
      "Discourages opportunist theft and trespass before boundary breach",
    ],
  },
  {
    index: "03",
    code: "03 / RESPOND",
    title: "Respond",
    image: "handlerStreet",
    caption: "HANDLER CONTROL · DIRECT COMMAND",
    body: "Handlers work dogs under direct control to written assignment instructions, backed by scheduled check-ins and escalation via our 24/7 UK control room.",
    points: [
      "Time-stamped patrol records and clear morning handover logs",
      "Immediate mobile K9 back-up for static gatehouse teams overnight",
    ],
  },
];

const deploymentCodes = ["01 / BRIEF", "02 / FREE SITE CHECK", "03 / 48H QUOTE", "04 / DEPLOYMENT"] as const;

const protectedSectors = [
  {
    code: "01",
    title: "Construction sites",
    body: "Overnight, weekend and shutdown protection for excavators, generators, fuel bowsers, copper cable and site cabins.",
    href: "/construction-site-security/",
  },
  {
    code: "02",
    title: "Industrial & logistics yards",
    body: "Perimeter foot patrols across distribution hubs, loading bays, parked HGV trailers and container compounds.",
    href: "/manned-guarding/",
  },
  {
    code: "03",
    title: "Vacant commercial property",
    body: "Visible boundary patrols and logged inspections around empty warehouses, offices, pubs and redevelopment plots.",
    href: "/vacant-property-security/",
  },
  {
    code: "04",
    title: "Commercial estates & parks",
    body: "Out-of-hours perimeter, service-yard and car-park cover for business parks and multi-tenant estates.",
    href: "/commercial-property-security/",
  },
  {
    code: "05",
    title: "Utility, solar & infrastructure",
    body: "Wide-area patrols for solar farms, substations, water works, telecoms compounds and rural enabling works.",
    href: "/patrol-dogs/",
  },
  {
    code: "06",
    title: "Retail parks & dealerships",
    body: "High-visibility night patrols protecting vehicle forecourts, storage compounds, retail units and yards.",
    href: "/static-site-security/",
  },
] as const;

const nightRisks: {
  code: string;
  title: string;
  body: string;
  icon: IconName;
}[] = [
  {
    code: "R-01",
    title: "Plant & machinery",
    body: "Excavators, telehandlers, generators and attachments targeted once contractors stand down.",
    icon: "crane",
  },
  {
    code: "R-02",
    title: "Fuel",
    body: "Diesel siphoned overnight from bulk bowsers, static tanks and parked heavy plant.",
    icon: "bolt",
  },
  {
    code: "R-03",
    title: "Cable & copper",
    body: "Organised metal theft stripping live builds, plant rooms and commercial yards.",
    icon: "radio",
  },
  {
    code: "R-04",
    title: "Vandalism & arson",
    body: "Deliberate damage and fire risk that halt programmes and drive up insurance costs.",
    icon: "fire",
  },
  {
    code: "R-05",
    title: "Tools & materials",
    body: "Stored stock, tools and delivered materials lifted from compounds and welfare cabins.",
    icon: "van",
  },
  {
    code: "R-06",
    title: "Trespass & squatters",
    body: "Unauthorised entry and occupation of vacant buildings, mills and unsecured plots.",
    icon: "building",
  },
];

const officeCodes: Record<string, string> = {
  London: "LDN · HQ",
  Manchester: "MCR · HUB",
  Wetherby: "YKS · OPS",
};

function SectionTag({ code, label }: { code: string; label: string }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#717171]">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
      <span className="tabular text-[#0A0A0A]">{code}</span>
      <span aria-hidden="true">/</span>
      <span>{label}</span>
    </p>
  );
}

function SwissFaqIndex() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="border-t border-[#E2E2E2]">
      {k9Faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        const btnId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;

        return (
          <div key={faq.q} className="border-b border-[#E2E2E2]">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className={cn(
                  "group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-150 hover:bg-[#F7F7F7] sm:px-3",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-[0.72rem] font-medium tabular text-[#717171]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.02rem] font-semibold leading-snug tracking-[-0.015em] text-[#0A0A0A] sm:text-[1.08rem]">
                    {faq.q}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-none border font-mono text-[0.95rem] leading-none transition-colors duration-150",
                    isOpen
                      ? "border-[#0A0A0A] bg-[#0A0A0A] text-[#FFFFFF]"
                      : "border-[#E2E2E2] bg-[#FFFFFF] text-[#0A0A0A] group-hover:border-[#0A0A0A]",
                  )}
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="border-t border-[#E2E2E2]/70 bg-[#F7F7F7] px-4 py-5 sm:pl-[3.6rem] sm:pr-8"
              >
                <p className="max-w-2xl text-[0.95rem] leading-[1.7] text-[#4A4A4A]">{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function SwissHome() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const showChristmas = new Date() <= new Date(christmas.showUntil);

  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      <JsonLd data={faqJsonLd(k9Faqs)} />

      {/* ── 1. Swiss Typographic Masthead Hero ── */}
      <section
        aria-labelledby="swiss-hero-title"
        className="border-b border-[#E2E2E2] bg-[#FFFFFF] pt-8 lg:pt-12"
      >
        <div className={WRAP}>
          {/* Full-width 3-spec metadata rule above H1 */}
          <div className="grid grid-cols-1 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] font-mono text-[0.69rem] font-medium uppercase tracking-[0.11em] text-[#4A4A4A] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 py-2.5 sm:pr-5">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              <span className="text-[#0A0A0A]">SIA APPROVED CONTRACTOR</span>
            </div>
            <div className="flex items-center justify-between gap-2 py-2.5 sm:justify-center sm:px-5">
              <span>NASDU MEMBER {accreditations.nasdu.membership}</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-end sm:pl-5">
              <a
                href={contact.phone.href}
                className={cn(
                  "inline-flex items-center gap-2 tabular text-[#0A0A0A] transition-colors hover:text-[#C81E1E]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="text-[#717171]">24/7 UK CONTROL ROOM ·</span>
                <span>{contact.phone.display}</span>
              </a>
            </div>
          </div>

          {/* Commanding Neo-Grotesk Display Statement */}
          <div className="py-8 lg:py-10">
            <h1
              id="swiss-hero-title"
              className="text-[clamp(2.6rem,1.4rem+4vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#0A0A0A] text-balance"
            >
              K9 patrol units &amp; commercial site security.
            </h1>
          </div>

          {/* Sharp 12-column hairline-divided grid */}
          <div className="grid border-t border-[#E2E2E2] lg:grid-cols-12">
            {/* Left 5 cols: Operational brief + square CTAs + tabular metrics strip */}
            <div className="flex flex-col justify-between py-8 lg:col-span-5 lg:border-r lg:border-[#E2E2E2] lg:py-10 lg:pr-10">
              <div>
                <p className="text-[1rem] leading-[1.66] text-[#4A4A4A] lg:text-[1.04rem]">
                  Trained patrol dogs worked by SIA-licensed, NASDU Level 2 handlers alongside BS 7858 vetted static
                  guards across England and Scotland. Built for construction sites, vacant property, logistics yards and
                  commercial estates under 24/7 control room oversight.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/get-a-quote/"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2.5 rounded-none bg-[#0A0A0A] px-6 text-[0.92rem] font-semibold tracking-[-0.01em] text-[#FFFFFF] transition-colors duration-150 hover:bg-[#262626]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Request quote
                    <Icon name="arrowRight" size={15} strokeWidth={2} />
                  </Link>
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2.5 rounded-none border border-[#0A0A0A] bg-[#FFFFFF] px-5 font-mono text-[0.86rem] font-medium tabular text-[#0A0A0A] transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="phone" size={14} strokeWidth={1.8} />
                    <span>{contact.phone.display}</span>
                  </a>
                </div>
              </div>

              {/* Compact 3-cell hairline tabular metrics strip */}
              <dl className="mt-10 grid grid-cols-3 gap-px border border-[#E2E2E2] bg-[#E2E2E2]">
                <div className="bg-[#FFFFFF] p-3.5 sm:p-4">
                  <dd className="text-[1.15rem] font-bold leading-none tracking-[-0.03em] tabular text-[#0A0A0A] sm:text-[1.35rem]">
                    {company.yearsProtecting}+ YRS
                  </dd>
                  <dt className="mt-1.5 font-mono text-[0.64rem] font-medium uppercase tracking-[0.09em] text-[#717171]">
                    UK Service
                  </dt>
                </div>
                <div className="bg-[#FFFFFF] p-3.5 sm:p-4">
                  <dd className="text-[1.15rem] font-bold leading-none tracking-[-0.03em] tabular text-[#0A0A0A] sm:text-[1.35rem]">
                    {pricing.guard.from}/HR
                  </dd>
                  <dt className="mt-1.5 font-mono text-[0.64rem] font-medium uppercase tracking-[0.09em] text-[#717171]">
                    Guards From
                  </dt>
                </div>
                <div className="bg-[#FFFFFF] p-3.5 sm:p-4">
                  <dd className="text-[1.15rem] font-bold leading-none tracking-[-0.03em] tabular text-[#0A0A0A] sm:text-[1.35rem]">
                    {pricing.dog.from}/HR
                  </dd>
                  <dt className="mt-1.5 font-mono text-[0.64rem] font-medium uppercase tracking-[0.09em] text-[#717171]">
                    K9 Teams From
                  </dt>
                </div>
              </dl>
            </div>

            {/* Right 7 cols: Single sharp uncropped photograph + technical caption */}
            <div className="border-t border-[#E2E2E2] py-8 lg:col-span-7 lg:border-t-0 lg:py-10 lg:pl-10">
              <figure>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none border border-[#E2E2E2] bg-[#F7F7F7]">
                  <Image
                    src={photos.dogUnitAudi.src}
                    alt={photos.dogUnitAudi.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 56vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.dogUnitAudi.focus }}
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-x border-b border-[#E2E2E2] bg-[#F7F7F7] px-3.5 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#717171]">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                    FIG 01 — MARKED K9 PATROL UNIT · UK COMMERCIAL DEPLOYMENT
                  </span>
                  <span className="tabular text-[#0A0A0A]">BS 8517-1 / GDA 1975</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Collapsed 1px Services Grid ── */}
      <section
        aria-labelledby="swiss-services-title"
        className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24"
      >
        <div className={WRAP}>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E2E2E2] pb-8 lg:flex-row lg:items-end">
            <div>
              <SectionTag code="01" label="CAPABILITIES" />
              <h2
                id="swiss-services-title"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Active services
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="max-w-md text-[0.94rem] leading-[1.62] text-[#4A4A4A] lg:text-right">
                Commercial K9 patrols, SIA static guarding and fire safety cover — specified around site risk and
                backed by written assignment instructions.
              </p>
              <Link
                href="/services/"
                className={cn(
                  "inline-flex items-center gap-2 font-mono text-[0.74rem] font-medium uppercase tracking-[0.1em] text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-4 transition-colors hover:decoration-[#0A0A0A]",
                  FOCUS_LIGHT,
                )}
              >
                All service specifications
                <Icon name="arrowRight" size={14} strokeWidth={1.8} />
              </Link>
            </div>
          </div>

          {/* 9 active service cells + high-contrast Greater Manchester cell */}
          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-2 lg:grid-cols-3">
            {activeServices.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative flex flex-col justify-between rounded-none bg-[#FFFFFF] p-6 transition-colors duration-150 hover:bg-[#F7F7F7] lg:p-7",
                  FOCUS_LIGHT,
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.11em]">
                    <span className="tabular text-[#717171]">{item.code}</span>
                    <span className="border border-[#E2E2E2] bg-[#F7F7F7] px-2 py-0.5 text-[#4A4A4A] transition-colors group-hover:border-[#0A0A0A]/25 group-hover:text-[#0A0A0A]">
                      {item.group}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[1.18rem] font-bold leading-snug tracking-[-0.02em] text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-2 text-[0.91rem] leading-[1.6] text-[#4A4A4A]">{item.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E2E2E2] pt-4">
                  <span className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.09em] tabular text-[#717171]">
                    {item.rate}
                  </span>
                  <Icon
                    name="arrowRight"
                    size={16}
                    strokeWidth={1.8}
                    className="text-[#0A0A0A] transition-transform duration-150 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}

            {/* High-contrast featured cell for Greater Manchester */}
            <Link
              href="/manchester/"
              data-surface="dark"
              className={cn(
                "group relative flex flex-col justify-between rounded-none border-t-2 border-t-[#C81E1E] bg-[#0A0A0A] p-6 text-[#FFFFFF] transition-colors duration-150 hover:bg-[#161616] lg:col-span-3 lg:flex-row lg:items-center lg:gap-10 lg:px-8 lg:py-7",
                FOCUS_DARK,
              )}
            >
              <div className="lg:max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                  <span className="inline-flex items-center gap-2 text-[#FFFFFF]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    MCR · REGIONAL HUB
                  </span>
                  <span className="text-[#A3A3A3]">·</span>
                  <span className="tabular text-[#D4D4D4]">{manchesterHub.fullAddress}</span>
                </div>
                <h3 className="mt-3 text-[1.3rem] font-bold leading-tight tracking-[-0.025em] text-[#FFFFFF] lg:text-[1.45rem]">
                  Greater Manchester K9 Patrols &amp; Commercial Site Guarding
                </h3>
                <p className="mt-2 text-[0.92rem] leading-[1.6] text-[#BFBFBF]">
                  Dedicated commercial patrol dog units and SIA guarding across all ten Greater Manchester boroughs,
                  Trafford Park, Salford Quays, Airport City and the M60/M62 corridors.
                </p>
              </div>
              <div className="mt-6 flex shrink-0 items-center justify-between border-t border-[#FFFFFF]/15 pt-4 lg:mt-0 lg:border-t-0 lg:pt-0">
                <span className="inline-flex items-center gap-2.5 border border-[#FFFFFF] bg-[#FFFFFF] px-5 py-3 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-[#0A0A0A] transition-colors group-hover:bg-[#F7F7F7]">
                  View Manchester hub
                  <Icon
                    name="arrowRight"
                    size={15}
                    strokeWidth={2}
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 3. Operational Method: 01 DETECT / 02 DETER / 03 RESPOND ── */}
      <section
        aria-labelledby="swiss-method-title"
        className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24"
      >
        <div className={WRAP}>
          <div className="grid gap-6 border-b border-[#E2E2E2] pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionTag code="02" label="OPERATIONAL METHOD" />
              <h2
                id="swiss-method-title"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                01 Detect. 02 Deter. 03 Respond.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.95rem] leading-[1.65] text-[#4A4A4A]">
                Every K9 team pairs a trained patrol dog with an SIA-licensed handler holding the{" "}
                {accreditations.nasdu.handlerAward}, deployed in full compliance with the Guard Dogs Act 1975.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-3">
            {methodPillars.map((pillar) => {
              const ph = photos[pillar.image];
              return (
                <article key={pillar.title} className="flex flex-col bg-[#FFFFFF]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none border-b border-[#E2E2E2] bg-[#F7F7F7]">
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      sizes="(min-width:1024px) 32vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: ph.focus }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 lg:p-8">
                    <div className="flex items-center justify-between gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                      <span className="flex items-center gap-2 text-[#0A0A0A]">
                        <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                        {pillar.code}
                      </span>
                      <span className="text-[#717171]">{pillar.caption}</span>
                    </div>
                    <h3 className="mt-4 text-[1.6rem] font-bold leading-none tracking-[-0.03em] text-[#0A0A0A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3.5 text-[0.94rem] leading-[1.66] text-[#4A4A4A]">{pillar.body}</p>
                    <ul className="mt-auto space-y-2.5 border-t border-[#E2E2E2] pt-5 text-[0.88rem] leading-[1.55] text-[#4A4A4A]">
                      {pillar.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span className="font-mono font-bold text-[#0A0A0A]" aria-hidden="true">
                            -
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. Rate Specification & 4-Step Deployment Ledger ── */}
      <section
        aria-labelledby="swiss-rates-title"
        className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24"
      >
        <div className={WRAP}>
          <div className="grid gap-6 border-b border-[#E2E2E2] pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionTag code="03" label="RATE SPECIFICATION" />
              <h2
                id="swiss-rates-title"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Transparent rates &amp; deployment ledger.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.94rem] leading-[1.65] text-[#4A4A4A]">{pricing.note}</p>
            </div>
          </div>

          {/* Unified Architectural Specification Table */}
          <div className="mt-10 border border-[#E2E2E2]">
            {/* Side-by-side flat rate cards */}
            <div className="grid gap-px bg-[#E2E2E2] lg:grid-cols-2">
              {(["guard", "dog"] as const).map((tierKey) => {
                const tier = pricing[tierKey];
                const isDog = tierKey === "dog";
                return (
                  <div
                    key={tierKey}
                    className={cn(
                      "flex flex-col bg-[#FFFFFF] p-7 lg:p-10",
                      isDog && "border-t-2 border-t-[#C81E1E] lg:border-t-2",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E2E2] pb-4 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                      <span className="flex items-center gap-2 text-[#0A0A0A]">
                        {isDog && <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />}
                        {isDog ? "PATROL DOG & HANDLER" : "STATIC SECURITY GUARD"}
                      </span>
                      <span className="text-[#717171]">
                        {isDog ? "NASDU LEVEL 2 · BS 8517-1" : "SIA LICENSED · BS 7858"}
                      </span>
                    </div>

                    <div className="mt-7 flex flex-wrap items-baseline justify-between gap-4">
                      <div>
                        <p className={MONO_META}>HOURLY RATE SPECIFICATION</p>
                        <p className="mt-2 flex items-baseline gap-2">
                          <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#717171]">
                            FROM
                          </span>
                          <span className="text-[clamp(2.4rem,1.8rem+2vw,3.35rem)] font-bold leading-none tracking-[-0.04em] tabular text-[#0A0A0A]">
                            {tier.from}
                          </span>
                          <span className="font-mono text-[0.82rem] font-medium uppercase text-[#717171]">/ HR</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 border-y border-[#E2E2E2] bg-[#F7F7F7] px-4 py-2.5 font-mono text-[0.74rem] tabular text-[#4A4A4A]">
                      RANGE: {tier.range.toUpperCase()}
                    </div>

                    <ul className="mt-6 space-y-3 text-[0.94rem] text-[#4A4A4A]">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0A0A0A]"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                      <Link
                        href="/get-a-quote/"
                        className={cn(
                          "inline-flex h-11 items-center justify-center gap-2 rounded-none px-5 text-[0.88rem] font-semibold transition-colors duration-150",
                          isDog
                            ? "bg-[#0A0A0A] text-[#FFFFFF] hover:bg-[#262626]"
                            : "border border-[#0A0A0A] bg-[#0A0A0A] text-[#FFFFFF] hover:bg-[#262626]",
                          FOCUS_LIGHT,
                        )}
                      >
                        Request {isDog ? "K9" : "guard"} quote
                        <Icon name="arrowRight" size={14} strokeWidth={2} />
                      </Link>
                      <Link
                        href={tier.href}
                        className={cn(
                          "inline-flex h-11 items-center justify-center gap-2 rounded-none border border-[#E2E2E2] bg-[#FFFFFF] px-5 font-mono text-[0.74rem] font-medium uppercase tracking-[0.09em] text-[#0A0A0A] transition-colors duration-150 hover:border-[#0A0A0A] hover:bg-[#F7F7F7]",
                          FOCUS_LIGHT,
                        )}
                      >
                        {tier.linkLabel}
                        <Icon name="arrowUpRight" size={14} strokeWidth={1.8} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 4-column hairline deployment sequence */}
            <div className="border-t border-[#E2E2E2]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E2E2] bg-[#F7F7F7] px-6 py-3.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                <span className="flex items-center gap-2 text-[#0A0A0A]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  DEPLOYMENT SEQUENCE · FREE SITE RISK ASSESSMENT CHECK
                </span>
                <span className="text-[#717171]">TAILORED WRITTEN QUOTE IN 48 HOURS</span>
              </div>

              <ol className="grid gap-px bg-[#E2E2E2] sm:grid-cols-2 lg:grid-cols-4">
                {processSteps.map((step, i) => (
                  <li key={step.title} className="flex flex-col bg-[#FFFFFF] p-6">
                    <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] tabular text-[#717171]">
                      {deploymentCodes[i]}
                    </span>
                    <h3 className="mt-3 text-[1.04rem] font-bold leading-snug tracking-[-0.02em] text-[#0A0A0A]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.89rem] leading-[1.6] text-[#4A4A4A]">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Protected Sectors & Night-Time Risks Matrix ── */}
      <section
        aria-labelledby="swiss-sectors-title"
        className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24"
      >
        <div className={WRAP}>
          <div className="grid gap-6 border-b border-[#E2E2E2] pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionTag code="04" label="SECTORS & EXPOSURE" />
              <h2
                id="swiss-sectors-title"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Protected sectors &amp; after-hours risk matrix.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.94rem] leading-[1.65] text-[#4A4A4A]">
                Physical deterrence engineered for open boundaries, exposed plant compounds and empty buildings once
                site staff lock up.
              </p>
            </div>
          </div>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: 6 clickable sector rows */}
            <div className="lg:col-span-6">
              <div className="mb-3 flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#717171]">
                <span>SECTOR DIRECTORY</span>
                <span className="tabular">06 SECTORS</span>
              </div>
              <ul className="border-x border-t border-[#E2E2E2] bg-[#FFFFFF]">
                {protectedSectors.map((sector) => (
                  <li key={sector.title} className="border-b border-[#E2E2E2]">
                    <Link
                      href={sector.href}
                      className={cn(
                        "group flex items-start justify-between gap-5 px-5 py-5 transition-colors duration-150 hover:bg-[#F7F7F7] sm:px-6",
                        FOCUS_LIGHT,
                      )}
                    >
                      <div className="flex items-baseline gap-4 sm:gap-5">
                        <span className="font-mono text-[0.72rem] font-medium tabular text-[#717171] group-hover:text-[#C81E1E]">
                          {sector.code}
                        </span>
                        <div>
                          <h3 className="text-[1.06rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">
                            {sector.title}
                          </h3>
                          <p className="mt-1.5 text-[0.9rem] leading-[1.58] text-[#4A4A4A]">{sector.body}</p>
                        </div>
                      </div>
                      <Icon
                        name="arrowUpRight"
                        size={16}
                        strokeWidth={1.8}
                        className="mt-1 shrink-0 text-[#717171] transition-colors group-hover:text-[#0A0A0A]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: 6-cell hairline risk matrix + handlerMalinoisSite frame */}
            <div className="lg:col-span-6">
              <div className="mb-3 flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#717171]">
                <span>NIGHT-TIME EXPOSURE MATRIX</span>
                <span className="tabular">06 PRIMARY RISKS</span>
              </div>
              <div className="grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2">
                {nightRisks.map((risk) => (
                  <div key={risk.title} className="bg-[#FFFFFF] p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.68rem] font-medium tabular text-[#717171]">
                        {risk.code}
                      </span>
                      <Icon name={risk.icon} size={17} strokeWidth={1.6} className="text-[#0A0A0A]" />
                    </div>
                    <h3 className="mt-3.5 text-[1rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">
                      {risk.title}
                    </h3>
                    <p className="mt-1.5 text-[0.88rem] leading-[1.58] text-[#4A4A4A]">{risk.body}</p>
                  </div>
                ))}
              </div>

              <figure className="mt-6 border border-[#E2E2E2] bg-[#FFFFFF]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none bg-[#F7F7F7]">
                  <Image
                    src={photos.handlerMalinoisSite.src}
                    alt={photos.handlerMalinoisSite.alt}
                    fill
                    sizes="(min-width:1024px) 46vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.handlerMalinoisSite.focus }}
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 border-t border-[#E2E2E2] bg-[#FFFFFF] px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#717171]">
                  <span>FIG 02 — HANDLER &amp; BELGIAN MALINOIS · INFRASTRUCTURE COMPOUND</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Standards, Accreditations & Working Dog Welfare ── */}
      <section
        aria-labelledby="swiss-standards-title"
        className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24"
      >
        <div className={WRAP}>
          <div className="grid gap-6 border-b border-[#E2E2E2] pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionTag code="05" label="VERIFICATION & WELFARE" />
              <h2
                id="swiss-standards-title"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Standards, accreditations &amp; dog welfare.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.94rem] leading-[1.65] text-[#4A4A4A]">
                {company.legalName} (Company No. {company.companyNumber}, {company.companyJurisdiction}) —{" "}
                {company.yearsProtecting} years protecting commercial, construction and vacant sites across the UK.
              </p>
            </div>
          </div>

          {/* Strict Architectural Verification Grid */}
          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
            {/* SIA Approved Contractor */}
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col bg-[#FFFFFF] p-7 transition-colors duration-150 hover:bg-[#F7F7F7] lg:col-span-6 lg:p-8",
                FOCUS_LIGHT,
              )}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#E2E2E2] pb-5">
                <div className="flex h-14 items-center">
                  <Image
                    src={accreditations.sia.logo}
                    alt="SIA Approved Contractor logo"
                    width={101}
                    height={122}
                    className="h-12 w-auto object-contain"
                  />
                </div>
                <span className="border border-[#E2E2E2] bg-[#F7F7F7] px-2.5 py-1 font-mono text-[0.68rem] font-medium uppercase tracking-[0.09em] tabular text-[#0A0A0A]">
                  REF BOSESESC02
                </span>
              </div>
              <h3 className="mt-6 text-[1.35rem] font-bold tracking-[-0.025em] text-[#0A0A0A]">
                {accreditations.sia.name}
              </h3>
              <p className="mt-2.5 text-[0.93rem] leading-[1.64] text-[#4A4A4A]">
                Independently audited status confirming our screening, supervision and operational governance meet
                Security Industry Authority Approved Contractor standards.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-4 group-hover:decoration-[#0A0A0A]">
                Verify on Home Office register
                <Icon name="arrowUpRight" size={14} strokeWidth={1.8} />
              </span>
            </a>

            {/* NASDU Associate Company Member */}
            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col bg-[#FFFFFF] p-7 transition-colors duration-150 hover:bg-[#F7F7F7] lg:col-span-6 lg:p-8",
                FOCUS_LIGHT,
              )}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#E2E2E2] pb-5">
                <div className="flex h-14 items-center">
                  <Image
                    src={accreditations.nasdu.logo}
                    alt="NASDU Associate Company Member logo"
                    width={535}
                    height={210}
                    className="h-11 w-auto object-contain"
                  />
                </div>
                <span className="border border-[#E2E2E2] bg-[#F7F7F7] px-2.5 py-1 font-mono text-[0.68rem] font-medium uppercase tracking-[0.09em] tabular text-[#0A0A0A]">
                  {accreditations.nasdu.membership} · TO 31 MAY 2027
                </span>
              </div>
              <h3 className="mt-6 text-[1.35rem] font-bold tracking-[-0.025em] text-[#0A0A0A]">
                {accreditations.nasdu.name}
              </h3>
              <p className="mt-2.5 text-[0.93rem] leading-[1.64] text-[#4A4A4A]">
                Certificate valid to {accreditations.nasdu.validUntil}. Patrol dog handlers hold the{" "}
                {accreditations.nasdu.handlerAward} and work in accordance with BS 8517-1.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-4 group-hover:decoration-[#0A0A0A]">
                View membership certificate
                <Icon name="arrowUpRight" size={14} strokeWidth={1.8} />
              </span>
            </a>

            {/* Three Statutory & Governance Cells */}
            <div className="bg-[#FFFFFF] p-6 lg:col-span-4 lg:p-7">
              <p className={MONO_META}>SCREENING · BS 7858</p>
              <h3 className="mt-3 text-[1.06rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">
                BS 7858 vetting &amp; SIA licensing
              </h3>
              <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#4A4A4A]">
                Every officer and K9 handler completes BS 7858 background vetting, SIA licence verification and
                right-to-work audits before stepping onto a client site.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 lg:col-span-4 lg:p-7">
              <p className={MONO_META}>LEGISLATION · GDA 1975 / BS 8517-1</p>
              <h3 className="mt-3 text-[1.06rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">
                Guard Dogs Act 1975 &amp; BS 8517-1
              </h3>
              <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#4A4A4A]">
                Working patrol dogs stay under direct handler control at all times, never roam free on site, and
                compliant warning signs are displayed at site entrances.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 lg:col-span-4 lg:p-7">
              <div className="flex items-center justify-between gap-3">
                <p className={MONO_META}>DATA GOVERNANCE · UK GDPR</p>
                <Image
                  src={accreditations.ico.logo}
                  alt="ICO registered"
                  width={400}
                  height={225}
                  className="h-6 w-auto object-contain"
                />
              </div>
              <h3 className="mt-3 text-[1.06rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">
                ICO Registered
              </h3>
              <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#4A4A4A]">
                Registered with the Information Commissioner&apos;s Office — patrol records, visitor logs and site data
                are managed under UK GDPR and the Data Protection Act 2018.
              </p>
            </div>

            {/* Working Dog Welfare Split */}
            <div className="bg-[#F7F7F7] p-7 lg:col-span-7 lg:p-10">
              <p className="flex items-center gap-2.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#717171]">
                <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                WORKING DOG WELFARE PROTOCOL
              </p>
              <h3 className="mt-3 text-[clamp(1.55rem,1.2rem+1.2vw,2.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0A0A0A]">
                Working dogs, treated as professionals.
              </h3>
              <p className="mt-3 max-w-xl text-[0.94rem] leading-[1.65] text-[#4A4A4A]">
                A well-rested, properly cared-for working dog is an alert, dependable partner. Welfare standards are
                built into every rota, vehicle inspection and site handover.
              </p>

              <dl className="mt-8 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2">
                {welfarePoints.map((w, i) => (
                  <div key={w.title} className="bg-[#FFFFFF] p-5">
                    <span className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.1em] tabular text-[#717171]">
                      W-0{i + 1}
                    </span>
                    <dt className="mt-2 text-[0.98rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">{w.title}</dt>
                    <dd className="mt-1.5 text-[0.88rem] leading-[1.6] text-[#4A4A4A]">{w.body}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col justify-between bg-[#FFFFFF] p-6 lg:col-span-5 lg:p-8">
              <figure className="flex h-full flex-col">
                <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-none border border-[#E2E2E2] bg-[#F7F7F7] lg:aspect-[4/5]">
                  <Image
                    src={photos.kennelsSite.src}
                    alt={photos.kennelsSite.alt}
                    fill
                    sizes="(min-width:1024px) 36vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.kennelsSite.focus }}
                  />
                </div>
                <figcaption className="border-x border-b border-[#E2E2E2] bg-[#F7F7F7] px-3.5 py-2.5 font-mono text-[0.67rem] uppercase tracking-[0.09em] text-[#717171]">
                  FIG 03 — PURPOSE-FITTED K9 VEHICLE · VENTILATED KENNELS, WATER &amp; FIRST AID
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. UK Coverage Map & Three Regional Offices ── */}
      <section
        aria-labelledby="swiss-coverage-title"
        className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24"
      >
        <div className={WRAP}>
          <div className="grid gap-6 border-b border-[#E2E2E2] pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionTag code="06" label="NATIONAL COVERAGE" />
              <h2
                id="swiss-coverage-title"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                UK footprint &amp; three regional offices.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.94rem] leading-[1.65] text-[#4A4A4A]">
                Vetted static officers and NASDU Level 2 K9 handlers deploying across England and Scotland — coordinated
                around the clock from London, Manchester and Wetherby.
              </p>
            </div>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            {/* Left: Interactive regional directory + 3 sharp-bordered office cells */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between border-x border-t border-[#E2E2E2] bg-[#FFFFFF] px-4 py-3 font-mono text-[0.69rem] font-medium uppercase tracking-[0.11em]">
                <span className="text-[#717171]">ACTIVE DEPLOYMENT ZONES</span>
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
                        onMouseEnter={() => setActiveRegion(area)}
                        onMouseLeave={() => setActiveRegion(null)}
                        onFocus={() => setActiveRegion(area)}
                        onBlur={() => setActiveRegion(null)}
                        className={cn(
                          "flex h-full w-full items-center gap-2.5 rounded-none px-4 py-3.5 text-left text-[0.88rem] font-medium transition-colors duration-150",
                          isActive
                            ? "bg-[#0A0A0A] text-[#FFFFFF]"
                            : "bg-[#FFFFFF] text-[#0A0A0A] hover:bg-[#F7F7F7]",
                          FOCUS_LIGHT,
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 transition-colors",
                            isActive ? "bg-[#C81E1E]" : "bg-[#CCCCCC]",
                          )}
                        />
                        <span>{area}</span>
                      </button>
                    </li>
                  );
                })}
                {/* 12th cell completes the 3x4 / 2x6 architectural matrix cleanly */}
                <li className="bg-[#F7F7F7]">
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "flex h-full w-full flex-col justify-center px-4 py-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#4A4A4A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <span className="text-[#717171]">24/7 DISPATCH</span>
                    <span className="mt-0.5 font-semibold tabular text-current">{contact.phone.display}</span>
                  </a>
                </li>
              </ul>

              {/* Three regional offices */}
              <ul className="mt-6 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-3">
                {offices.map((office) => {
                  const isManchester = office.city === "Manchester";
                  return (
                    <li
                      key={office.city}
                      className={cn(
                        "flex flex-col bg-[#FFFFFF] p-5",
                        isManchester && "border-t-2 border-t-[#C81E1E]",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em]">
                        <span className="flex items-center gap-2 text-[#0A0A0A]">
                          {isManchester && <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />}
                          {officeCodes[office.city] ?? office.city.toUpperCase()}
                        </span>
                        <span className="tabular text-[#717171]">{office.postcode}</span>
                      </div>
                      <h3 className="mt-3 text-[1.06rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">
                        {office.city}
                      </h3>
                      <address className="mt-2 text-[0.86rem] not-italic leading-[1.58] text-[#4A4A4A]">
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
                            "mt-auto inline-flex items-center gap-1.5 pt-4 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] underline decoration-[#C81E1E] underline-offset-4 transition-colors hover:text-[#C81E1E]",
                            FOCUS_LIGHT,
                          )}
                        >
                          View Manchester page
                          <Icon name="arrowRight" size={13} strokeWidth={2} />
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right: Crisp white #FFFFFF bordered box hosting CoverageMap */}
            <div className="lg:col-span-5">
              <div className="border border-[#E2E2E2] bg-[#FFFFFF]">
                <div className="flex items-center justify-between gap-3 border-b border-[#E2E2E2] px-5 py-3.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                  <span className="text-[#717171]">UK DISPATCH MATRIX</span>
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
                <div className="flex items-center justify-between gap-4 border-t border-[#E2E2E2] bg-[#F7F7F7] px-5 py-3 font-mono text-[0.66rem] uppercase tracking-[0.09em] text-[#717171]">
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

          {/* Date-gated Christmas 2026 shutdown specification strip */}
          {showChristmas && (
            <div className="mt-10 border border-[#E2E2E2] bg-[#FFFFFF]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E2E2] bg-[#F7F7F7] px-6 py-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                <span className="flex items-center gap-2.5 text-[#0A0A0A]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  {christmas.eyebrow.toUpperCase()} · SHUTDOWN SPECIFICATION
                </span>
                <span className="tabular text-[#717171]">FRI 18 DEC 2026 – MON 04 JAN 2027</span>
              </div>

              <div className="grid lg:grid-cols-12">
                <div className="p-6 lg:col-span-8 lg:border-r lg:border-[#E2E2E2] lg:p-8">
                  <h3 className="text-[1.45rem] font-bold leading-tight tracking-[-0.025em] text-[#0A0A0A]">
                    {christmas.title}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-[0.94rem] leading-[1.64] text-[#4A4A4A]">{christmas.body}</p>
                  <ul className="mt-6 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-3">
                    {christmas.dates.map((d) => (
                      <li key={d.title} className="bg-[#F7F7F7] p-4">
                        <span className="block text-[0.86rem] font-bold leading-snug text-[#0A0A0A]">{d.title}</span>
                        <span className="mt-1 block text-[0.82rem] leading-snug text-[#4A4A4A]">{d.body}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-5 border-t border-[#E2E2E2] p-6 lg:col-span-4 lg:border-t-0 lg:p-8">
                  <p className="text-[0.88rem] leading-[1.6] text-[#4A4A4A]">{christmas.footnote}</p>
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/get-a-quote/"
                      className={cn(
                        "inline-flex h-12 items-center justify-center gap-2 rounded-none bg-[#0A0A0A] px-5 text-[0.9rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#262626]",
                        FOCUS_LIGHT,
                      )}
                    >
                      Book shutdown dates
                      <Icon name="arrowRight" size={15} strokeWidth={2} />
                    </Link>
                    <Link
                      href="/christmas-security-dog-cover/"
                      className={cn(
                        "inline-flex items-center justify-center gap-1.5 border border-[#E2E2E2] py-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.09em] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#F7F7F7]",
                        FOCUS_LIGHT,
                      )}
                    >
                      Christmas cover guide
                      <Icon name="arrowRight" size={13} strokeWidth={1.8} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 8. FAQ Hairline Index & Direct Quote Strip ── */}
      <section aria-labelledby="swiss-faq-title" className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionTag code="07" label="SPECIFICATION FAQ" />
              <h2
                id="swiss-faq-title"
                className="mt-3 text-[clamp(1.95rem,1.25rem+2vw,2.85rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A]"
              >
                K9 security, answered.
              </h2>
              <p className="mt-4 text-[0.94rem] leading-[1.66] text-[#4A4A4A]">
                Require short-notice deployment or site-specific clarification? Speak directly with our 24/7 UK control
                room on{" "}
                <a
                  href={contact.phone.href}
                  className={cn(
                    "font-mono font-semibold tabular text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-4 hover:decoration-[#0A0A0A]",
                    FOCUS_LIGHT,
                  )}
                >
                  {contact.phone.display}
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-8">
              <SwissFaqIndex />
            </div>
          </div>

          {/* Sharp Architectural Closing Consultation Box */}
          <div
            data-surface="dark"
            className="mt-16 border border-[#0A0A0A] bg-[#0A0A0A] p-8 text-[#FFFFFF] lg:mt-20 lg:p-12"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#A3A3A3]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  FREE SITE RISK ASSESSMENT · 48H WRITTEN QUOTE
                </p>
                <h2 className="mt-4 text-[clamp(1.9rem,1.25rem+2.1vw,2.95rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#FFFFFF] text-balance">
                  Arrange a free site risk assessment.
                </h2>
                <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.66] text-[#C4C4C4]">
                  Share your postcode, site layout and required cover hours. We inspect the site free of charge and send
                  a transparent written quote within 48 hours.
                </p>
              </div>

              <div className="flex flex-col gap-3.5 lg:col-span-5 lg:items-end">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/get-a-quote/"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2.5 rounded-none bg-[#FFFFFF] px-6 text-[0.92rem] font-semibold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#E8E8E8]",
                      FOCUS_DARK,
                    )}
                  >
                    Request a quote
                    <Icon name="arrowRight" size={15} strokeWidth={2} />
                  </Link>
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2.5 rounded-none border border-[#FFFFFF]/30 bg-transparent px-5 font-mono text-[0.86rem] font-medium tabular text-[#FFFFFF] transition-colors duration-150 hover:border-[#FFFFFF] hover:bg-[#FFFFFF]/10",
                      FOCUS_DARK,
                    )}
                  >
                    <Icon name="phone" size={14} strokeWidth={1.8} />
                    <span>{contact.phone.display}</span>
                  </a>
                </div>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#A3A3A3] transition-colors hover:text-[#FFFFFF]",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="whatsapp" size={14} />
                  <span>24/7 WhatsApp control room · {contact.mobile.display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
