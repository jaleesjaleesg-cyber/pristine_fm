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

const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
const LABEL = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#595959]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]";

const GROUP_LABELS: Record<ServiceGroup, string> = {
  dogs: "K9",
  sites: "Sites",
  guarding: "Guarding",
  fire: "Fire safety",
};

const serviceLedger = [
  {
    href: "/k9-security/",
    title: k9Hub.shortTitle,
    summary: k9Hub.summary,
    tag: "K9",
  },
  ...services.map((s) => ({
    href: `/${s.slug}/`,
    title: s.navLabel,
    summary: s.summary,
    tag: GROUP_LABELS[s.group],
  })),
];

const keyFacts = [
  { value: `${company.yearsProtecting} years`, label: "Protecting UK commercial sites" },
  { value: `${pricing.guard.from} / hr`, label: "SIA static security guards, from" },
  { value: `${pricing.dog.from} / hr`, label: "NASDU L2 patrol dog teams, from" },
  { value: "48 hours", label: "Written quote after free site visit" },
] as const;

const k9Pillars: {
  number: string;
  title: string;
  image: PhotoKey;
  body: string;
  points: readonly string[];
}[] = [
  {
    number: "01",
    title: "Detect",
    image: "handlerNight",
    body: "A trained patrol dog picks up movement and scent across dark boundaries, compounds and blind spots well before fixed cameras or solo foot patrols.",
    points: ["Early alert along fence lines and yards", "Covers multi-acre, unlit sites efficiently"],
  },
  {
    number: "02",
    title: "Deter",
    image: "dogUnitDusk",
    body: "A marked K9 vehicle, compliant warning signage and an SIA-licensed handler on foot send an unmistakable signal that the site is actively protected.",
    points: ["High-visibility, irregular patrol intervals", "Discourages opportunist trespass before entry"],
  },
  {
    number: "03",
    title: "Respond",
    image: "handlerStreet",
    body: "Handlers work dogs under direct command to site-specific assignment instructions, with scheduled check-ins and escalation through our 24/7 UK control room.",
    points: ["Written escalation and handover logs", "Mobile back-up for night-shift guarding teams"],
  },
];

const protectedSites = [
  {
    title: "Construction sites",
    body: "Overnight, weekend and holiday-shutdown cover protecting excavators, generators, fuel bowsers, copper cable and site cabins.",
    href: "/construction-site-security/",
  },
  {
    title: "Industrial & logistics yards",
    body: "Foot patrols across distribution hubs, loading bays, parked HGV trailers, container yards and perimeter fencing.",
    href: "/manned-guarding/",
  },
  {
    title: "Vacant commercial units",
    body: "Visible boundary patrols and logged external inspections around empty warehouses, offices, pubs and redevelopment sites.",
    href: "/vacant-property-security/",
  },
  {
    title: "Commercial estates",
    body: "Out-of-hours perimeter, service-yard and car-park patrols across business parks and multi-tenant industrial estates.",
    href: "/commercial-property-security/",
  },
  {
    title: "Utility & solar sites",
    body: "Wide-area perimeter patrols for solar farms, substations, water works, telecoms sites and rural enabling-works boundaries.",
    href: "/patrol-dogs/",
  },
  {
    title: "Retail parks & dealerships",
    body: "High-visibility night patrols protecting vehicle forecourts, storage compounds, retail units and service yards.",
    href: "/static-site-security/",
  },
] as const;

const nightRisks: { title: string; body: string; icon: IconName }[] = [
  { title: "Plant & machinery", body: "Excavators, telehandlers, generators and attachments targeted overnight.", icon: "crane" },
  { title: "Fuel", body: "Diesel siphoned from bulk tanks, bowsers and parked plant.", icon: "bolt" },
  { title: "Cable & copper", body: "Metal theft that strips commercial buildings and compounds.", icon: "radio" },
  { title: "Vandalism & arson", body: "Damage and fires that halt works and inflate insurance premiums.", icon: "fire" },
  { title: "Tools & materials", body: "Stock, tools and deliveries removed from yards and welfare cabins.", icon: "van" },
  { title: "Trespass & squatters", body: "Unauthorised access and occupation of empty buildings and compounds.", icon: "building" },
];

function MinimalFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="border-t border-[#E6E4DE]">
      {k9Faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        const btnId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;

        return (
          <div key={faq.q} className="border-b border-[#E6E4DE]">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className={cn(
                  "flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-150 hover:text-[#000000]",
                  FOCUS,
                )}
              >
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-[0.72rem] tabular text-[#595959]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.05rem] font-medium leading-snug text-[#171717] sm:text-[1.12rem]">
                    {faq.q}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[#525252]"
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
                <p className="max-w-2xl text-[0.98rem] leading-[1.72] text-[#525252]">{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function MinimalHome() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const showChristmas = new Date() <= new Date(christmas.showUntil);

  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
      <JsonLd data={faqJsonLd(k9Faqs)} />

      {/* ── 1. Serene Architectural Hero ── */}
      <section
        aria-labelledby="minimal-hero-title"
        className="bg-[#FAF9F6] pb-20 pt-[calc(var(--header-h)+48px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+56px)] lg:pb-28 lg:pt-[calc(var(--header-h)+var(--topbar-h)+72px)]"
      >
        <div className={cn(WRAP, "grid items-center gap-12 lg:grid-cols-12 lg:gap-16")}>
          <div className="lg:col-span-7">
            <p className={LABEL}>
              SIA Approved Contractor · NASDU Member {accreditations.nasdu.membership}
            </p>

            <h1
              id="minimal-hero-title"
              className={cn(
                SERIF,
                "mt-6 text-[clamp(2.5rem,1.4rem+3.4vw,4.35rem)] leading-[1.06] text-balance text-[#171717]",
              )}
            >
              Commercial K9 patrols and site security, managed properly.
            </h1>

            <p className="mt-7 max-w-xl text-pretty text-[1.06rem] leading-[1.7] text-[#525252] md:text-[1.1rem]">
              SIA-licensed, NASDU Level 2 dog handlers and vetted static guards protecting construction, commercial and
              vacant sites across the UK.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <Link
                href="/get-a-quote/"
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#171717] px-6 text-[0.94rem] font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#2E2E2E]",
                  FOCUS,
                )}
              >
                Request a site quote
                <Icon name="arrowRight" size={16} strokeWidth={1.75} />
              </Link>
              <a
                href={contact.phone.href}
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-[#D8D5CD] bg-transparent px-6 text-[0.94rem] font-medium text-[#171717] transition-colors duration-200 hover:border-[#171717] hover:bg-[#F3F1EC]",
                  FOCUS,
                )}
              >
                <Icon name="phone" size={15} strokeWidth={1.75} className="text-[#525252]" />
                <span className="tabular">Call {contact.phone.display}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC] lg:aspect-[4/5]">
                <Image
                  src={photos.dogUnitDusk.src}
                  alt={photos.dogUnitDusk.alt}
                  fill
                  preload
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover [filter:saturate(0.86)_contrast(1.03)]"
                  style={{ objectPosition: photos.dogUnitDusk.focus }}
                />
              </div>
              <figcaption className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.09em] text-[#595959]">
                Marked K9 unit · Out-of-hours perimeter patrol
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── 2. Key Facts Hairline Strip ── */}
      <section aria-label="Key figures" className="border-y border-[#E6E4DE] bg-[#FFFFFF]">
        <div className={cn(WRAP, "grid grid-cols-2 lg:grid-cols-4")}>
          {keyFacts.map((item, i) => (
            <div
              key={item.label}
              className={cn(
                "border-[#E6E4DE] py-8 lg:py-10",
                i % 2 === 1 ? "border-l pl-6 lg:pl-8" : "pr-6 lg:pr-8",
                i >= 2 && "border-t lg:border-t-0",
                i === 2 && "lg:border-l lg:pl-8",
              )}
            >
              <p className={cn(SERIF, "tabular text-[clamp(1.7rem,1.2rem+1.3vw,2.3rem)] leading-none text-[#171717]")}>
                {item.value}
              </p>
              <p className="mt-2.5 text-[0.88rem] leading-snug text-[#525252]">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. Core Services Ledger ── */}
      <section aria-labelledby="minimal-services-title" className="bg-[#FAF9F6] py-24 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={LABEL}>01 · Services</p>
              <h2
                id="minimal-services-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#171717]",
                )}
              >
                Disciplined cover across commercial, construction and vacant sites.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-[0.98rem] leading-[1.68] text-[#525252] lg:ml-auto lg:max-w-md lg:text-left">
                Every deployment begins with a free on-site risk assessment and written assignment instructions tailored
                to your boundaries and operating hours.
              </p>
              <div className="mt-4 lg:text-left">
                <Link
                  href="/services/"
                  className={cn(
                    "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 transition-colors hover:decoration-[#171717]",
                    FOCUS,
                  )}
                >
                  View all services <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>
          </div>

          <ul className="mt-14 border-t border-[#E6E4DE]">
            {serviceLedger.map((item, i) => (
              <li key={item.href} className="border-b border-[#E6E4DE]">
                <Link
                  href={item.href}
                  className={cn(
                    "group -mx-3 grid grid-cols-1 items-baseline gap-2 rounded-md px-3 py-5 transition-colors duration-200 hover:bg-[#F3F1EC] md:grid-cols-[52px_230px_1fr_auto] md:gap-8",
                    FOCUS,
                  )}
                >
                  <span className="font-mono text-[0.72rem] tabular text-[#595959]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.06rem] font-medium text-[#171717]">{item.title}</span>
                  <span className="text-[0.94rem] leading-[1.6] text-[#525252]">{item.summary}</span>
                  <span className="mt-2 flex items-center justify-between gap-4 md:mt-0 md:justify-end">
                    <span className="inline-flex items-center rounded bg-[#F1EFEA] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#44403C]">
                      {item.tag}
                    </span>
                    <Icon
                      name="arrowRight"
                      size={16}
                      className="text-[#595959] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#171717]"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Quiet featured regional row for Greater Manchester */}
          <div className="mt-6 rounded-lg border border-[#E6E4DE] bg-[#F3F1EC] px-6 py-5 sm:px-7">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center rounded bg-[#FFFFFF] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#44403C]">
                    Regional Hub · {manchesterHub.postcode}
                  </span>
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#595959]">
                    {manchesterHub.fullAddress}
                  </span>
                </div>
                <p className="mt-2.5 text-[1.02rem] font-medium text-[#171717]">
                  Greater Manchester K9 Patrols &amp; Site Guarding
                </p>
                <p className="mt-1 max-w-2xl text-[0.93rem] leading-relaxed text-[#525252]">
                  Dedicated commercial patrol dog units and SIA guarding across all ten Greater Manchester boroughs,
                  Trafford Park, Salford Quays, Airport City and the M60/M62 corridors.
                </p>
              </div>
              <Link
                href="/manchester/"
                className={cn(
                  "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-[#D8D5CD] bg-[#FFFFFF] px-5 text-[0.9rem] font-medium text-[#171717] transition-colors duration-200 hover:border-[#171717]",
                  FOCUS,
                )}
              >
                View Manchester page <Icon name="arrowRight" size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. How K9 Protection Works: Detect, Deter, Respond ── */}
      <section aria-labelledby="minimal-ddr-title" className="border-y border-[#E6E4DE] bg-[#FFFFFF] py-24 lg:py-28">
        <div className={WRAP}>
          <div className="max-w-2xl">
            <p className={LABEL}>02 · Canine Operations</p>
            <h2
              id="minimal-ddr-title"
              className={cn(
                SERIF,
                "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#171717]",
              )}
            >
              Detect, deter and respond — built for dark, exposed boundaries.
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.68] text-[#525252]">
              Each patrol team pairs a trained working dog with an SIA-licensed handler holding the{" "}
              {accreditations.nasdu.handlerAward}, working in compliance with the Guard Dogs Act 1975.
            </p>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            {k9Pillars.map((pillar) => {
              const ph = photos[pillar.image];
              return (
                <article key={pillar.title} className="flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC]">
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      sizes="(min-width:1024px) 30vw, 100vw"
                      className="object-cover [filter:saturate(0.84)_contrast(1.03)]"
                      style={{ objectPosition: ph.focus }}
                    />
                  </div>
                  <p className="mt-5 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#595959]">
                    {pillar.number}
                  </p>
                  <h3 className={cn(SERIF, "mt-2 text-[1.7rem] leading-tight text-[#171717]")}>{pillar.title}</h3>
                  <p className="mt-3 text-[0.96rem] leading-[1.68] text-[#525252]">{pillar.body}</p>
                  <ul className="mt-5 space-y-2 border-t border-[#E6E4DE] pt-4 text-[0.88rem] text-[#525252]">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <Icon name="check" size={15} className="mt-0.5 shrink-0 text-[#171717]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. Transparent Hourly Rates & Free Site Check ── */}
      <section aria-labelledby="minimal-rates-title" className="bg-[#FAF9F6] py-24 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={LABEL}>03 · Transparent Rates</p>
              <h2
                id="minimal-rates-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#171717]",
                )}
              >
                Clear hourly rates, confirmed in writing before deployment.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.98rem] leading-[1.68] text-[#525252]">{pricing.note}</p>
            </div>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {(["guard", "dog"] as const).map((key) => {
              const tier = pricing[key];
              return (
                <div
                  key={key}
                  className="flex flex-col rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 lg:p-10"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={LABEL}>{tier.subtitle}</p>
                      <h3 className={cn(SERIF, "mt-2 text-[1.75rem] leading-tight text-[#171717]")}>
                        {tier.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center rounded bg-[#F1EFEA] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#44403C]">
                      {key === "dog" ? "K9 unit" : "SIA licensed"}
                    </span>
                  </div>

                  <div className="mt-8 flex items-baseline gap-2">
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#595959]">From</span>
                    <span className={cn(SERIF, "tabular text-[2.85rem] leading-none text-[#171717]")}>{tier.from}</span>
                    <span className="font-mono text-[0.78rem] text-[#595959]">/ hr</span>
                  </div>
                  <p className="mt-2 text-[0.9rem] text-[#525252]">{tier.range}</p>

                  <ul className="mt-7 space-y-3 border-t border-[#E6E4DE] pt-6 text-[0.95rem] text-[#525252]">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#171717]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                    <Link
                      href={tier.href}
                      className={cn(
                        "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 transition-colors hover:decoration-[#171717]",
                        FOCUS,
                      )}
                    >
                      {tier.linkLabel} details <Icon name="arrowRight" size={15} />
                    </Link>
                    <Link
                      href="/get-a-quote/"
                      className={cn(
                        "inline-flex h-10 items-center justify-center rounded-md border border-[#D8D5CD] px-4 text-[0.86rem] font-medium text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F3F1EC]",
                        FOCUS,
                      )}
                    >
                      Request quote
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4-Step Horizontal Process Strip */}
          <div className="mt-8 rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 lg:p-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className={LABEL}>Free Site Risk Assessment Check</p>
                <h3 className={cn(SERIF, "mt-2 text-[1.6rem] leading-tight text-[#171717]")}>
                  From first enquiry to a briefed team on site.
                </h3>
              </div>
              <Link
                href="/get-a-quote/"
                className={cn(
                  "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-[#171717] px-5 text-[0.9rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                  FOCUS,
                )}
              >
                Book free site check <Icon name="arrowRight" size={15} />
              </Link>
            </div>

            <ol className="mt-8 grid gap-8 border-t border-[#E6E4DE] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, i) => (
                <li key={step.title}>
                  <span className="font-mono text-[0.72rem] tabular text-[#595959]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h4 className="mt-2.5 text-[1rem] font-medium text-[#171717]">{step.title}</h4>
                  <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#525252]">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── 6. Sites Protected & Out-of-Hours Risks ── */}
      <section aria-labelledby="minimal-sites-title" className="border-y border-[#E6E4DE] bg-[#FFFFFF] py-24 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className={LABEL}>04 · Sectors &amp; Sites</p>
                <h2
                  id="minimal-sites-title"
                  className={cn(
                    SERIF,
                    "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#171717]",
                  )}
                >
                  Sites where physical deterrence matters most.
                </h2>
                <p className="mt-4 max-w-md text-[0.98rem] leading-[1.68] text-[#525252]">
                  Canine security and vetted static guarding are built for large, open, isolated or empty sites after
                  hours.
                </p>
                <figure className="mt-8">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC]">
                    <Image
                      src={photos.handlerMalinoisSite.src}
                      alt={photos.handlerMalinoisSite.alt}
                      fill
                      sizes="(min-width:1024px) 38vw, 100vw"
                      className="object-cover [filter:saturate(0.84)_contrast(1.03)]"
                      style={{ objectPosition: photos.handlerMalinoisSite.focus }}
                    />
                  </div>
                  <figcaption className="mt-2.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#595959]">
                    Handler &amp; Belgian Malinois · Infrastructure compound
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="border-t border-[#E6E4DE]">
                {protectedSites.map((site, i) => (
                  <li key={site.title} className="border-b border-[#E6E4DE]">
                    <Link
                      href={site.href}
                      className={cn(
                        "group -mx-3 flex items-start justify-between gap-6 rounded-md px-3 py-6 transition-colors duration-200 hover:bg-[#F3F1EC]",
                        FOCUS,
                      )}
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-[0.72rem] tabular text-[#595959]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="text-[1.08rem] font-medium text-[#171717]">{site.title}</h3>
                          <p className="mt-1.5 text-[0.94rem] leading-[1.64] text-[#525252]">{site.body}</p>
                        </div>
                      </div>
                      <Icon
                        name="arrowUpRight"
                        size={17}
                        className="mt-1 shrink-0 text-[#595959] transition-colors group-hover:text-[#171717]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Risks deterred after dark: quiet 3x2 architectural grid */}
          <div className="mt-20 border-t border-[#E6E4DE] pt-16">
            <div className="max-w-2xl">
              <p className={LABEL}>Out-of-hours exposure</p>
              <h3 className={cn(SERIF, "mt-3 text-[clamp(1.65rem,1.2rem+1.4vw,2.3rem)] leading-[1.15] text-[#171717]")}>
                What our teams deter once contractors leave site.
              </h3>
            </div>
            <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#E6E4DE] sm:grid-cols-2 lg:grid-cols-3">
              {nightRisks.map((risk) => (
                <div key={risk.title} className="bg-[#FFFFFF] p-7">
                  <Icon name={risk.icon} size={19} strokeWidth={1.6} className="text-[#595959]" />
                  <h4 className="mt-5 text-[1.02rem] font-medium text-[#171717]">{risk.title}</h4>
                  <p className="mt-2 text-[0.92rem] leading-[1.62] text-[#525252]">{risk.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. Governance, Accreditations & Dog Welfare ── */}
      <section aria-labelledby="minimal-governance-title" className="bg-[#FAF9F6] py-24 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={LABEL}>05 · Governance &amp; Welfare</p>
              <h2
                id="minimal-governance-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#171717]",
                )}
              >
                Verified accreditations and responsible K9 standards.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.98rem] leading-[1.68] text-[#525252]">
                For {company.yearsProtecting} years, {company.name} ({company.legalName}, company no.{" "}
                {company.companyNumber}) has operated audited site protection across Northern England, the Midlands,
                Scotland and Greater London.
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
                "group flex flex-col rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 transition-colors duration-200 hover:border-[#171717] lg:col-span-6",
                FOCUS,
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-16 items-center">
                  <Image
                    src={accreditations.sia.logo}
                    alt="SIA Approved Contractor logo"
                    width={101}
                    height={122}
                    className="h-14 w-auto object-contain"
                  />
                </div>
                <span className="inline-flex items-center rounded bg-[#F1EFEA] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#44403C]">
                  Ref BOSESESC02
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-6 text-[1.5rem] leading-tight text-[#171717]")}>
                {accreditations.sia.name}
              </h3>
              <p className="mt-2.5 text-[0.94rem] leading-[1.65] text-[#525252]">
                Independently audited status confirming our screening, supervision and operational governance meet
                Security Industry Authority standards.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.88rem] font-medium text-[#171717]">
                Verify on the live Home Office register <Icon name="arrowUpRight" size={15} />
              </span>
            </a>

            {/* NASDU Associate Company Member */}
            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 transition-colors duration-200 hover:border-[#171717] lg:col-span-6",
                FOCUS,
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-16 items-center">
                  <Image
                    src={accreditations.nasdu.logo}
                    alt="NASDU Associate Company Member logo"
                    width={535}
                    height={210}
                    className="h-12 w-auto object-contain"
                  />
                </div>
                <span className="inline-flex items-center rounded bg-[#F1EFEA] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#44403C]">
                  Member {accreditations.nasdu.membership}
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-6 text-[1.5rem] leading-tight text-[#171717]")}>
                {accreditations.nasdu.name}
              </h3>
              <p className="mt-2.5 text-[0.94rem] leading-[1.65] text-[#525252]">
                Certificate valid until {accreditations.nasdu.validUntil}. Patrol dog handlers hold the{" "}
                {accreditations.nasdu.handlerAward} and work in line with BS 8517-1.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.88rem] font-medium text-[#171717]">
                View membership certificate <Icon name="arrowUpRight" size={15} />
              </span>
            </a>

            {/* Statutory & Vetting Row */}
            <div className="grid gap-6 md:grid-cols-3 lg:col-span-12">
              <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7">
                <p className={LABEL}>Personnel Screening</p>
                <h3 className="mt-3 text-[1.05rem] font-medium text-[#171717]">BS 7858 vetted &amp; SIA licensed</h3>
                <p className="mt-2 text-[0.92rem] leading-[1.64] text-[#525252]">
                  Every officer and handler completes BS 7858 vetting, SIA licence verification and right-to-work checks
                  prior to site deployment.
                </p>
              </div>
              <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7">
                <p className={LABEL}>Legal Compliance</p>
                <h3 className="mt-3 text-[1.05rem] font-medium text-[#171717]">Guard Dogs Act 1975 &amp; BS 8517-1</h3>
                <p className="mt-2 text-[0.92rem] leading-[1.64] text-[#525252]">
                  Working dogs remain under direct handler control at all times, never roam free on site, and clear K9
                  warning signage is posted at entrances.
                </p>
              </div>
              <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className={LABEL}>Data Governance</p>
                  <Image
                    src={accreditations.ico.logo}
                    alt="ICO registered"
                    width={400}
                    height={225}
                    className="h-6 w-auto object-contain opacity-85"
                  />
                </div>
                <h3 className="mt-3 text-[1.05rem] font-medium text-[#171717]">Registered with the ICO</h3>
                <p className="mt-2 text-[0.92rem] leading-[1.64] text-[#525252]">
                  Site logs, visitor sign-in sheets and client records handled strictly under UK GDPR and the Data
                  Protection Act 2018.
                </p>
              </div>
            </div>

            {/* Working Dog Welfare */}
            <div className="grid gap-10 rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 lg:col-span-12 lg:grid-cols-12 lg:items-center lg:p-10">
              <div className="lg:col-span-7">
                <p className={LABEL}>Working Dog Welfare</p>
                <h3 className={cn(SERIF, "mt-3 text-[clamp(1.65rem,1.2rem+1.4vw,2.25rem)] leading-[1.14] text-[#171717]")}>
                  Working dogs, treated as professionals.
                </h3>
                <p className="mt-3 max-w-xl text-[0.96rem] leading-[1.68] text-[#525252]">
                  A well-rested, properly cared-for dog is a reliable working partner. Welfare is built into every
                  rota, vehicle and site handover.
                </p>
                <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-[#E6E4DE] pt-7 sm:grid-cols-2">
                  {welfarePoints.map((w) => (
                    <div key={w.title}>
                      <dt className="text-[0.98rem] font-medium text-[#171717]">{w.title}</dt>
                      <dd className="mt-1.5 text-[0.9rem] leading-[1.62] text-[#525252]">{w.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-5">
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC] lg:aspect-[4/5]">
                    <Image
                      src={photos.kennelsSite.src}
                      alt={photos.kennelsSite.alt}
                      fill
                      sizes="(min-width:1024px) 36vw, 100vw"
                      className="object-cover [filter:saturate(0.86)_contrast(1.03)]"
                      style={{ objectPosition: photos.kennelsSite.focus }}
                    />
                  </div>
                  <figcaption className="mt-2.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#595959]">
                    Purpose-fitted K9 vehicle · Ventilated kennels, water &amp; first aid
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. UK Coverage, Calm Flat Map, Offices & Christmas 2026 Notice ── */}
      <section aria-labelledby="minimal-coverage-title" className="border-y border-[#E6E4DE] bg-[#FFFFFF] py-24 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className={LABEL}>06 · UK Coverage</p>
              <h2
                id="minimal-coverage-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#171717]",
                )}
              >
                Local teams. National reach.
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.68] text-[#525252]">
                Trained officers and NASDU Level 2 dog handlers ready to deploy across England and Scotland — from
                Aberdeen to Bristol and Norwich — coordinated from our three UK offices.
              </p>

              <ul className="mt-9 grid grid-cols-2 gap-x-6 sm:grid-cols-3" aria-label="Coverage areas">
                {coverageAreas.map((area) => {
                  const isActive = activeRegion === area;
                  return (
                    <li key={area}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveRegion(area)}
                        onMouseLeave={() => setActiveRegion(null)}
                        onFocus={() => setActiveRegion(area)}
                        onBlur={() => setActiveRegion(null)}
                        className={cn(
                          "flex w-full items-center gap-2.5 border-b border-[#E6E4DE] py-3 text-left text-[0.92rem] transition-colors",
                          isActive ? "font-medium text-[#171717]" : "text-[#525252] hover:text-[#171717]",
                          FOCUS,
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                            isActive ? "bg-[#171717]" : "bg-[#C7C4BC]",
                          )}
                        />
                        {area}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <ul className="mt-10 grid gap-4 sm:grid-cols-3">
                {offices.map((office) => (
                  <li
                    key={office.city}
                    className="flex flex-col rounded-lg border border-[#E6E4DE] bg-[#FAF9F6] p-5"
                  >
                    <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#171717]">
                      {office.city}
                    </p>
                    <address className="mt-2.5 text-[0.86rem] not-italic leading-relaxed text-[#525252]">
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
                          "mt-auto inline-flex items-center gap-1 pt-4 text-[0.82rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                          FOCUS,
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
              <div className="mx-auto w-full max-w-[440px] rounded-lg border border-[#E6E4DE] bg-[#FAF9F6] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-[#E6E4DE] pb-3">
                  <span className={LABEL}>Operational Footprint</span>
                  <span className="font-mono text-[0.72rem] text-[#171717]">
                    {activeRegion ?? "England & Scotland"}
                  </span>
                </div>
                <div className="mt-5">
                  <CoverageMap active={activeRegion} onHover={setActiveRegion} />
                </div>
                <div className="mt-4 flex items-center justify-center gap-6 border-t border-[#E6E4DE] pt-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#595959]">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#171717]" /> Coverage area
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rotate-45 border border-[#171717]" /> Regional office
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quiet Christmas 2026 shutdown notice strip */}
          {showChristmas && (
            <div className="mt-16 rounded-lg border border-[#E6E4DE] bg-[#F3F1EC] p-7 lg:p-9">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className={LABEL}>{christmas.eyebrow} · Shutdown Cover</p>
                  <h3 className={cn(SERIF, "mt-2.5 text-[1.7rem] leading-tight text-[#171717]")}>
                    {christmas.title}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-[0.95rem] leading-[1.66] text-[#525252]">{christmas.body}</p>
                  <ul className="mt-5 grid gap-3 border-t border-[#E6E4DE] pt-5 sm:grid-cols-3">
                    {christmas.dates.map((d) => (
                      <li key={d.title}>
                        <span className="block text-[0.86rem] font-medium text-[#171717]">{d.title}</span>
                        <span className="mt-0.5 block text-[0.82rem] leading-snug text-[#525252]">{d.body}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
                  <Link
                    href="/get-a-quote/"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#171717] px-6 text-[0.92rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                      FOCUS,
                    )}
                  >
                    Book shutdown dates <Icon name="arrowRight" size={15} />
                  </Link>
                  <Link
                    href="/christmas-security-dog-cover/"
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                      FOCUS,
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

      {/* ── 9. FAQ Hairline Accordion & Single Closing Consultation Band ── */}
      <section aria-labelledby="minimal-faq-title" className="bg-[#FAF9F6] py-24 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className={LABEL}>07 · Questions</p>
              <h2
                id="minimal-faq-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(1.9rem,1.25rem+2vw,2.75rem)] leading-[1.12] text-[#171717]",
                )}
              >
                K9 security, answered.
              </h2>
              <p className="mt-4 text-[0.95rem] leading-[1.68] text-[#525252]">
                Need an immediate answer or short-notice cover? Call our 24/7 UK control room on{" "}
                <a
                  href={contact.phone.href}
                  className={cn(
                    "font-medium tabular text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                    FOCUS,
                  )}
                >
                  {contact.phone.display}
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <MinimalFaq />
            </div>
          </div>

          {/* Single refined closing consultation block */}
          <div className="mt-20 rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 sm:p-12 lg:mt-24 lg:p-14">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className={LABEL}>Free Site Risk Assessment</p>
                <h2
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(1.95rem,1.25rem+2.2vw,3rem)] leading-[1.08] text-balance text-[#171717]",
                  )}
                >
                  Arrange a free site risk assessment
                </h2>
                <p className="mt-4 max-w-xl text-[1.02rem] leading-[1.68] text-[#525252]">
                  Share your site postcode and cover hours — we will inspect the site free of charge and provide a
                  tailored written quote within 48 hours.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/get-a-quote/"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#171717] px-6 text-[0.94rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                      FOCUS,
                    )}
                  >
                    Request a quote <Icon name="arrowRight" size={16} />
                  </Link>
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#D8D5CD] px-5 text-[0.94rem] font-medium tabular text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F3F1EC]",
                      FOCUS,
                    )}
                  >
                    <Icon name="phone" size={15} className="text-[#525252]" />
                    {contact.phone.display}
                  </a>
                </div>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-2 pt-1 text-[0.88rem] text-[#525252] transition-colors hover:text-[#171717]",
                    FOCUS,
                  )}
                >
                  <Icon name="whatsapp" size={16} className="text-[#525252]" />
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
