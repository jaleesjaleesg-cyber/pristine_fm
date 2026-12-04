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
import { getService, k9Faqs, k9Hub } from "@/content/services";
import { manchesterHub } from "@/content/manchester";
import { photos, type PhotoKey } from "@/content/media";
import { CoverageMap } from "@/components/sections/CoverageMap";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
const EYEBROW_LIGHT = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#755A32]";
const EYEBROW_DARK = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]";
const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162420]";
const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A87A]";

const keyFacts = [
  { value: `${company.yearsProtecting} years`, label: "Protecting UK commercial sites" },
  { value: `${pricing.guard.from} / hr`, label: "Static guards from" },
  { value: `${pricing.dog.from} / hr`, label: "Patrol dog teams from" },
  { value: "48 hours", label: "Written quote after free site check" },
] as const;

const secondarySectorSlugs = [
  { slug: "construction-site-security", tag: "Sites" },
  { slug: "vacant-property-security", tag: "Sites" },
  { slug: "commercial-property-security", tag: "Sites" },
  { slug: "waking-watch", tag: "Fire safety" },
  { slug: "fire-marshals", tag: "Fire safety" },
] as const;

const secondarySectors = secondarySectorSlugs.map(({ slug, tag }) => {
  const s = getService(slug);
  return {
    href: `/${s.slug}/`,
    title: s.navLabel,
    summary: s.summary,
    tag,
  };
});

const methodologyPillars: {
  number: string;
  title: string;
  image: PhotoKey;
  body: string;
  checks: readonly string[];
}[] = [
  {
    number: "01",
    title: "Detect",
    image: "handlerNight",
    body: "A trained patrol dog picks up movement and scent across dark boundaries, yards and compounds long before fixed cameras or lone foot patrols notice a breach.",
    checks: [
      "Early warning across unlit fence lines and dead ground",
      "Covers wide commercial and construction estates efficiently",
    ],
  },
  {
    number: "02",
    title: "Deter",
    image: "dogUnitDusk",
    body: "A liveried K9 unit, Guard Dogs Act boundary signage and an SIA-licensed handler patrolling on foot send an unmistakable signal that the site is actively watched.",
    checks: [
      "Irregular foot patrols that stop opportunist trespass early",
      "Purpose-fitted K9 vehicles stationed visibly on site",
    ],
  },
  {
    number: "03",
    title: "Respond",
    image: "handlerStreet",
    body: "Every handler works their dog under direct control to written site assignment instructions, with scheduled welfare check-ins and escalation via our 24/7 UK control room.",
    checks: [
      "Time-stamped patrol records and clear morning handovers",
      "Dependable night-shift support alongside static gatehouse guards",
    ],
  },
];

function HeritageFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="border-t border-[#E0DDD4]">
      {k9Faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        const btnId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;

        return (
          <div key={faq.q} className="border-b border-[#E0DDD4]">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className={cn(
                  "flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-150 hover:text-[#162420]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-[0.72rem] tabular text-[#755A32]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.04rem] font-medium leading-snug text-[#1A1E1D] sm:text-[1.1rem]">
                    {faq.q}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[#4E5754]"
                >
                  <Icon name={isOpen ? "minus" : "plus"} size={16} strokeWidth={1.6} />
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="pb-7 pl-9 pr-6 sm:pl-11"
              >
                <p className="max-w-2xl text-[0.97rem] leading-[1.74] text-[#4A524F]">{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function HeritageHome() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const showChristmas = new Date() <= new Date(christmas.showUntil);

  return (
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
      {/* ── 1. Two-Tone Executive Split Hero (Deep British Pine) ── */}
      <section
        aria-labelledby="heritage-hero-title"
        data-surface="dark"
        className="bg-[#162420] py-14 text-[#FCFBFA] lg:py-20"
      >
        <div className={cn(WRAP, "grid items-center gap-12 lg:grid-cols-12 lg:gap-16")}>
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]/70" />
              <p className={EYEBROW_DARK}>
                SIA Approved Contractor · NASDU Member {accreditations.nasdu.membership}
              </p>
            </div>

            <h1
              id="heritage-hero-title"
              className={cn(
                SERIF,
                "mt-6 text-[clamp(2.5rem,1.4rem+3.4vw,4.35rem)] leading-[1.06] text-balance text-[#FCFBFA]",
              )}
            >
              Discreet, dependable K9 patrols and site security.
            </h1>

            <p className="mt-7 max-w-xl text-pretty text-[1.05rem] leading-[1.72] text-[#C7D0CC] md:text-[1.1rem]">
              SIA-licensed, NASDU Level 2 dog handlers and BS 7858 vetted static guards protecting construction,
              commercial and vacant sites across England and Scotland. Every deployment begins with a free site risk
              assessment and a tailored written quote within 48 hours.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <Link
                href="/get-a-quote/"
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#FCFBFA] px-6 text-[0.94rem] font-medium text-[#162420] transition-colors duration-200 hover:bg-[#ECE9E0]",
                  FOCUS_DARK,
                )}
              >
                Arrange a site quote
                <Icon name="arrowRight" size={16} strokeWidth={1.75} />
              </Link>
              <a
                href={contact.phone.href}
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-[rgba(255,255,255,0.25)] bg-transparent px-6 text-[0.94rem] font-medium text-[#FCFBFA] transition-colors duration-200 hover:border-[#C5A87A] hover:bg-[rgba(255,255,255,0.06)]",
                  FOCUS_DARK,
                )}
              >
                <Icon name="phone" size={15} strokeWidth={1.75} className="text-[#C5A87A]" />
                <span className="tabular">Call {contact.phone.display}</span>
              </a>
            </div>

            <p className="mt-10 border-t border-[rgba(255,255,255,0.12)] pt-5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#9AA8A3]">
              {company.yearsProtecting} years protecting UK sites · London, Manchester &amp; Wetherby · 24/7 control room
            </p>
          </div>

          <div className="lg:col-span-5">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[rgba(255,255,255,0.12)] bg-[#1C2D28] lg:aspect-[4/5]">
                <Image
                  src={photos.handlerNight.src}
                  alt={photos.handlerNight.alt}
                  fill
                  preload
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                  style={{ objectPosition: photos.handlerNight.focus }}
                />
              </div>
              <figcaption className="mt-3 font-mono text-[0.69rem] uppercase tracking-[0.09em] text-[#9AA8A3]">
                SIA-licensed handler &amp; patrol dog · 24/7 UK deployment
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── 2. Quiet Credentials & Key Facts Strip ── */}
      <section aria-label="Key credentials and rates" className="border-b border-[#E0DDD4] bg-[#FCFBFA]">
        <div className={cn(WRAP, "grid grid-cols-2 lg:grid-cols-4")}>
          {keyFacts.map((fact, i) => (
            <div
              key={fact.label}
              className={cn(
                "border-[#E0DDD4] py-8 lg:py-10",
                i % 2 === 1 ? "border-l pl-6 lg:pl-8" : "pr-6 lg:pr-8",
                i >= 2 && "border-t lg:border-t-0",
                i === 2 && "lg:border-l lg:pl-8",
              )}
            >
              <span aria-hidden="true" className="block h-[2px] w-7 bg-[#9A7B4F]" />
              <p
                className={cn(
                  SERIF,
                  "mt-4 tabular text-[clamp(1.7rem,1.2rem+1.3vw,2.3rem)] leading-none text-[#1A1E1D]",
                )}
              >
                {fact.value}
              </p>
              <p className="mt-2.5 text-[0.88rem] leading-snug text-[#4A524F]">{fact.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. Asymmetric Services & Greater Manchester Showcase ── */}
      <section aria-labelledby="heritage-services-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-24 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={EYEBROW_LIGHT}>01 · Services &amp; Sectors</p>
              <h2
                id="heritage-services-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#1A1E1D]",
                )}
              >
                Composed protection for commercial, construction and vacant sites.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.98rem] leading-[1.7] text-[#4A524F] lg:ml-auto lg:max-w-md">
                {k9Hub.summary}
              </p>
              <div className="mt-4 lg:ml-auto lg:max-w-md">
                <Link
                  href="/services/"
                  className={cn(
                    "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 transition-colors hover:decoration-[#162420]",
                    FOCUS_LIGHT,
                  )}
                >
                  View all services <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>
          </div>

          {/* Top asymmetric featured pair: 7 cols K9 Patrol Dogs + 5 cols Static & Retail Guarding */}
          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            {/* Wide featured K9 Patrol Dogs card */}
            <article className="flex flex-col overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] lg:col-span-7">
              <div className="relative h-[240px] w-full overflow-hidden border-b border-[#E0DDD4] bg-[#EAE6DC] sm:h-[290px] lg:h-[310px]">
                <Image
                  src={photos.dogUnitDusk.src}
                  alt={photos.dogUnitDusk.alt}
                  fill
                  sizes="(min-width:1024px) 56vw, 100vw"
                  className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                  style={{ objectPosition: photos.dogUnitDusk.focus }}
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-8 lg:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className={EYEBROW_LIGHT}>K9 Patrol Units</p>
                  <span className="font-mono text-[0.72rem] tabular uppercase tracking-[0.08em] text-[#4E5754]">
                    From {pricing.dog.from} / hr
                  </span>
                </div>
                <h3 className={cn(SERIF, "mt-3 text-[1.85rem] leading-tight text-[#1A1E1D]")}>K9 Patrol Dogs</h3>
                <p className="mt-3 max-w-xl text-[0.96rem] leading-[1.7] text-[#4A524F]">
                  General-purpose patrol dogs worked by SIA-licensed handlers holding the{" "}
                  {accreditations.nasdu.handlerAward}. Visible deterrence across dark perimeters, compounds, logistics
                  yards and out-of-hours sites, fully compliant with the Guard Dogs Act 1975.
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#E0DDD4] pt-6">
                  <Link
                    href="/patrol-dogs/"
                    className={cn(
                      "group inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 transition-colors hover:decoration-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Patrol dogs
                    <Icon
                      name="arrowRight"
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link
                    href="/k9-security/"
                    className={cn(
                      "group inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#4A524F] transition-colors hover:text-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    All K9 services
                    <Icon
                      name="arrowRight"
                      size={15}
                      className="text-[#755A32] transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </article>

            {/* Static & Retail Guarding card */}
            <article className="flex flex-col overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] lg:col-span-5">
              <div className="relative h-[240px] w-full overflow-hidden border-b border-[#E0DDD4] bg-[#EAE6DC] sm:h-[290px] lg:h-[310px]">
                <Image
                  src={photos.patrolVanGate.src}
                  alt={photos.patrolVanGate.alt}
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                  style={{ objectPosition: photos.patrolVanGate.focus }}
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-8 lg:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className={EYEBROW_LIGHT}>SIA Guarding</p>
                  <span className="font-mono text-[0.72rem] tabular uppercase tracking-[0.08em] text-[#4E5754]">
                    From {pricing.guard.from} / hr
                  </span>
                </div>
                <h3 className={cn(SERIF, "mt-3 text-[1.85rem] leading-tight text-[#1A1E1D]")}>
                  Static &amp; Retail Guarding
                </h3>
                <p className="mt-3 text-[0.96rem] leading-[1.7] text-[#4A524F]">
                  Dedicated SIA-licensed, BS 7858 vetted officers stationed on site for gatehouse control, reception
                  duties, retail floor reassurance and logged overnight patrols.
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#E0DDD4] pt-6">
                  <Link
                    href="/static-site-security/"
                    className={cn(
                      "group inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 transition-colors hover:decoration-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Static &amp; retail guarding
                    <Icon
                      name="arrowRight"
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link
                    href="/manned-guarding/"
                    className={cn(
                      "group inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#4A524F] transition-colors hover:text-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Manned guarding
                    <Icon
                      name="arrowRight"
                      size={15}
                      className="text-[#755A32] transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* 2x3 Ivory Card Grid: 5 sectors/fire services + featured Greater Manchester hub */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {secondarySectors.map((sector) => (
              <Link
                key={sector.href}
                href={sector.href}
                className={cn(
                  "group flex flex-col rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-7 transition-colors duration-200 hover:border-[#BDB6A7]",
                  FOCUS_LIGHT,
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#4E5754]">
                    {sector.tag}
                  </span>
                  <Icon
                    name="arrowUpRight"
                    size={16}
                    className="text-[#755A32] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
                <h3 className={cn(SERIF, "mt-4 text-[1.48rem] leading-tight text-[#1A1E1D]")}>{sector.title}</h3>
                <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#4A524F]">{sector.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.86rem] font-medium text-[#162420]">
                  View service
                  <Icon
                    name="arrowRight"
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}

            {/* Featured Greater Manchester (M2 1DH) Hub Card */}
            <Link
              href="/manchester/"
              className={cn(
                "group flex flex-col rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#9A7B4F] bg-[#FCFBFA] p-7 transition-colors duration-200 hover:border-[#9A7B4F]",
                FOCUS_LIGHT,
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className={EYEBROW_LIGHT}>Regional Hub · {manchesterHub.postcode}</span>
                <Icon
                  name="arrowUpRight"
                  size={16}
                  className="text-[#755A32] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </div>
              <h3 className={cn(SERIF, "mt-4 text-[1.48rem] leading-tight text-[#1A1E1D]")}>
                Greater Manchester
              </h3>
              <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#4A524F]">
                Coordinated from {manchesterHub.fullAddress} across all ten Greater Manchester boroughs, Trafford Park,
                Salford Quays, Airport City and the M60/M62 corridors.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.86rem] font-medium text-[#162420]">
                Explore Manchester coverage
                <Icon
                  name="arrowRight"
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. How Our Teams Work — Detect, Deter, Respond ── */}
      <section aria-labelledby="heritage-method-title" className="border-b border-[#E0DDD4] bg-[#FCFBFA] py-24 lg:py-28">
        <div className={WRAP}>
          <div className="max-w-2xl">
            <p className={EYEBROW_LIGHT}>02 · How Our Teams Work</p>
            <h2
              id="heritage-method-title"
              className={cn(
                SERIF,
                "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#1A1E1D]",
              )}
            >
              Detect, deter and respond — with calm authority.
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.7] text-[#4A524F]">
              Every canine unit pairs a trained working dog with an SIA-licensed handler holding the{" "}
              {accreditations.nasdu.handlerAward}, operating strictly under the Guard Dogs Act 1975.
            </p>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            {methodologyPillars.map((pillar) => {
              const ph = photos[pillar.image];
              return (
                <article key={pillar.title} className="flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#EFECE4]">
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      sizes="(min-width:1024px) 30vw, 100vw"
                      className="object-cover [filter:saturate(0.86)_contrast(1.03)]"
                      style={{ objectPosition: ph.focus }}
                    />
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="font-mono text-[0.74rem] font-medium tabular tracking-[0.1em] text-[#755A32]">
                      {pillar.number}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-[#E0DDD4]" />
                  </div>
                  <h3 className={cn(SERIF, "mt-3 text-[1.75rem] leading-tight text-[#1A1E1D]")}>{pillar.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-[1.7] text-[#4A524F]">{pillar.body}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-[#E0DDD4] pt-4 text-[0.88rem] text-[#4A524F]">
                    {pillar.checks.map((check) => (
                      <li key={check} className="flex items-start gap-2.5">
                        <Icon name="check" size={15} className="mt-0.5 shrink-0 text-[#755A32]" />
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. Transparent Rates & 4-Step Site Mobilisation ── */}
      <section aria-labelledby="heritage-rates-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-24 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={EYEBROW_LIGHT}>03 · Transparent Rates</p>
              <h2
                id="heritage-rates-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#1A1E1D]",
                )}
              >
                Clear hourly rates, confirmed in writing before cover starts.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.97rem] leading-[1.7] text-[#4A524F]">{pricing.note}</p>
            </div>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {(["guard", "dog"] as const).map((key) => {
              const tier = pricing[key];
              const displayTitle = key === "guard" ? "Static Security Guard" : "Patrol Dog & Handler";
              return (
                <div
                  key={key}
                  className="flex flex-col rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-8 lg:p-10"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={EYEBROW_LIGHT}>{tier.subtitle}</p>
                      <h3 className={cn(SERIF, "mt-2 text-[1.75rem] leading-tight text-[#1A1E1D]")}>
                        {displayTitle}
                      </h3>
                    </div>
                    <span className="inline-flex items-center rounded border border-[#E0DDD4] bg-[#F5F3EE] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#4A524F]">
                      {key === "dog" ? "NASDU L2 K9" : "SIA licensed"}
                    </span>
                  </div>

                  <div className="mt-8 flex items-baseline gap-2">
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#4E5754]">From</span>
                    <span className={cn(SERIF, "tabular text-[2.9rem] leading-none text-[#1A1E1D]")}>
                      {tier.from}
                    </span>
                    <span className="font-mono text-[0.78rem] text-[#4E5754]">/ hr</span>
                  </div>
                  <p className="mt-2 text-[0.9rem] text-[#4A524F]">{tier.range}</p>

                  <ul className="mt-7 space-y-3 border-t border-[#E0DDD4] pt-6 text-[0.94rem] text-[#4A524F]">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#755A32]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                    <Link
                      href={tier.href}
                      className={cn(
                        "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 transition-colors hover:decoration-[#162420]",
                        FOCUS_LIGHT,
                      )}
                    >
                      {tier.linkLabel} details <Icon name="arrowRight" size={15} />
                    </Link>
                    <Link
                      href="/get-a-quote/"
                      className={cn(
                        "inline-flex h-10 items-center justify-center rounded-md border border-[#CFCAC0] bg-transparent px-4 text-[0.86rem] font-medium text-[#162420] transition-colors hover:border-[#162420] hover:bg-[#F5F3EE]",
                        FOCUS_LIGHT,
                      )}
                    >
                      Request quote
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4-Column Horizontal Mobilisation Bar */}
          <div className="mt-8 rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-8 lg:p-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className={EYEBROW_LIGHT}>Site Mobilisation · Free Risk Assessment</p>
                <h3 className={cn(SERIF, "mt-2 text-[1.65rem] leading-tight text-[#1A1E1D]")}>
                  Four measured steps from enquiry to live cover.
                </h3>
              </div>
              <Link
                href="/get-a-quote/"
                className={cn(
                  "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-[#162420] px-5 text-[0.9rem] font-medium text-[#FCFBFA] transition-colors duration-200 hover:bg-[#213630]",
                  FOCUS_LIGHT,
                )}
              >
                Book free site check <Icon name="arrowRight" size={15} />
              </Link>
            </div>

            <ol className="mt-8 grid gap-8 border-t border-[#E0DDD4] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, i) => (
                <li key={step.title}>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[0.72rem] font-medium tabular tracking-[0.1em] text-[#755A32]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="h-px w-6 bg-[#E0DDD4]" />
                  </div>
                  <h4 className="mt-3 text-[1rem] font-medium text-[#1A1E1D]">{step.title}</h4>
                  <p className="mt-2 text-[0.9rem] leading-[1.65] text-[#4A524F]">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── 6. Standards, Governance & Working Dog Welfare (Deep British Pine) ── */}
      <section
        aria-labelledby="heritage-governance-title"
        data-surface="dark"
        className="bg-[#162420] py-24 text-[#FCFBFA] lg:py-28"
      >
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]/70" />
                <p className={EYEBROW_DARK}>04 · Standards, Governance &amp; Welfare</p>
              </div>
              <h2
                id="heritage-governance-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#FCFBFA]",
                )}
              >
                Audited accreditations and responsible canine care.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.98rem] leading-[1.7] text-[#C7D0CC]">
                For {company.yearsProtecting} years, {company.name} ({company.legalName}, company no.{" "}
                {company.companyNumber}) has delivered verified, audited site security across England and Scotland.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            {/* SIA Approved Contractor */}
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-[rgba(255,255,255,0.12)] bg-[#1C2D28] p-8 transition-colors duration-200 hover:border-[#C5A87A]/60 lg:col-span-6",
                FOCUS_DARK,
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex h-16 items-center justify-center rounded-md bg-[#FCFBFA] px-3 py-2">
                  <Image
                    src={accreditations.sia.logo}
                    alt="SIA Approved Contractor logo"
                    width={101}
                    height={122}
                    className="h-12 w-auto object-contain"
                  />
                </span>
                <span className="inline-flex items-center rounded border border-[rgba(255,255,255,0.12)] bg-[#162420] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#C5A87A]">
                  Ref BOSESESC02
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-6 text-[1.55rem] leading-tight text-[#FCFBFA]")}>
                {accreditations.sia.name}
              </h3>
              <p className="mt-2.5 text-[0.94rem] leading-[1.68] text-[#C7D0CC]">
                Independently audited status confirming our screening, supervision and operational governance meet
                Security Industry Authority standards.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.88rem] font-medium text-[#C5A87A] transition-colors group-hover:text-[#FCFBFA]">
                Verify on the live Home Office register <Icon name="arrowUpRight" size={15} />
              </span>
            </a>

            {/* NASDU Associate Company Member */}
            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-[rgba(255,255,255,0.12)] bg-[#1C2D28] p-8 transition-colors duration-200 hover:border-[#C5A87A]/60 lg:col-span-6",
                FOCUS_DARK,
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex h-16 items-center justify-center rounded-md bg-[#FCFBFA] px-3.5 py-2">
                  <Image
                    src={accreditations.nasdu.logo}
                    alt="NASDU Associate Company Member logo"
                    width={535}
                    height={210}
                    className="h-11 w-auto object-contain"
                  />
                </span>
                <span className="inline-flex items-center rounded border border-[rgba(255,255,255,0.12)] bg-[#162420] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#C5A87A]">
                  Member {accreditations.nasdu.membership} · Valid to {accreditations.nasdu.validUntil}
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-6 text-[1.55rem] leading-tight text-[#FCFBFA]")}>
                {accreditations.nasdu.name}
              </h3>
              <p className="mt-2.5 text-[0.94rem] leading-[1.68] text-[#C7D0CC]">
                Certificate valid until {accreditations.nasdu.validUntil}. Our patrol dog handlers hold the{" "}
                {accreditations.nasdu.handlerAward} and work in line with BS 8517-1.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.88rem] font-medium text-[#C5A87A] transition-colors group-hover:text-[#FCFBFA]">
                View membership certificate <Icon name="arrowUpRight" size={15} />
              </span>
            </a>

            {/* Statutory, Vetting & ICO Row */}
            <div className="grid gap-6 md:grid-cols-3 lg:col-span-12">
              <div className="rounded-lg border border-[rgba(255,255,255,0.12)] bg-[#1C2D28] p-7">
                <p className={EYEBROW_DARK}>Personnel Screening</p>
                <h3 className="mt-3 text-[1.05rem] font-medium text-[#FCFBFA]">BS 7858 vetted &amp; SIA licensed</h3>
                <p className="mt-2 text-[0.92rem] leading-[1.66] text-[#C7D0CC]">
                  Every officer and handler completes BS 7858 vetting, SIA licence verification and right-to-work checks
                  prior to site deployment.
                </p>
              </div>
              <div className="rounded-lg border border-[rgba(255,255,255,0.12)] bg-[#1C2D28] p-7">
                <p className={EYEBROW_DARK}>Statutory Compliance</p>
                <h3 className="mt-3 text-[1.05rem] font-medium text-[#FCFBFA]">Guard Dogs Act 1975 &amp; BS 8517-1</h3>
                <p className="mt-2 text-[0.92rem] leading-[1.66] text-[#C7D0CC]">
                  Dogs work under direct handler control at all times, never roam loose on site, and clear K9 warning
                  signage is placed at site entrances.
                </p>
              </div>
              <div className="rounded-lg border border-[rgba(255,255,255,0.12)] bg-[#1C2D28] p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className={EYEBROW_DARK}>Data Governance</p>
                  <span className="inline-flex items-center justify-center rounded bg-[#FCFBFA] px-2 py-1">
                    <Image
                      src={accreditations.ico.logo}
                      alt={accreditations.ico.name}
                      width={400}
                      height={225}
                      className="h-5 w-auto object-contain"
                    />
                  </span>
                </div>
                <h3 className="mt-3 text-[1.05rem] font-medium text-[#FCFBFA]">Registered with the ICO</h3>
                <p className="mt-2 text-[0.92rem] leading-[1.66] text-[#C7D0CC]">
                  Site logs, visitor sign-in sheets and incident reports handled strictly under UK GDPR and the Data
                  Protection Act 2018.
                </p>
              </div>
            </div>

            {/* Working Dog Welfare + Kennels Frame */}
            <div className="grid gap-10 rounded-lg border border-[rgba(255,255,255,0.12)] bg-[#1C2D28] p-8 lg:col-span-12 lg:grid-cols-12 lg:items-center lg:p-10">
              <div className="lg:col-span-7">
                <p className={EYEBROW_DARK}>Working Dog Welfare</p>
                <h3
                  className={cn(
                    SERIF,
                    "mt-3 text-[clamp(1.7rem,1.2rem+1.4vw,2.3rem)] leading-[1.14] text-[#FCFBFA]",
                  )}
                >
                  Working dogs, cared for as professionals.
                </h3>
                <p className="mt-3 max-w-xl text-[0.96rem] leading-[1.7] text-[#C7D0CC]">
                  A rested, healthy dog is an alert and reliable working partner. Welfare is planned into every shift
                  rota, vehicle inspection and site handover.
                </p>
                <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-[rgba(255,255,255,0.12)] pt-7 sm:grid-cols-2">
                  {welfarePoints.map((w) => (
                    <div key={w.title}>
                      <dt className="flex items-center gap-2 text-[0.98rem] font-medium text-[#FCFBFA]">
                        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A87A]" />
                        {w.title}
                      </dt>
                      <dd className="mt-1.5 text-[0.9rem] leading-[1.64] text-[#C7D0CC]">{w.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-5">
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[rgba(255,255,255,0.12)] bg-[#162420] lg:aspect-[4/5]">
                    <Image
                      src={photos.kennelsSite.src}
                      alt={photos.kennelsSite.alt}
                      fill
                      sizes="(min-width:1024px) 36vw, 100vw"
                      className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                      style={{ objectPosition: photos.kennelsSite.focus }}
                    />
                  </div>
                  <figcaption className="mt-2.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#9AA8A3]">
                    Purpose-fitted K9 vehicle · Ventilated kennels, fresh water &amp; first aid
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. UK Coverage, Regional Offices, Flat Map & Christmas 2026 Notice ── */}
      <section aria-labelledby="heritage-coverage-title" className="border-b border-[#E0DDD4] bg-[#FCFBFA] py-24 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className={EYEBROW_LIGHT}>05 · UK Coverage</p>
              <h2
                id="heritage-coverage-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#1A1E1D]",
                )}
              >
                Local offices. National reach.
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.7] text-[#4A524F]">
                SIA-licensed officers and NASDU Level 2 dog handlers ready to deploy across England and Scotland —
                coordinated from our regional offices in London, Manchester and Wetherby.
              </p>

              <ul className="mt-9 grid grid-cols-2 gap-x-6 sm:grid-cols-3" aria-label="Coverage regions">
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
                        className={cn(
                          "flex w-full items-center gap-2.5 border-b border-[#E0DDD4] py-3 text-left text-[0.92rem] transition-colors",
                          isActive ? "font-medium text-[#162420]" : "text-[#4A524F] hover:text-[#1A1E1D]",
                          FOCUS_LIGHT,
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                            isActive ? "bg-[#9A7B4F]" : "bg-[#CBC6BA]",
                          )}
                        />
                        {area}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <ul className="mt-10 grid gap-4 sm:grid-cols-3" aria-label="Regional offices">
                {offices.map((office) => (
                  <li
                    key={office.city}
                    className="flex flex-col rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] p-5"
                  >
                    <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#162420]">
                      {office.city}
                    </p>
                    <address className="mt-2.5 text-[0.85rem] not-italic leading-relaxed text-[#4A524F]">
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
                        View Manchester page <Icon name="arrowRight" size={13} />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="mx-auto w-full max-w-[460px] rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-[#E0DDD4] pb-3.5">
                  <span className={EYEBROW_LIGHT}>Operational Footprint</span>
                  <span className="font-mono text-[0.72rem] text-[#1A1E1D]">
                    {activeRegion ?? "England & Scotland"}
                  </span>
                </div>
                <div className="mt-5">
                  <CoverageMap active={activeRegion} onHover={setActiveRegion} tone="light" />
                </div>
                <div className="mt-4 flex items-center justify-center gap-6 border-t border-[#E0DDD4] pt-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#4E5754]">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#162420]" /> Coverage area
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rotate-45 border border-[#162420]" /> Regional office
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Date-gated quiet Christmas 2026 shutdown notice */}
          {showChristmas && (
            <div className="mt-16 rounded-lg border border-[#E0DDD4] border-l-2 border-l-[#9A7B4F] bg-[#F5F3EE] p-7 lg:p-9">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className={EYEBROW_LIGHT}>{christmas.eyebrow} · Shutdown Cover</p>
                  <h3 className={cn(SERIF, "mt-2.5 text-[1.7rem] leading-tight text-[#1A1E1D]")}>
                    {christmas.title}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-[0.95rem] leading-[1.68] text-[#4A524F]">{christmas.body}</p>
                  <ul className="mt-5 grid gap-4 border-t border-[#E0DDD4] pt-5 sm:grid-cols-3">
                    {christmas.dates.map((d) => (
                      <li key={d.title}>
                        <span className="block text-[0.86rem] font-medium text-[#1A1E1D]">{d.title}</span>
                        <span className="mt-0.5 block text-[0.82rem] leading-snug text-[#4A524F]">{d.body}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[0.8rem] text-[#4E5754]">{christmas.footnote}</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                  <Link
                    href="/get-a-quote/"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#162420] px-6 text-[0.92rem] font-medium text-[#FCFBFA] transition-colors duration-200 hover:bg-[#213630]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Book shutdown dates <Icon name="arrowRight" size={15} />
                  </Link>
                  <Link
                    href="/christmas-security-dog-cover/"
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 transition-colors hover:decoration-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Christmas cover guide <Icon name="arrowRight" size={14} />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 8. FAQs & Single Composed Closing Consultation Card ── */}
      <section aria-labelledby="heritage-faq-title" className="bg-[#F5F3EE] py-24 lg:py-28">
        <JsonLd data={faqJsonLd(k9Faqs)} />
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className={EYEBROW_LIGHT}>06 · Common Questions</p>
              <h2
                id="heritage-faq-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(1.9rem,1.25rem+2vw,2.75rem)] leading-[1.12] text-[#1A1E1D]",
                )}
              >
                K9 security, answered.
              </h2>
              <p className="mt-4 text-[0.95rem] leading-[1.7] text-[#4A524F]">
                Need an immediate answer or short-notice cover? Call our 24/7 UK control room on{" "}
                <a
                  href={contact.phone.href}
                  className={cn(
                    "font-medium tabular text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 transition-colors hover:decoration-[#162420]",
                    FOCUS_LIGHT,
                  )}
                >
                  {contact.phone.display}
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <HeritageFaq />
            </div>
          </div>

          {/* Single composed consultation card */}
          <div className="mt-20 rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#9A7B4F] bg-[#FCFBFA] p-10 lg:mt-24 lg:p-14">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className={EYEBROW_LIGHT}>Free Site Risk Assessment · 48-Hour Written Quote</p>
                <h2
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(1.95rem,1.25rem+2.2vw,3rem)] leading-[1.08] text-balance text-[#1A1E1D]",
                  )}
                >
                  Arrange a free site risk assessment
                </h2>
                <p className="mt-4 max-w-xl text-[1.01rem] leading-[1.7] text-[#4A524F]">
                  Share your site postcode and required hours — we will inspect the site free of charge and send a
                  tailored written quote within 48 hours.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/get-a-quote/"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#162420] px-6 text-[0.94rem] font-medium text-[#FCFBFA] transition-colors duration-200 hover:bg-[#213630]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Arrange a site quote <Icon name="arrowRight" size={16} />
                  </Link>
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#CFCAC0] bg-transparent px-5 text-[0.94rem] font-medium tabular text-[#1A1E1D] transition-colors duration-200 hover:border-[#162420] hover:bg-[#F5F3EE]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="phone" size={15} className="text-[#755A32]" />
                    {contact.phone.display}
                  </a>
                </div>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-2 pt-1 text-[0.88rem] text-[#4A524F] transition-colors hover:text-[#162420]",
                    FOCUS_LIGHT,
                  )}
                >
                  <Icon name="whatsapp" size={16} className="text-[#4E5754]" />
                  Or message the 24/7 control room on WhatsApp ({contact.mobile.display})
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
