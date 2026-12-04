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
  welfarePoints,
  whatsappLink,
} from "@/content/site";
import { k9Faqs } from "@/content/services";
import { manchesterHub } from "@/content/manchester";
import { photos, type PhotoKey } from "@/content/media";
import { CoverageMap } from "@/components/sections/CoverageMap";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
const HEADING =
  "font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] font-bold tracking-[-0.025em]";
const EYEBROW = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#4B5C73]";
const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1F36]";
const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";

type CapabilityPillar = {
  index: string;
  title: string;
  rateLabel: string;
  image: PhotoKey;
  summary: string;
  points: readonly string[];
  primaryLink: { label: string; href: string };
  secondaryLink: { label: string; href: string };
};

const capabilityPillars: readonly CapabilityPillar[] = [
  {
    index: "01",
    title: "K9 Patrol Dog Units",
    rateLabel: `From ${pricing.dog.from}/hr`,
    image: "dogUnitDusk",
    summary:
      "General-purpose commercial patrol dogs worked by SIA-licensed, NASDU Level 2 handlers across exposed perimeters, plant and fuel compounds, and after-hours lock-ups.",
    points: [
      "Perimeter deterrence, compound & lock-up checks",
      "BS 8517-1 & Guard Dogs Act 1975 compliant",
      "Purpose-fitted K9 vehicle & boundary signage",
    ],
    primaryLink: { label: "Patrol Dogs", href: "/patrol-dogs/" },
    secondaryLink: { label: "All K9 Services", href: "/k9-security/" },
  },
  {
    index: "02",
    title: "Static & Manned Guarding",
    rateLabel: `From ${pricing.guard.from}/hr`,
    image: "patrolVanGate",
    summary:
      "Dedicated SIA-licensed, BS 7858 vetted officers stationed on site for gatehouse access control, retail and reception duties, and overnight or weekend cover.",
    points: [
      "Gatehouse, barrier & visitor sign-in control",
      "Retail, commercial reception & overnight cover",
      "BS 7858 vetted & SIA-licensed officers",
    ],
    primaryLink: { label: "Static Guarding", href: "/static-site-security/" },
    secondaryLink: { label: "Manned Guarding", href: "/manned-guarding/" },
  },
  {
    index: "03",
    title: "Fire Safety & Waking Watch",
    rateLabel: "Short-notice cover",
    image: "patrolVan",
    summary:
      "Continuous waking watch patrols and trained fire marshals when alarms or sprinklers are out of action, during hot works, or where insurers require logged cover.",
    points: [
      "Continuous waking watch fire patrols",
      "Trained fire marshals & evacuation support",
      "Time-stamped logs for insurers & responsible persons",
    ],
    primaryLink: { label: "Waking Watch", href: "/waking-watch/" },
    secondaryLink: { label: "Fire Marshals", href: "/fire-marshals/" },
  },
];

const sectorMatrix: readonly {
  index: string;
  title: string;
  body: string;
  href: string;
  linkLabel: string;
  icon: IconName;
}[] = [
  {
    index: "01",
    title: "Construction sites",
    body: "Overnight, weekend and holiday-shutdown cover protecting excavators, generators, fuel bowsers, copper cable and site compounds.",
    href: "/construction-site-security/",
    linkLabel: "Construction site security",
    icon: "crane",
  },
  {
    index: "02",
    title: "Industrial & logistics yards",
    body: "Gatehouse control and foot patrols across distribution hubs, loading bays, parked HGV trailers, container yards and perimeter fencing.",
    href: "/manned-guarding/",
    linkLabel: "Manned guarding",
    icon: "van",
  },
  {
    index: "03",
    title: "Vacant commercial units",
    body: "Visible boundary patrols and logged external inspections deterring squatters, metal theft and vandalism while buildings stand empty.",
    href: "/vacant-property-security/",
    linkLabel: "Vacant property security",
    icon: "alert",
  },
  {
    index: "04",
    title: "Commercial estates",
    body: "Out-of-hours perimeter, service-yard and car-park security for business parks, corporate offices and multi-tenant industrial estates.",
    href: "/commercial-property-security/",
    linkLabel: "Commercial property security",
    icon: "building",
  },
  {
    index: "05",
    title: "Utility & solar infrastructure",
    body: "Wide-area K9 perimeter patrols across solar farms, electricity substations, water works, telecoms compounds and rural enabling works.",
    href: "/patrol-dogs/",
    linkLabel: "Patrol dog teams",
    icon: "bolt",
  },
  {
    index: "06",
    title: "Retail parks & dealerships",
    body: "High-visibility static officers and night-time patrols protecting vehicle forecourts, storage compounds, retail units and service yards.",
    href: "/static-site-security/",
    linkLabel: "Static & retail guarding",
    icon: "eye",
  },
];

const rateComparisonRows = [
  {
    spec: "Vetting",
    guard: "BS 7858 vetted, SIA licence verified and right-to-work audited",
    dog: "BS 7858 vetted, SIA licence verified and right-to-work audited",
  },
  {
    spec: "Qualification",
    guard: "SIA-licensed officer briefed on written site assignment instructions",
    dog: "SIA-licensed handler holding NASDU Level 2 Award (BS 8517-1)",
  },
  {
    spec: "Typical Use",
    guard: "Gatehouse control, deliveries, receptions, retail and static posts",
    dog: "Large perimeters, plant and fuel compounds, dark yards and vacant sites",
  },
  {
    spec: "Reporting",
    guard: "Time-stamped patrol logs, visitor registers and shift handovers",
    dog: "Time-stamped boundary logs, incident reports and Guard Dogs Act signage",
  },
  {
    spec: "Supervision",
    guard: "24/7 UK control room check-ins, escalation and single account manager",
    dog: "24/7 UK control room oversight, welfare checks and purpose-fitted K9 van",
  },
] as const;

const mobilisationSteps = [
  {
    step: "01",
    title: "Enquiry",
    body: "Call 0800 195 5810 or submit your site postcode, risk profile and cover hours.",
  },
  {
    step: "02",
    title: "Free Site Assessment",
    body: "We inspect access points, fencing, lighting and high-risk areas at zero cost.",
  },
  {
    step: "03",
    title: "48h Written Quote",
    body: "Receive transparent hourly rates and tailored assignment instructions in 48 hours.",
  },
  {
    step: "04",
    title: "Deployment",
    body: "Briefed SIA officers or NASDU Level 2 dog teams go live with 24/7 control room backing.",
  },
] as const;

const heroReassurances = [
  "Free site risk assessment",
  "Written quote within 48 hours",
  "24/7 UK control room",
] as const;

function CorporateFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-[#DCE3EC] overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF]">
      {k9Faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        const btnId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;

        return (
          <div key={faq.q}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className={cn(
                  "flex w-full items-start justify-between gap-5 px-6 py-5 text-left transition-colors duration-150 hover:bg-[#F4F6F9]/70 sm:px-7",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[0.74rem] font-medium tabular text-[#4B5C73]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1rem] font-semibold leading-snug text-[#0F1F36] sm:text-[1.04rem]">
                    {faq.q}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[#DCE3EC] bg-[#F4F6F9] text-[#0F1F36]"
                >
                  <Icon name={isOpen ? "minus" : "plus"} size={14} strokeWidth={2} />
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="border-t border-[#DCE3EC]/70 bg-[#FFFFFF] px-6 pb-6 pt-4 sm:pl-[4.25rem] sm:pr-8"
              >
                <p className="text-[0.95rem] leading-[1.68] text-[#3D4C61]">{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function CorporateHome() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const activeRegion = hoveredRegion ?? selectedRegion;
  const showChristmas = new Date() <= new Date(christmas.showUntil);

  const regionalOffices = offices.filter((o) => o.city !== "Manchester");

  return (
    <div className="bg-[#FFFFFF] text-[16px] leading-[1.65] text-[#3D4C61] antialiased selection:bg-[#0F1F36] selection:text-[#FFFFFF]">
      <JsonLd data={faqJsonLd(k9Faqs)} />

      {/* ── 1. Executive Split Hero ── */}
      <section aria-labelledby="corporate-hero-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] pb-16 pt-10 lg:pb-20 lg:pt-14">
        <div className={cn(WRAP, "grid items-center gap-10 lg:grid-cols-12 lg:gap-14")}>
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
              <p className={EYEBROW}>
                SIA Approved Contractor · NASDU Member {accreditations.nasdu.membership}
              </p>
            </div>

            <h1
              id="corporate-hero-title"
              className={cn(
                HEADING,
                "mt-5 text-[clamp(2.2rem,1.4rem+2.5vw,3.45rem)] leading-[1.08] text-balance text-[#0F1F36]",
              )}
            >
              Commercial K9 patrols and SIA site security across the UK.
            </h1>

            <p className="mt-5 max-w-xl text-pretty text-[1.02rem] leading-[1.65] text-[#3D4C61]">
              SIA-licensed, NASDU Level 2 dog handlers and BS 7858 vetted static officers providing audited site
              protection for construction, commercial and vacant sites.
            </p>

            <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[0.9rem] font-medium text-[#0F1F36]">
              {heroReassurances.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <Icon name="check" size={16} strokeWidth={2.2} className="shrink-0 text-[#0F1F36]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/get-a-quote/"
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#0F1F36] px-6 text-[0.94rem] font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#1B3254]",
                  FOCUS_LIGHT,
                )}
              >
                Request a tailored quote
                <Icon name="arrowRight" size={16} strokeWidth={2} />
              </Link>
              <a
                href={contact.phone.href}
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-[#DCE3EC] bg-[#FFFFFF] px-5 text-[0.94rem] font-semibold text-[#0F1F36] transition-colors duration-150 hover:border-[#0F1F36] hover:bg-[#F4F6F9]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                <span className="font-mono tabular">{contact.phone.display}</span>
                <span className="hidden text-[0.78rem] font-normal text-[#4B5C73] sm:inline">24/7 freephone</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#F4F6F9]">
              <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#E8EDF3] lg:aspect-[5/5]">
                <Image
                  src={photos.handlerMalinoisSite.src}
                  alt={photos.handlerMalinoisSite.alt}
                  fill
                  preload
                  sizes="(min-width:1024px) 42vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: "52% 16%" }}
                />
              </div>
              <figcaption className="grid grid-cols-2 divide-x divide-[#DCE3EC] border-t border-[#DCE3EC] bg-[#F4F6F9]">
                <div className="px-4 py-3.5 sm:px-5">
                  <span className="block text-[0.76rem] font-medium text-[#4B5C73]">Patrol dog &amp; handler</span>
                  <span className="mt-0.5 block font-mono text-[0.94rem] font-semibold tabular text-[#0F1F36]">
                    from {pricing.dog.from}/hr
                  </span>
                </div>
                <div className="px-4 py-3.5 sm:px-5">
                  <span className="block text-[0.76rem] font-medium text-[#4B5C73]">Static security guard</span>
                  <span className="mt-0.5 block font-mono text-[0.94rem] font-semibold tabular text-[#0F1F36]">
                    from {pricing.guard.from}/hr
                  </span>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── 2. 3-Pillar Commercial Capability Cards ── */}
      <section aria-labelledby="corporate-capabilities-title" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW}>01 · Core Capabilities</p>
              </div>
              <h2
                id="corporate-capabilities-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.75rem,1.25rem+1.6vw,2.55rem)] leading-[1.12] text-balance text-[#0F1F36]",
                )}
              >
                Commercial guarding, K9 patrols and fire safety cover.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.96rem] leading-[1.65] text-[#3D4C61]">
                Deployed standalone or integrated under one account manager, written site assignment instructions and
                24/7 UK control room oversight.
              </p>
              <Link
                href="/services/"
                className={cn(
                  "mt-3 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-[#0F1F36] underline decoration-[#DCE3EC] underline-offset-4 transition-colors hover:decoration-[#0F1F36]",
                  FOCUS_LIGHT,
                )}
              >
                View all commercial services
                <Icon name="arrowRight" size={15} />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {capabilityPillars.map((pillar) => {
              const photo = photos[pillar.image];
              return (
                <article
                  key={pillar.title}
                  className="group flex flex-col overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] transition-colors duration-200 hover:border-[#0F1F36]/40"
                >
                  <div
                    className="h-[2px] w-full bg-transparent transition-colors duration-200 group-hover:bg-[#0F1F36]"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#DCE3EC] bg-[#E8EDF3]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width:1024px) 31vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: photo.focus }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[0.72rem] font-medium tabular text-[#4B5C73]">
                        {pillar.index}
                      </span>
                      <span className="rounded border border-[#DCE3EC] bg-[#F4F6F9] px-2.5 py-1 font-mono text-[0.74rem] font-semibold tabular text-[#0F1F36]">
                        {pillar.rateLabel}
                      </span>
                    </div>

                    <h3 className={cn(HEADING, "mt-4 text-[1.28rem] leading-snug text-[#0F1F36]")}>
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[0.94rem] leading-[1.64] text-[#3D4C61]">{pillar.summary}</p>

                    <ul className="mt-5 space-y-2 border-t border-[#DCE3EC] pt-5 text-[0.88rem] text-[#3D4C61]">
                      {pillar.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <Icon name="check" size={15} strokeWidth={2.2} className="mt-0.5 shrink-0 text-[#0F1F36]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE3EC] pt-5">
                      <Link
                        href={pillar.primaryLink.href}
                        className={cn(
                          "inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-[#0F1F36] transition-colors hover:text-[#1B3254]",
                          FOCUS_LIGHT,
                        )}
                      >
                        {pillar.primaryLink.label}
                        <Icon
                          name="arrowRight"
                          size={15}
                          className="transition-transform duration-150 group-hover:translate-x-0.5"
                        />
                      </Link>
                      <Link
                        href={pillar.secondaryLink.href}
                        className={cn(
                          "text-[0.86rem] font-medium text-[#4B5C73] underline decoration-[#DCE3EC] underline-offset-4 transition-colors hover:text-[#0F1F36] hover:decoration-[#0F1F36]",
                          FOCUS_LIGHT,
                        )}
                      >
                        {pillar.secondaryLink.label}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. Sectors We Protect (2x3 Corporate Matrix) ── */}
      <section aria-labelledby="corporate-sectors-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW}>02 · Sectors We Protect</p>
              </div>
              <h2
                id="corporate-sectors-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.75rem,1.25rem+1.6vw,2.55rem)] leading-[1.12] text-balance text-[#0F1F36]",
                )}
              >
                Engineered for exposed, high-value and out-of-hours sites.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.96rem] leading-[1.65] text-[#3D4C61]">
                Built for construction directors, managing agents, logistics operators and commercial insurers requiring
                dependable physical deterrence and logged compliance.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#DCE3EC] sm:grid-cols-2 lg:grid-cols-3">
            {sectorMatrix.map((sector) => (
              <Link
                key={sector.title}
                href={sector.href}
                className={cn(
                  "group flex flex-col bg-[#FFFFFF] p-7 transition-colors duration-150 hover:bg-[#F4F6F9] lg:p-8",
                  FOCUS_LIGHT,
                )}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[0.72rem] font-medium tabular text-[#4B5C73]">{sector.index}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#DCE3EC] bg-[#F4F6F9] text-[#0F1F36] transition-colors group-hover:bg-[#FFFFFF]">
                    <Icon name={sector.icon} size={18} strokeWidth={1.75} />
                  </span>
                </div>
                <h3 className={cn(HEADING, "mt-5 text-[1.14rem] leading-snug text-[#0F1F36]")}>{sector.title}</h3>
                <p className="mt-2.5 text-[0.93rem] leading-[1.64] text-[#3D4C61]">{sector.body}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.86rem] font-semibold text-[#0F1F36]">
                  {sector.linkLabel}
                  <Icon
                    name="arrowRight"
                    size={14}
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Procurement Rates & Mobilisation Process ── */}
      <section aria-labelledby="corporate-rates-title" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW}>03 · Procurement &amp; Mobilisation</p>
              </div>
              <h2
                id="corporate-rates-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.75rem,1.25rem+1.6vw,2.55rem)] leading-[1.12] text-balance text-[#0F1F36]",
                )}
              >
                Transparent hourly rates and structured mobilisation.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.96rem] leading-[1.65] text-[#3D4C61]">{pricing.note}</p>
            </div>
          </div>

          {/* B2B Rate Comparison Table */}
          <div className="mt-12 overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">
                  Comparison of Static Security Guard and Patrol Dog and Handler specifications and hourly rates
                </caption>
                <thead>
                  <tr className="border-b border-[#DCE3EC] bg-[#F4F6F9]">
                    <th
                      scope="col"
                      className="w-[22%] px-6 py-5 align-bottom font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#4B5C73]"
                    >
                      Specification
                    </th>
                    <th scope="col" className="w-[39%] border-l border-[#DCE3EC] px-6 py-5 align-top">
                      <span className="block font-mono text-[0.7rem] font-medium uppercase tracking-[0.09em] text-[#4B5C73]">
                        {pricing.guard.subtitle}
                      </span>
                      <span className={cn(HEADING, "mt-1 block text-[1.12rem] text-[#0F1F36]")}>
                        Static Security Guard
                      </span>
                      <span className="mt-2 inline-flex items-baseline gap-1.5 font-mono text-[1rem] font-semibold tabular text-[#0F1F36]">
                        £17.90 – £22.30/hr
                        <span className="font-sans text-[0.78rem] font-normal text-[#4B5C73]">per officer</span>
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="w-[39%] border-l border-[#DCE3EC] border-t-2 border-t-[#0F1F36] bg-[#FFFFFF] px-6 py-5 align-top"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.09em] text-[#4B5C73]">
                          {pricing.dog.subtitle}
                        </span>
                        <span className="rounded border border-[#DCE3EC] bg-[#F4F6F9] px-2 py-0.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-[#0F1F36]">
                          K9 Patrol Unit
                        </span>
                      </div>
                      <span className={cn(HEADING, "mt-1 block text-[1.12rem] text-[#0F1F36]")}>
                        Patrol Dog &amp; Handler
                      </span>
                      <span className="mt-2 inline-flex items-baseline gap-1.5 font-mono text-[1rem] font-semibold tabular text-[#0F1F36]">
                        £18.00 – £22.40/hr
                        <span className="font-sans text-[0.78rem] font-normal text-[#4B5C73]">per dog team</span>
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE3EC] text-[0.93rem] leading-[1.6] text-[#3D4C61]">
                  {rateComparisonRows.map((row) => (
                    <tr key={row.spec}>
                      <th
                        scope="row"
                        className="bg-[#F4F6F9]/55 px-6 py-4 align-top font-mono text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#0F1F36]"
                      >
                        {row.spec}
                      </th>
                      <td className="border-l border-[#DCE3EC] px-6 py-4 align-top">{row.guard}</td>
                      <td className="border-l border-[#DCE3EC] px-6 py-4 align-top text-[#0F1F36]">{row.dog}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE3EC] bg-[#F4F6F9] px-6 py-4">
              <p className="text-[0.86rem] text-[#3D4C61]">
                Flexible terms: from single-night urgent cover and shutdowns to multi-month commercial contracts.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/static-site-security/"
                  className={cn(
                    "text-[0.86rem] font-medium text-[#3D4C61] underline decoration-[#DCE3EC] underline-offset-4 transition-colors hover:text-[#0F1F36] hover:decoration-[#0F1F36]",
                    FOCUS_LIGHT,
                  )}
                >
                  Static guarding
                </Link>
                <Link
                  href="/patrol-dogs/"
                  className={cn(
                    "text-[0.86rem] font-medium text-[#3D4C61] underline decoration-[#DCE3EC] underline-offset-4 transition-colors hover:text-[#0F1F36] hover:decoration-[#0F1F36]",
                    FOCUS_LIGHT,
                  )}
                >
                  Patrol dogs
                </Link>
                <Link
                  href="/get-a-quote/"
                  className={cn(
                    "inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#0F1F36] px-4 text-[0.86rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                    FOCUS_LIGHT,
                  )}
                >
                  Request quote
                  <Icon name="arrowRight" size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Horizontal 4-Step Mobilisation Bar */}
          <div className="mt-8 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className={EYEBROW}>Mobilisation Protocol</p>
                <h3 className={cn(HEADING, "mt-1.5 text-[1.28rem] text-[#0F1F36]")}>
                  Four steps from initial enquiry to briefed deployment.
                </h3>
              </div>
              <span className="rounded border border-[#DCE3EC] bg-[#F4F6F9] px-3 py-1.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.08em] text-[#0F1F36]">
                No cost · No obligation
              </span>
            </div>

            <ol className="mt-6 grid gap-6 border-t border-[#DCE3EC] pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#DCE3EC]">
              {mobilisationSteps.map((item, idx) => (
                <li
                  key={item.step}
                  className={cn(
                    "flex flex-col",
                    idx > 0 && "lg:pl-6",
                    idx < mobilisationSteps.length - 1 && "lg:pr-6",
                  )}
                >
                  <span className="font-mono text-[0.74rem] font-semibold tabular text-[#4B5C73]">{item.step}</span>
                  <h4 className={cn(HEADING, "mt-2 text-[1.02rem] text-[#0F1F36]")}>{item.title}</h4>
                  <p className="mt-1.5 text-[0.89rem] leading-[1.6] text-[#3D4C61]">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── 5. Institutional Compliance, Governance & Dog Welfare Band (Deep British Navy) ── */}
      <section
        data-surface="dark"
        aria-labelledby="corporate-governance-title"
        className="bg-[#0F1F36] py-20 text-[#FFFFFF] lg:py-24"
      >
        <div className={WRAP}>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
              <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#94A3B8]">
                04 · Governance, Compliance &amp; Welfare
              </p>
            </div>
            <h2
              id="corporate-governance-title"
              className={cn(
                HEADING,
                "mt-3.5 text-[clamp(1.75rem,1.25rem+1.6vw,2.6rem)] leading-[1.12] text-balance text-[#FFFFFF]",
              )}
            >
              Audited accreditations, statutory compliance and working dog welfare.
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.68] text-[#CBD5E1]">
              For {company.yearsProtecting} years, {company.legalName} (Company No.{" "}
              <span className="font-mono tabular text-[#FFFFFF]">{company.companyNumber}</span>, registered in{" "}
              {company.companyJurisdiction}) has delivered verifiable, audited site security across the UK.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Verified Accreditations & Regulatory Controls */}
            <div className="space-y-5 lg:col-span-7">
              <div className="grid gap-5 sm:grid-cols-2">
                {/* SIA Approved Contractor */}
                <a
                  href={accreditations.sia.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group flex flex-col rounded-lg border border-white/15 bg-[#162944] p-6 transition-colors duration-150 hover:border-white/35",
                    FOCUS_DARK,
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-16 items-center justify-center rounded bg-[#FFFFFF] px-3 py-2">
                      <Image
                        src={accreditations.sia.logo}
                        alt="SIA Approved Contractor logo"
                        width={101}
                        height={122}
                        className="h-12 w-auto object-contain"
                      />
                    </span>
                    <span className="rounded border border-white/15 bg-[#0F1F36] px-2.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.08em] text-[#CBD5E1]">
                      BOSESESC02
                    </span>
                  </div>
                  <h3 className={cn(HEADING, "mt-5 text-[1.16rem] text-[#FFFFFF]")}>{accreditations.sia.name}</h3>
                  <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#CBD5E1]">
                    Independently audited status verifying our operational governance, officer vetting and service
                    standards under the Security Industry Authority.
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.86rem] font-semibold text-[#FFFFFF] underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-white">
                    Verify on live Home Office register
                    <Icon name="arrowUpRight" size={14} />
                  </span>
                </a>

                {/* NASDU Associate Company Member */}
                <a
                  href={accreditations.nasdu.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group flex flex-col rounded-lg border border-white/15 bg-[#162944] p-6 transition-colors duration-150 hover:border-white/35",
                    FOCUS_DARK,
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-16 items-center justify-center rounded bg-[#FFFFFF] px-3 py-2">
                      <Image
                        src={accreditations.nasdu.logo}
                        alt="NASDU Associate Company Member logo"
                        width={535}
                        height={210}
                        className="h-10 w-auto object-contain"
                      />
                    </span>
                    <span className="rounded border border-white/15 bg-[#0F1F36] px-2.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.08em] text-[#CBD5E1]">
                      {accreditations.nasdu.membership}
                    </span>
                  </div>
                  <h3 className={cn(HEADING, "mt-5 text-[1.16rem] text-[#FFFFFF]")}>NASDU Associate Member</h3>
                  <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#CBD5E1]">
                    Membership {accreditations.nasdu.membership}, valid until{" "}
                    <span className="font-mono text-[#FFFFFF]">{accreditations.nasdu.validUntil}</span>. Handlers hold
                    the {accreditations.nasdu.handlerAward}.
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.86rem] font-semibold text-[#FFFFFF] underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-white">
                    View membership certificate
                    <Icon name="arrowUpRight" size={14} />
                  </span>
                </a>
              </div>

              {/* Statutory & Vetting Standards */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-white/12 bg-[#162944]/75 p-5">
                  <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[#94A3B8]">
                    Personnel Screening
                  </p>
                  <h3 className={cn(HEADING, "mt-2 text-[1rem] text-[#FFFFFF]")}>BS 7858 Vetting</h3>
                  <p className="mt-2 text-[0.86rem] leading-[1.6] text-[#CBD5E1]">
                    Complete 5-year career screening, SIA licence verification and right-to-work checks prior to site
                    assignment.
                  </p>
                </div>

                <div className="rounded-lg border border-white/12 bg-[#162944]/75 p-5">
                  <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[#94A3B8]">
                    Canine Legislation
                  </p>
                  <h3 className={cn(HEADING, "mt-2 text-[1rem] text-[#FFFFFF]")}>Guard Dogs Act 1975 &amp; BS 8517-1</h3>
                  <p className="mt-2 text-[0.86rem] leading-[1.6] text-[#CBD5E1]">
                    Dogs remain under direct handler control at all times, never roam free on site, with compliant
                    boundary warning notices displayed.
                  </p>
                </div>

                <div className="rounded-lg border border-white/12 bg-[#162944]/75 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[#94A3B8]">
                      Data Protection
                    </p>
                    <span className="inline-flex items-center rounded bg-[#FFFFFF] px-2 py-1">
                      <Image
                        src={accreditations.ico.logo}
                        alt="Information Commissioner's Office logo"
                        width={400}
                        height={225}
                        className="h-4 w-auto object-contain"
                      />
                    </span>
                  </div>
                  <h3 className={cn(HEADING, "mt-2 text-[1rem] text-[#FFFFFF]")}>ICO Registered</h3>
                  <p className="mt-2 text-[0.86rem] leading-[1.6] text-[#CBD5E1]">
                    Patrol records, visitor sign-in sheets and client data governed under UK GDPR and the Data
                    Protection Act 2018.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Dog Welfare Commitment Panel + Fitted Kennels Photo */}
            <div className="overflow-hidden rounded-lg border border-white/15 bg-[#162944] lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/15 bg-[#0A1628]">
                <Image
                  src={photos.kennelsSite.src}
                  alt={photos.kennelsSite.alt}
                  fill
                  sizes="(min-width:1024px) 38vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: photos.kennelsSite.focus }}
                />
              </div>
              <div className="p-6 sm:p-7">
                <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-[#94A3B8]">
                  Working Dog Welfare · Fitted K9 Vehicles
                </p>
                <h3 className={cn(HEADING, "mt-2 text-[1.22rem] text-[#FFFFFF]")}>
                  Working dogs, cared for to professional standards.
                </h3>
                <dl className="mt-5 grid gap-4 border-t border-white/12 pt-5 sm:grid-cols-2">
                  {welfarePoints.map((point) => (
                    <div key={point.title}>
                      <dt className="text-[0.9rem] font-semibold text-[#FFFFFF]">{point.title}</dt>
                      <dd className="mt-1 text-[0.83rem] leading-[1.58] text-[#CBD5E1]">{point.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. National Coverage, Regional Hubs & Greater Manchester Spotlight ── */}
      <section aria-labelledby="corporate-coverage-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left: Region Selector + 3 Office Cards (Manchester Featured) */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW}>05 · National Coverage &amp; Regional Hubs</p>
              </div>
              <h2
                id="corporate-coverage-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.75rem,1.25rem+1.6vw,2.55rem)] leading-[1.12] text-balance text-[#0F1F36]",
                )}
              >
                Local management. National deployment reach.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-[1.65] text-[#3D4C61]">
                Trained SIA officers and NASDU Level 2 patrol dog teams coordinated across England and Scotland from our
                offices in London, Manchester and Wetherby.
              </p>

              {/* Interactive Region Selector */}
              <div className="mt-7">
                <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-[#4B5C73]">
                  Select or hover a region to highlight on map
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Coverage areas">
                  {coverageAreas.map((area) => {
                    const isPinned = selectedRegion === area;
                    const isActive = activeRegion === area;
                    return (
                      <li key={area}>
                        <button
                          type="button"
                          aria-pressed={isPinned}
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
                            "flex w-full items-center gap-2 rounded-md border px-3 py-2 text-left text-[0.84rem] transition-colors duration-150",
                            isActive
                              ? "border-[#0F1F36] bg-[#0F1F36] font-semibold text-[#FFFFFF]"
                              : "border-[#DCE3EC] bg-[#FFFFFF] font-medium text-[#3D4C61] hover:border-[#0F1F36]/50 hover:bg-[#F4F6F9] hover:text-[#0F1F36]",
                            FOCUS_LIGHT,
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-1.5 w-1.5 shrink-0 rounded-full",
                              isActive ? "bg-[#FFFFFF]" : "bg-[#94A3B8]",
                            )}
                          />
                          <span className="truncate">{area}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* 3 Office Cards: Featured Manchester Hub + London & Wetherby */}
              <div className="mt-8 space-y-4">
                <div className="rounded-lg border border-[#DCE3EC] border-t-2 border-t-[#B91C1C] bg-[#F4F6F9] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#0F1F36]">
                      Manchester · Featured Regional Hub
                    </span>
                    <span className="rounded border border-[#DCE3EC] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[0.72rem] font-semibold tabular text-[#0F1F36]">
                      {manchesterHub.postcode}
                    </span>
                  </div>
                  <address className="mt-2.5 text-[0.92rem] font-medium not-italic text-[#0F1F36]">
                    {manchesterHub.fullAddress}
                  </address>
                  <p className="mt-1.5 text-[0.87rem] leading-[1.6] text-[#3D4C61]">
                    Coordinating free site risk assessments, K9 patrols and SIA guarding across all ten Greater
                    Manchester boroughs, Trafford Park, Salford Quays, Airport City and the M60/M62 corridors.
                  </p>
                  <Link
                    href="/manchester/"
                    className={cn(
                      "mt-4 inline-flex items-center gap-2 rounded-md bg-[#0F1F36] px-4 py-2 text-[0.86rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                      FOCUS_LIGHT,
                    )}
                  >
                    View Manchester page
                    <Icon name="arrowRight" size={14} />
                  </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {regionalOffices.map((office) => (
                    <div
                      key={office.city}
                      className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#0F1F36]">
                          {office.city}
                        </p>
                        <span className="font-mono text-[0.7rem] tabular text-[#4B5C73]">{office.postcode}</span>
                      </div>
                      <address className="mt-2.5 text-[0.86rem] not-italic leading-[1.58] text-[#3D4C61]">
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
            </div>

            {/* Right: Framed Flat 2D Coverage Map */}
            <div className="lg:col-span-6">
              <div className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-[#DCE3EC] pb-3.5">
                  <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-[#4B5C73]">
                    Operational Footprint
                  </span>
                  <span className="font-mono text-[0.76rem] font-semibold text-[#0F1F36]">
                    {activeRegion ?? "England & Scotland"}
                  </span>
                </div>
                <div className="mx-auto mt-5 w-full max-w-[420px]">
                  <CoverageMap active={activeRegion} onHover={setHoveredRegion} tone="light" />
                </div>
                <div className="mt-5 flex items-center justify-center gap-6 border-t border-[#DCE3EC] pt-4 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#4B5C73]">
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

          {/* Date-gated Christmas 2026 Shutdown Banner */}
          {showChristmas && (
            <div className="mt-14 rounded-lg border border-[#DCE3EC] border-l-2 border-l-[#B91C1C] bg-[#FFFFFF] p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#B91C1C]">
                    {christmas.eyebrow} · Holiday Shutdown Cover
                  </p>
                  <h3 className={cn(HEADING, "mt-2 text-[1.45rem] leading-tight text-[#0F1F36]")}>
                    {christmas.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-[0.94rem] leading-[1.64] text-[#3D4C61]">{christmas.body}</p>
                  <ul className="mt-5 grid gap-4 border-t border-[#DCE3EC] pt-5 sm:grid-cols-3">
                    {christmas.dates.map((d) => (
                      <li key={d.title}>
                        <span className="block text-[0.86rem] font-semibold text-[#0F1F36]">{d.title}</span>
                        <span className="mt-0.5 block text-[0.82rem] leading-snug text-[#4B5C73]">{d.body}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                  <Link
                    href="/get-a-quote/"
                    className={cn(
                      "inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#0F1F36] px-5 text-[0.9rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Book shutdown dates
                    <Icon name="arrowRight" size={15} />
                  </Link>
                  <Link
                    href="/christmas-security-dog-cover/"
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#0F1F36] underline decoration-[#DCE3EC] underline-offset-4 transition-colors hover:decoration-[#0F1F36]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Christmas cover guide
                    <Icon name="arrowRight" size={14} />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 7. Commercial Buyer FAQs ── */}
      <section aria-labelledby="corporate-faq-title" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW}>06 · Buyer FAQs</p>
              </div>
              <h2
                id="corporate-faq-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.75rem,1.25rem+1.5vw,2.4rem)] leading-[1.12] text-[#0F1F36]",
                )}
              >
                K9 &amp; site security, answered.
              </h2>
              <p className="mt-3.5 text-[0.95rem] leading-[1.65] text-[#3D4C61]">
                Practical answers for commercial buyers assessing K9 patrols, Guard Dogs Act 1975 compliance, combined
                guarding and flexible cover terms.
              </p>

              {/* Direct Control-Room Contact Card */}
              <div className="mt-7 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-6">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                  <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#0F1F36]">
                    24/7 UK Control Room
                  </span>
                </div>
                <p className="mt-2.5 text-[0.9rem] leading-[1.6] text-[#3D4C61]">
                  Need an immediate deployment or short-notice cover tonight? Speak directly with our operations team.
                </p>
                <a
                  href={contact.phone.href}
                  className={cn(
                    "mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#DCE3EC] bg-[#F4F6F9] font-mono text-[0.94rem] font-semibold tabular text-[#0F1F36] transition-colors hover:border-[#0F1F36] hover:bg-[#FFFFFF]",
                    FOCUS_LIGHT,
                  )}
                >
                  <Icon name="phone" size={15} className="text-[#3D4C61]" />
                  {contact.phone.display}
                </a>
                <p className="mt-3 text-center text-[0.82rem] text-[#4B5C73]">
                  Or email{" "}
                  <a
                    href={`mailto:${contact.email}`}
                    className={cn(
                      "font-medium text-[#0F1F36] underline decoration-[#DCE3EC] underline-offset-4 hover:decoration-[#0F1F36]",
                      FOCUS_LIGHT,
                    )}
                  >
                    {contact.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <CorporateFaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Single Closing Consultation Band ── */}
      <section aria-labelledby="corporate-cta-title" className="bg-[#FFFFFF] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-8 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                  <p className={EYEBROW}>Free Site Risk Assessment</p>
                </div>
                <h2
                  id="corporate-cta-title"
                  className={cn(
                    HEADING,
                    "mt-3.5 text-[clamp(1.75rem,1.25rem+1.6vw,2.55rem)] leading-[1.1] text-balance text-[#0F1F36]",
                  )}
                >
                  Arrange a free site risk assessment
                </h2>
                <p className="mt-3.5 max-w-xl text-[0.98rem] leading-[1.66] text-[#3D4C61]">
                  Share your site postcode, cover hours and operational risks. We visit the site free of charge and
                  deliver a tailored written quote within 48 hours.
                </p>
              </div>

              <div className="flex flex-col gap-3.5 lg:col-span-5 lg:items-end">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/get-a-quote/"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#0F1F36] px-6 text-[0.94rem] font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#1B3254]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Get a quote
                    <Icon name="arrowRight" size={16} strokeWidth={2} />
                  </Link>
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#DCE3EC] bg-[#FFFFFF] px-5 font-mono text-[0.94rem] font-semibold tabular text-[#0F1F36] transition-colors duration-150 hover:border-[#0F1F36]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="phone" size={15} className="text-[#3D4C61]" />
                    {contact.phone.display}
                  </a>
                </div>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-2 text-[0.88rem] font-medium text-[#3D4C61] transition-colors hover:text-[#0F1F36]",
                    FOCUS_LIGHT,
                  )}
                >
                  <Icon name="whatsapp" size={16} className="text-[#3D4C61]" />
                  <span>
                    Message 24/7 control room on WhatsApp (
                    <span className="font-mono tabular">{contact.mobile.display}</span>)
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
