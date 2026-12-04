"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { useSiteTheme } from "@/components/theme/ThemeProvider";
import { PageHero } from "@/components/sections/PageHero";
import {
  ChristmasBanner,
  CompareTable,
  FaqSection,
  NumberedGrid,
  PricingSection,
  QuoteCta,
  TrustBadges,
  WelfareSection,
  WhenClientsCall,
} from "@/components/sections/shared";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/media/ParallaxImage";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { photos, type PhotoKey } from "@/content/media";
import {
  accreditations,
  christmas,
  company,
  compareRows,
  contact,
  pricing,
  processSteps,
  welfarePoints,
  whatsappLink,
} from "@/content/site";
import { k9Faqs, patrolFaqs, patrolIncluded, patrolWhenClientsCall, type Faq } from "@/content/services";

export type K9GuideSummary = {
  slug: string;
  title: string;
  description: string | null;
  publishedLabel: string;
  readMinutes: number | null;
  category: "Site Security Guides" | "Law and Compliance";
  cover: PhotoKey;
};

type Props = {
  patrolParagraphs: readonly string[];
  guides: readonly K9GuideSummary[];
};

const sitesWeDeploy = [
  "Construction sites",
  "Industrial & logistics yards",
  "Vacant commercial units",
  "Commercial estates",
  "Utility & solar sites",
  "Retail parks & dealerships",
] as const;

const patrolWhere: readonly {
  title: string;
  body: string;
  href?: string;
  link?: string;
}[] = [
  {
    title: "Construction sites",
    body: "Overnight, weekend and holiday-shutdown cover protecting excavators, generators, fuel bowsers, copper cable and site cabins.",
    href: "/construction-site-security/",
    link: "Construction Site Security",
  },
  {
    title: "Industrial and logistics yards",
    body: "Foot patrols across distribution hubs, loading bays, parked HGV trailers, container yards and perimeter fencing.",
    href: "/manned-guarding/",
    link: "Manned Guarding",
  },
  {
    title: "Vacant-property boundaries",
    body: "Visible boundary patrols and logged external inspections around empty warehouses, offices, pubs and redevelopment sites.",
    href: "/vacant-property-security/",
    link: "Vacant Property Security",
  },
  {
    title: "Commercial estates",
    body: "Out-of-hours perimeter, service-yard and car-park patrols across business parks and multi-tenant industrial estates.",
    href: "/commercial-property-security/",
    link: "Commercial Property Security",
  },
  {
    title: "Sites needing out-of-hours cover",
    body: "Dedicated evening, night, weekend and bank-holiday dog units taking over as soon as your staff and contractors lock up.",
  },
  {
    title: "Plant, fuel and cable compounds",
    body: "Targeted protection for high-value storage compounds, laydown areas, drum stores, transformers and temporary works.",
  },
  {
    title: "Utility, solar and infrastructure sites",
    body: "Wide-area perimeter patrols for solar farms, substations, water works, telecoms sites and rural enabling-works boundaries.",
  },
  {
    title: "Retail parks and car dealerships",
    body: "High-visibility night patrols protecting vehicle forecourts, storage compounds, retail units and service yards.",
    href: "/static-site-security/",
    link: "Static Security Guards",
  },
];

const deployedYourWay = [
  {
    title: "Perimeter patrols",
    body: "Trained patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers covering fence lines, gates and access points, with checks recorded for your site and irregular patrol patterns that prevent routines being mapped.",
  },
  {
    title: "Plant, fuel & cable compounds",
    body: "Targeted patrols around excavators, generators, fuel bowsers, copper cable and material bays after contractors leave for the day.",
  },
  {
    title: "Lock-up & gate checks",
    body: "Securing gates and compounds at close of business, checking everyone is off site and handing the site back to your manager at first light.",
  },
  {
    title: "Overnight & weekend cover",
    body: "Dog teams during evenings, nights, weekends and shutdown periods, for short-term or ongoing requirements — keeping your site protected during the hours it is empty and most exposed.",
  },
  {
    title: "Vacant-property protection",
    body: "Patrols around empty buildings and checks for signs of trespass, damage or unauthorised access, helping landlords and managing agents prevent squatters, metal theft and arson while satisfying insurer inspection rules.",
  },
  {
    title: "Support for site guarding",
    body: "K9 patrols alongside your static officers, backed by our 24/7 control room and clear incident handovers, giving gatehouse and lone night officers mobile back-up across the wider boundary.",
  },
] as const;

const whyDogs = [
  {
    title: "Strong visual deterrence",
    body: "A handler and dog on patrol, backed by liveried K9 vehicles and boundary warning signs, tell trespassers immediately that the site is actively protected.",
  },
  {
    title: "Early threat detection",
    body: "Trained dogs pick up scent, sound and movement in dark compounds, unlit fence lines and empty yards long before a foot patrol or fixed camera would spot an intruder, with every alert assessed and reported by the handler.",
  },
  {
    title: "Rapid response",
    body: "Handlers direct their dogs under full control using trained commands and follow your site’s agreed containment, escalation and handover procedures.",
  },
  {
    title: "Large area coverage",
    body: "Ideal for multi-acre construction sites, logistics yards and industrial estates where lone static guards or fixed CCTV leave blind spots.",
  },
  {
    title: "Support for officers",
    body: "Dog teams work alongside gatehouse and static officers at night, providing safe back-up when checking perimeter alarms or remote boundaries.",
  },
] as const;

const worksBest = [
  {
    title: "Construction sites",
    body: "Plant, fuel bowsers, copper cable, generators and material compounds protected overnight, at weekends and through holiday shutdowns.",
  },
  {
    title: "Industrial and logistics facilities",
    body: "Distribution yards, parked trailers, loading bays, fuel depots and perimeter fencing patrolled after hours.",
  },
  {
    title: "Vacant property",
    body: "Visible boundary patrols and logged inspections to prevent squatters, metal theft, vandalism and arson.",
  },
  {
    title: "Infrastructure and utilities",
    body: "Remote substations, solar farms, water works, telecoms compounds and rail-side or enabling-works boundaries.",
  },
  {
    title: "Retail parks and car dealerships",
    body: "High-visibility night patrols protecting vehicle forecourts, storage compounds and service yards.",
  },
] as const;

const patrolOverview = [
  {
    code: "01",
    title: "Visible perimeter deterrence",
    body: "Marked K9 patrol vehicles, Guard Dogs Act warning signage and irregular foot patrols deter opportunist trespass, fuel siphoning and copper theft before a fence is cut.",
  },
  {
    code: "02",
    title: "SIA-licensed, NASDU Level 2 handlers",
    body: "Directly vetted (BS 7858) handlers holding the NASDU Level 2 Award for Security Dog Handlers, working under continuous 24/7 UK control room supervision.",
  },
  {
    code: "03",
    title: "Commercial B2B patrols only",
    body: "General-purpose patrol dogs (BS 8517-1) for construction compounds, logistics yards, industrial estates and vacant properties — from £18.00 per hour, short-term or ongoing.",
  },
] as const;

const allFaqs: readonly Faq[] = [...k9Faqs, ...patrolFaqs];

const k9Crumbs = [
  { name: "Home", path: "/" },
  { name: "K9 Security", path: "/k9-security/" },
];

const k9Whatsapp = whatsappLink(
  "Hello Pristine FM, I would like to enquire about commercial K9 patrol dog cover for my site.",
);

const patrolSpecRows = [
  {
    parameter: "Service scope",
    detail: "Commercial general-purpose patrol dogs only (no domestic protection, search or drug detection dogs).",
    standard: "BS 8517-1 · B2B sites",
  },
  {
    parameter: "Handler qualification",
    detail: "SIA-licensed handlers holding the NASDU Level 2 Award for Security Dog Handlers, BS 7858 vetted.",
    standard: "NASDU C/0921 · BS 7858",
  },
  {
    parameter: "Statutory control",
    detail: "Dogs remain under direct handler control at all times, never roam free, with compliant boundary notices.",
    standard: "Guard Dogs Act 1975",
  },
  {
    parameter: "Fleet & welfare",
    detail: "Purpose-fitted liveried K9 vehicles carrying ventilated kennels, fresh water, rest rotas and first aid.",
    standard: "Documented welfare rota",
  },
  {
    parameter: "Oversight & reporting",
    detail: "Written site assignment instructions, irregular patrol logs and 24/7 UK control room welfare check-ins.",
    standard: "24/7 UK Control Room",
  },
  {
    parameter: "Indicative hourly rate",
    detail: "From £18.00 to £22.40 per dog team, per hour — confirmed in writing within 48 hours of free site visit.",
    standard: "From £18.00 / hr",
  },
] as const;

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic Dark Obsidian & White Daylight
   ────────────────────────────────────────────────────────────────────────── */

function K9Classic({ patrolParagraphs, guides }: Props) {
  return (
    <>
      <PageHero
        title="All K9 Services"
        eyebrow="K9 security · Dog handling"
        intro="Trained patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers, protecting construction, commercial and vacant sites with handler-led patrols and clear reporting."
        image="handlerNight"
        crumbs={[{ name: "K9 Security", path: "/k9-security/" }]}
        chips={[...sitesWeDeploy]}
        chipsHref="#where-we-deploy"
        form
        formService="K9 security"
        showShutdownDates
      />

      <div className="relative z-10 -mt-4 pb-4">
        <div className="wrap">
          <TrustBadges />
        </div>
      </div>

      <ChristmasBanner />

      <Section tone="night" aria-labelledby="k9-services-title">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              id="k9-services-title"
              eyebrow="Commercial K9 patrols"
              title="Patrol. Deter. Respond."
              lede="We specialise in commercial general-purpose patrol dog teams — trained patrol dogs paired with SIA-licensed, NASDU Level 2 handlers, planned around your boundary, access points and hours."
              className="lg:col-span-8"
            />
            <Reveal className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <ButtonLink href="/patrol-dogs/" arrow>
                Explore Patrol Dogs
              </ButtonLink>
              <ButtonLink href="/manchester/" variant="outline" arrow>
                Manchester K9 hub
              </ButtonLink>
            </Reveal>
          </div>
          <Stagger as="ol" className="mt-14 grid gap-5 md:grid-cols-3">
            {patrolOverview.map((item) => (
              <StaggerItem
                as="li"
                key={item.code}
                className="flex flex-col rounded-xl border border-line bg-ink/80 p-7 transition-colors hover:border-line-strong"
              >
                <span className="font-label tabular text-[#a8a8a8]">{item.code}</span>
                <h3 className="mt-5 text-xl font-bold leading-snug text-white">{item.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-[#b8b8b8]">{item.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <PricingSection which="both" title="Patrol dog teams from £18.00 an hour" quoteHref="#quote" />

      <Section tone="night" aria-labelledby="patrol-detail-title">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <ParallaxImage
              photo={photos.dogUnitDusk}
              className="aspect-[4/5] rounded-2xl"
              sizes="(min-width:1024px) 40vw, 100vw"
            />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading id="patrol-detail-title" eyebrow="01 · Dog Security" title="Patrol dogs" />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-[#b8b8b8]">
              <p>
                Trained patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog
                Handlers. Visible protection for your perimeter, compounds and access points across high-risk, open and
                out-of-hours sites.
              </p>
              {patrolParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </Reveal>
            <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/patrol-dogs/" variant="outline" arrow>
                Patrol Dogs page
              </ButtonLink>
              <ButtonLink href="/manchester/" variant="ghost" arrow>
                Greater Manchester K9 cover
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="ink" id="where-we-deploy" aria-labelledby="where-title" className="scroll-mt-20">
        <div className="wrap">
          <SectionHeading id="where-title" eyebrow="Where we deploy · Patrol Dogs" title="Sites & boundaries we patrol" />
          <Stagger as="ol" className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {patrolWhere.map((it, i) => (
              <StaggerItem
                as="li"
                key={it.title}
                className="group flex flex-col rounded-xl border border-line bg-night p-6 transition-colors hover:border-line-strong"
              >
                <span className="font-label tabular text-[#a8a8a8]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-lg font-bold leading-snug text-white">{it.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-[#b8b8b8]">{it.body}</p>
                {it.href && (
                  <Link
                    href={it.href}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#e0e0e0] hover:text-white"
                  >
                    {it.link} <Icon name="arrowRight" size={16} />
                  </Link>
                )}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section tone="bone" aria-labelledby="included-title">
        <div className="wrap">
          <SectionHeading id="included-title" tone="light" eyebrow="Scope of service" title="What’s included" />
          <div className="mt-14">
            <NumberedGrid items={patrolIncluded} tone="light" />
          </div>
        </div>
      </Section>

      <WhenClientsCall
        intro="Site managers, landlords and facilities teams usually bring in a K9 patrol unit when a site is too large, dark or exposed for cameras or lone guards alone."
        items={patrolWhenClientsCall}
        image="handlerNightBond"
      />

      <Section tone="night" grid aria-labelledby="your-way-title">
        <div className="wrap">
          <SectionHeading
            id="your-way-title"
            eyebrow="Flexible deployment"
            title="A dog team, deployed your way"
            lede="Patrols, lock-up checks and guarding support are part of one K9 security service. We agree the right mix after assessing your site, access points and operating hours."
          />
          <div className="mt-14">
            <NumberedGrid items={deployedYourWay} icons={["shield", "crane", "clock", "clock", "building", "users"]} />
          </div>
          <Reveal className="mt-8">
            <p className="max-w-3xl text-[#b8b8b8]">
              Every deployment includes SIA-licensed, BS 7858 vetted handler supervision, Guard Dogs Act 1975
              compliance, purpose-fitted K9 vehicles and a clear patrol and incident-reporting plan backed by our 24/7
              control room.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="ink" aria-labelledby="why-dogs-title">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading id="why-dogs-title" eyebrow="The case for K9" title="Why use security dogs?" />
              <Reveal delay={0.1} className="mt-10 hidden lg:block">
                <ParallaxImage photo={photos.handlerStreet} className="aspect-[4/5] rounded-2xl" sizes="40vw" />
              </Reveal>
            </div>
          </div>
          <Stagger as="ul" className="border-t border-line lg:col-span-7">
            {whyDogs.map((w, i) => (
              <StaggerItem
                as="li"
                key={w.title}
                className="grid gap-3 border-b border-line py-8 md:grid-cols-[60px_1fr]"
              >
                <span className="font-label tabular text-white">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <h3 className="text-2xl font-bold text-white">{w.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#b8b8b8]">{w.body}</p>
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section tone="night" aria-labelledby="best-title">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              id="best-title"
              eyebrow="Best fit"
              title="Where dog teams work best"
              lede="Canine security is most effective on large, isolated, high-risk or out-of-hours sites where physical perimeter cover and rapid detection matter."
              className="lg:col-span-8"
            />
            <Reveal className="lg:col-span-4 lg:text-right">
              <ButtonLink href="/get-a-quote/" arrow>
                Get a quote
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-14">
            <NumberedGrid items={worksBest} columns={3} icons={["crane", "van", "building", "bolt", "shield"]} />
          </div>
        </div>
      </Section>

      <WelfareSection />
      <CompareTable />
      <FaqSection faqs={allFaqs} title="K9 security FAQs" />

      {/* Related Guides rendered cleanly from stripped server summaries */}
      <Section tone="ink" aria-labelledby="guides-title" className="!py-20 md:!py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="guides-title" eyebrow="Practical buyer guides" title="Related security guides" size="md" />
            <ButtonLink href="/blogs/" variant="outline" size="sm" arrow>
              All Blog &amp; News
            </ButtonLink>
          </div>
          <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {guides.map((guide) => {
              const ph = photos[guide.cover];
              return (
                <StaggerItem key={guide.slug}>
                  <Link
                    href={`/${guide.slug}/`}
                    className="group flex h-full flex-col border border-line bg-night-2 transition-colors hover:border-line-strong"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={ph.src}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                        className="photo-grade photo-grade-hover object-cover group-hover:scale-105"
                        style={{ objectPosition: ph.focus }}
                      />
                      <span className="absolute left-4 top-4 bg-ink/90 px-2.5 py-1 font-label text-[0.62rem] text-white">
                        {guide.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-label text-[#a8a8a8]">
                        {guide.publishedLabel}
                        {guide.readMinutes ? ` · ${guide.readMinutes} min read` : ""}
                      </p>
                      <h3 className="mt-3 text-lg font-bold leading-snug text-white transition-colors group-hover:text-steel-light">
                        {guide.title}
                      </h3>
                      {guide.description && (
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#b8b8b8]">{guide.description}</p>
                      )}
                      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-white">
                        Read guide <Icon name="arrowRight" size={16} className="text-signal transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Section>

      <QuoteCta title="Put a dog team on your site" service="K9 security" showShutdownDates image="handlerStreet" />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 2: Minimal — Warm Alabaster Literary Editorial
   ────────────────────────────────────────────────────────────────────────── */

function MinimalK9Faq({ faqs }: { faqs: readonly Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="border-t border-[#E6E4DE]">
      {faqs.map((faq, i) => {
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
                className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-150 hover:text-[#000000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.04rem] font-medium leading-snug text-[#171717] sm:text-[1.1rem]">
                    {faq.q}
                  </span>
                </span>
                <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[#171717]">
                  <Icon name={isOpen ? "minus" : "plus"} size={16} strokeWidth={1.6} />
                </span>
              </button>
            </h3>
            {isOpen && (
              <div id={panelId} role="region" aria-labelledby={btnId} className="pb-7 pl-9 pr-6 sm:pl-11">
                <p className="max-w-2xl text-[0.98rem] leading-[1.74] text-[#4A4A4A]">{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function K9Minimal({ patrolParagraphs, guides }: Props) {
  const showChristmas = new Date() <= new Date(christmas.showUntil);
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
  const LABEL = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#5C5C5C]";
  const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]";

  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
      <JsonLd data={[faqJsonLd(allFaqs), breadcrumbJsonLd(k9Crumbs)]} />

      {/* 1. Calm Alabaster Serif Masthead + Crisp White Quick-Quote Sheet */}
      <section aria-labelledby="k9-min-hero-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-12 lg:py-20">
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#5C5C5C]">
              <li>
                <Link href="/" className={cn("transition-colors hover:text-[#171717]", FOCUS)}>
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#171717]">
                K9 Security
              </li>
            </ol>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className={LABEL}>K9 Security · Commercial Patrol Dogs Only</p>
              <h1
                id="k9-min-hero-title"
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.6rem,1.45rem+3.4vw,4.35rem)] leading-[1.06] text-balance text-[#171717]",
                )}
              >
                All K9 Services — commercial patrol dogs, handled properly.
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-[1.06rem] leading-[1.72] text-[#4A4A4A]">
                Trained general-purpose patrol dogs worked by SIA-licensed handlers holding the{" "}
                {accreditations.nasdu.handlerAward}. Protecting construction compounds, logistics yards, commercial
                estates and vacant properties from £18.00 per hour, with written assignment instructions and 24/7 UK
                control room oversight.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#quote"
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#171717] px-6 text-[0.94rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                    FOCUS,
                  )}
                >
                  Request a site quote <Icon name="arrowRight" size={16} />
                </a>
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-[#D8D5CD] bg-[#FFFFFF] px-5 text-[0.94rem] font-medium tabular text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F3F1EC]",
                    FOCUS,
                  )}
                >
                  <Icon name="phone" size={15} className="text-[#4A4A4A]" />
                  {contact.phone.display}
                </a>
              </div>

              <div className="mt-10 border-t border-[#E6E4DE] pt-6">
                <p className={LABEL}>Sites we deploy to</p>
                <ul className="mt-3.5 flex flex-wrap gap-2">
                  {sitesWeDeploy.map((site) => (
                    <li key={site}>
                      <a
                        href="#where-we-deploy"
                        className={cn(
                          "inline-flex rounded-md border border-[#E6E4DE] bg-[#FFFFFF] px-3 py-1.5 text-[0.86rem] text-[#4A4A4A] transition-colors hover:border-[#171717] hover:text-[#171717]",
                          FOCUS,
                        )}
                      >
                        {site}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E6E4DE] pb-5">
                  <div>
                    <h2 className={cn(SERIF, "text-[1.75rem] leading-tight text-[#171717]")}>Get a free K9 quote</h2>
                    <p className="mt-1.5 text-[0.9rem] text-[#4A4A4A]">
                      Name, number and site postcode. Tailored written quote within 48 hours.
                    </p>
                  </div>
                  <span className="rounded border border-[#E6E4DE] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                    24/7 Control Room
                  </span>
                </div>
                <EnquiryForm
                  variant="quick"
                  service="K9 security"
                  showShutdownDates
                  className="mt-6"
                  id="k9-min-hero-form"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Hairline Accreditation & Proof Strip */}
      <section aria-label="Verified accreditations" className="border-b border-[#E6E4DE] bg-[#FFFFFF]">
        <div className={cn(WRAP, "grid sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#E6E4DE]")}>
          <a
            href={accreditations.sia.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("flex items-center gap-4 border-b border-[#E6E4DE] py-6 lg:border-b-0 lg:pr-6", FOCUS)}
          >
            <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-10 w-auto shrink-0" />
            <span>
              <span className="block text-[0.92rem] font-medium text-[#171717]">SIA Approved Contractor</span>
              <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                Ref BOSESESC02 ↗
              </span>
            </span>
          </a>
          <a
            href={accreditations.nasdu.certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("flex items-center gap-4 border-b border-[#E6E4DE] py-6 sm:pl-6 lg:border-b-0 lg:px-6", FOCUS)}
          >
            <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-7 w-auto shrink-0" />
            <span>
              <span className="block text-[0.92rem] font-medium text-[#171717]">
                NASDU Member {accreditations.nasdu.membership}
              </span>
              <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                Valid to {accreditations.nasdu.validUntil} ↗
              </span>
            </span>
          </a>
          <div className="flex items-center gap-4 border-b border-[#E6E4DE] py-6 sm:border-b-0 lg:px-6">
            <Icon name="doc" size={20} className="shrink-0 text-[#171717]" />
            <span>
              <span className="block text-[0.92rem] font-medium text-[#171717]">Free site risk assessment</span>
              <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                Written quote within 48 hours
              </span>
            </span>
          </div>
          <div className="flex items-center gap-4 py-6 sm:pl-6 lg:pl-6">
            <Icon name="shield" size={20} className="shrink-0 text-[#171717]" />
            <span>
              <span className="block text-[0.92rem] font-medium text-[#171717]">BS 7858 &amp; BS 8517-1</span>
              <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                Guard Dogs Act 1975 compliant
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* 3. Editorial Monograph: Patrol. Deter. Respond. + Numbered Hairline Ledger */}
      <section aria-labelledby="k9-min-patrol-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className={LABEL}>01 · Commercial Patrol Dogs</p>
                <h2
                  id="k9-min-patrol-title"
                  className={cn(SERIF, "mt-4 text-[clamp(2.1rem,1.3rem+2.3vw,3.15rem)] leading-[1.08] text-[#171717]")}
                >
                  Patrol. Deter. Respond.
                </h2>
                <p className="mt-5 text-[1rem] leading-[1.72] text-[#4A4A4A]">
                  We supply commercial general-purpose patrol dog teams only — trained patrol dogs paired with
                  SIA-licensed, NASDU Level 2 handlers. We do not supply domestic protection dogs, search dogs or drug
                  detection dogs.
                </p>

                <figure className="mt-8">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC]">
                    <Image
                      src={photos.dogUnitDusk.src}
                      alt={photos.dogUnitDusk.alt}
                      fill
                      preload
                      sizes="(min-width:1024px) 38vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: photos.dogUnitDusk.focus }}
                    />
                  </div>
                  <figcaption className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                    Marked K9 patrol unit · Out-of-hours commercial site protection
                  </figcaption>
                </figure>

                <div className="mt-7 flex flex-wrap gap-5 text-[0.92rem]">
                  <Link
                    href="/patrol-dogs/"
                    className={cn(
                      "inline-flex items-center gap-2 font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                      FOCUS,
                    )}
                  >
                    Patrol Dogs page <Icon name="arrowRight" size={15} />
                  </Link>
                  <Link
                    href="/manchester/"
                    className={cn(
                      "inline-flex items-center gap-2 font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                      FOCUS,
                    )}
                  >
                    Manchester K9 hub <Icon name="arrowRight" size={15} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {/* Patrol Overview Horizontal-Rule Ledger */}
              <ol className="border-t border-[#E6E4DE]">
                {patrolOverview.map((item) => (
                  <li key={item.code} className="grid gap-3 border-b border-[#E6E4DE] py-7 sm:grid-cols-[56px_1fr]">
                    <span className="font-mono text-[0.74rem] tabular text-[#5C5C5C]">{item.code}</span>
                    <div>
                      <h3 className={cn(SERIF, "text-[1.55rem] leading-snug text-[#171717]")}>{item.title}</h3>
                      <p className="mt-2.5 text-[0.97rem] leading-[1.7] text-[#4A4A4A]">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Editorial Monograph Copy */}
              <div className="mt-12 space-y-5 border-l-2 border-[#E6E4DE] pl-6 text-[1.02rem] leading-[1.76] text-[#4A4A4A]">
                {patrolParagraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>

              {/* Why Security Dogs Editorial Ledger */}
              <div className="mt-14">
                <p className={LABEL}>The case for K9</p>
                <h3 className={cn(SERIF, "mt-3 text-[1.95rem] leading-tight text-[#171717]")}>
                  Why commercial sites choose patrol dogs.
                </h3>
                <ol className="mt-6 border-t border-[#E6E4DE]">
                  {whyDogs.map((item, idx) => (
                    <li
                      key={item.title}
                      className="grid gap-2 border-b border-[#E6E4DE] py-5 sm:grid-cols-[48px_200px_1fr] sm:gap-5"
                    >
                      <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.98rem] font-medium text-[#171717]">{item.title}</span>
                      <span className="text-[0.94rem] leading-[1.66] text-[#4A4A4A]">{item.body}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Flat White Side-by-Side Pricing Sheets on Warm Stone */}
      <section aria-labelledby="k9-min-rates-title" className="border-b border-[#E6E4DE] bg-[#F3F1EC] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={LABEL}>02 · Transparent Hourly Rates</p>
              <h2
                id="k9-min-rates-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-[#171717]")}
              >
                Patrol dog teams from £18.00 an hour.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.97rem] leading-[1.7] text-[#4A4A4A]">{pricing.note}</p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {(["dog", "guard"] as const).map((key) => {
              const tier = pricing[key];
              return (
                <div
                  key={key}
                  className="flex flex-col rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 lg:p-10"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={LABEL}>{tier.subtitle}</p>
                      <h3 className={cn(SERIF, "mt-2 text-[1.75rem] leading-tight text-[#171717]")}>{tier.title}</h3>
                    </div>
                    <span className="rounded bg-[#F3F1EC] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#171717]">
                      {key === "dog" ? "NASDU L2 K9" : "SIA Licensed"}
                    </span>
                  </div>
                  <div className="mt-8 flex items-baseline gap-2">
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#5C5C5C]">From</span>
                    <span className={cn(SERIF, "tabular text-[2.95rem] leading-none text-[#171717]")}>{tier.from}</span>
                    <span className="font-mono text-[0.78rem] text-[#5C5C5C]">/ hr</span>
                  </div>
                  <p className="mt-2 text-[0.9rem] text-[#4A4A4A]">{tier.range}</p>
                  <ul className="mt-7 space-y-3 border-t border-[#E6E4DE] pt-6 text-[0.95rem] text-[#4A4A4A]">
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
                        "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                        FOCUS,
                      )}
                    >
                      {tier.linkLabel} details <Icon name="arrowRight" size={15} />
                    </Link>
                    <a
                      href="#quote"
                      className={cn(
                        "inline-flex h-10 items-center justify-center rounded-md border border-[#D8D5CD] px-4 text-[0.86rem] font-medium text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#FAF9F6]",
                        FOCUS,
                      )}
                    >
                      Request quote
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Sites & Boundaries We Patrol — Editorial Horizontal-Rule Index */}
      <section
        id="where-we-deploy"
        aria-labelledby="k9-min-where-title"
        className="scroll-mt-20 border-b border-[#E6E4DE] bg-[#FFFFFF] py-20 lg:py-28"
      >
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={LABEL}>03 · Sites &amp; Boundaries</p>
              <h2
                id="k9-min-where-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-[#171717]")}
              >
                Where our patrol dog teams deploy.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.97rem] leading-[1.7] text-[#4A4A4A]">
                Canine patrols excel on large, poorly lit, high-value or empty commercial sites where physical
                deterrence and early detection close the gaps cameras leave behind.
              </p>
            </div>
          </div>

          <ol className="mt-12 grid gap-x-12 border-t border-[#E6E4DE] md:grid-cols-2">
            {patrolWhere.map((site, i) => (
              <li key={site.title} className="flex flex-col border-b border-[#E6E4DE] py-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className={cn(SERIF, "text-[1.48rem] leading-snug text-[#171717]")}>{site.title}</h3>
                  <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-2.5 text-[0.95rem] leading-[1.68] text-[#4A4A4A]">{site.body}</p>
                {site.href && (
                  <Link
                    href={site.href}
                    className={cn(
                      "mt-4 inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                      FOCUS,
                    )}
                  >
                    {site.link} <Icon name="arrowRight" size={14} />
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. What's Included, When Clients Call & Flexible Deployment Ledgers */}
      <section aria-labelledby="k9-min-scope-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className={LABEL}>04 · Scope &amp; Deployment</p>
              <h2
                id="k9-min-scope-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.05rem)] leading-[1.1] text-[#171717]")}
              >
                What’s included in every K9 deployment.
              </h2>
              <p className="mt-4 text-[0.97rem] leading-[1.7] text-[#4A4A4A]">
                Patrols, lock-up checks and guarding back-up are agreed after walking your boundary and set down in
                written site assignment instructions.
              </p>
              <figure className="mt-8">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC]">
                  <Image
                    src={photos.handlerNightBond.src}
                    alt={photos.handlerNightBond.alt}
                    fill
                    sizes="(min-width:1024px) 38vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.handlerNightBond.focus }}
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                  Handler &amp; German Shepherd · Purpose-fitted K9 vehicle
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7">
              <p className={LABEL}>Included on every shift</p>
              <ol className="mt-4 border-t border-[#E6E4DE]">
                {patrolIncluded.map((item, i) => (
                  <li key={item.title} className="grid gap-2 border-b border-[#E6E4DE] py-5 sm:grid-cols-[44px_1fr]">
                    <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[1.04rem] font-medium text-[#171717]">{item.title}</h3>
                      <p className="mt-1.5 text-[0.94rem] leading-[1.66] text-[#4A4A4A]">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className={cn(LABEL, "mt-12")}>When clients bring in a K9 unit</p>
              <ul className="mt-4 border-t border-[#E6E4DE]">
                {patrolWhenClientsCall.map((item) => (
                  <li
                    key={item.title}
                    className="grid gap-2 border-b border-[#E6E4DE] py-5 sm:grid-cols-[1fr_1.15fr] sm:gap-6"
                  >
                    <span className="text-[0.98rem] font-medium text-[#171717]">{item.title}</span>
                    <span className="text-[0.93rem] leading-[1.65] text-[#4A4A4A]">{item.body}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Flexible deployment modes hairline grid */}
          <div className="mt-16 border-t border-[#E6E4DE] pt-14">
            <div className="max-w-2xl">
              <p className={LABEL}>Flexible deployment</p>
              <h3 className={cn(SERIF, "mt-3 text-[clamp(1.75rem,1.25rem+1.6vw,2.5rem)] leading-[1.12] text-[#171717]")}>
                A dog team, deployed your way.
              </h3>
            </div>
            <div className="mt-8 grid gap-x-10 border-t border-[#E6E4DE] md:grid-cols-2 lg:grid-cols-3">
              {deployedYourWay.map((mode, idx) => (
                <div key={mode.title} className="border-b border-[#E6E4DE] py-6">
                  <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h4 className="mt-2.5 text-[1.04rem] font-medium text-[#171717]">{mode.title}</h4>
                  <p className="mt-2 text-[0.93rem] leading-[1.65] text-[#4A4A4A]">{mode.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Clean Hairline Welfare, Standards & Procurement Comparison */}
      <section aria-labelledby="k9-min-welfare-title" className="border-b border-[#E6E4DE] bg-[#F3F1EC] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 lg:grid-cols-12 lg:items-center lg:p-12">
            <div className="lg:col-span-7">
              <p className={LABEL}>05 · Responsible K9 Standards &amp; Welfare</p>
              <h2
                id="k9-min-welfare-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(1.9rem,1.25rem+2vw,2.85rem)] leading-[1.1] text-[#171717]")}
              >
                Working dogs, treated as professionals.
              </h2>
              <p className="mt-4 max-w-xl text-[0.97rem] leading-[1.7] text-[#4A4A4A]">
                Every deployment complies with the Guard Dogs Act 1975 and BS 8517-1. Dogs work under direct handler
                control at all times, never roam free on site, and operate from ventilated, purpose-fitted K9 vehicles.
              </p>
              <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-[#E6E4DE] pt-7 sm:grid-cols-2">
                {welfarePoints.map((w) => (
                  <div key={w.title}>
                    <dt className="text-[0.98rem] font-medium text-[#171717]">{w.title}</dt>
                    <dd className="mt-1.5 text-[0.91rem] leading-[1.64] text-[#4A4A4A]">{w.body}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E6E4DE] pt-6 text-[0.86rem]">
                <a
                  href={accreditations.sia.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1.5 font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                    FOCUS,
                  )}
                >
                  SIA register (BOSESESC02) <Icon name="arrowUpRight" size={14} />
                </a>
                <a
                  href={accreditations.nasdu.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1.5 font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                    FOCUS,
                  )}
                >
                  NASDU certificate ({accreditations.nasdu.membership}) <Icon name="arrowUpRight" size={14} />
                </a>
                <span className="inline-flex items-center gap-2 text-[#5C5C5C]">
                  <Image src={accreditations.ico.logo} alt="ICO registered" width={400} height={225} className="h-5 w-auto" />
                  ICO Registered
                </span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#FAF9F6]">
                  <Image
                    src={photos.kennelsSite.src}
                    alt={photos.kennelsSite.alt}
                    fill
                    sizes="(min-width:1024px) 36vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.kennelsSite.focus }}
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                  Purpose-fitted K9 vehicle · Ventilated kennels, fresh water &amp; first aid
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Compare Before You Procure — Clean Editorial Hairline Ledger */}
          <div className="mt-14">
            <p className={LABEL}>Procurement due diligence</p>
            <h3 className={cn(SERIF, "mt-3 text-[clamp(1.75rem,1.25rem+1.6vw,2.45rem)] leading-[1.12] text-[#171717]")}>
              Compare before you procure.
            </h3>
            <div className="mt-8 overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#FFFFFF]">
              <div className="hidden grid-cols-[1fr_1.4fr_1.4fr] border-b border-[#E6E4DE] bg-[#FAF9F6] px-6 py-4 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#5C5C5C] md:grid">
                <div>Criteria</div>
                <div className="pl-6 text-[#171717]">Pristine FM standard</div>
                <div className="pl-6">Low-cost agency or broker</div>
              </div>
              {compareRows.map((row) => (
                <div
                  key={row.criterion}
                  className="grid border-b border-[#E6E4DE] px-6 py-6 last:border-b-0 md:grid-cols-[1fr_1.4fr_1.4fr]"
                >
                  <div className={cn(SERIF, "text-[1.22rem] text-[#171717] md:pr-6")}>{row.criterion}</div>
                  <div className="mt-3 flex gap-3 md:mt-0 md:pl-6">
                    <Icon name="check" size={16} className="mt-1 shrink-0 text-[#171717]" />
                    <div>
                      <p className="text-[0.95rem] font-medium text-[#171717]">{row.ours.title}</p>
                      <p className="mt-1 text-[0.9rem] leading-[1.6] text-[#4A4A4A]">{row.ours.body}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-3 md:mt-0 md:pl-6">
                    <Icon name="close" size={14} className="mt-1.5 shrink-0 text-[#5C5C5C]" />
                    <div>
                      <p className="text-[0.95rem] font-medium text-[#4A4A4A]">{row.theirs.title}</p>
                      <p className="mt-1 text-[0.9rem] leading-[1.6] text-[#5C5C5C]">{row.theirs.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {showChristmas && (
            <div className="mt-12 rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7 lg:p-9">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className={LABEL}>{christmas.eyebrow} · Shutdown Cover</p>
                  <h3 className={cn(SERIF, "mt-2 text-[1.65rem] text-[#171717]")}>{christmas.title}</h3>
                  <p className="mt-2 text-[0.94rem] leading-[1.68] text-[#4A4A4A]">{christmas.body}</p>
                </div>
                <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                  <a
                    href="#quote"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md bg-[#171717] px-5 text-[0.9rem] font-medium text-[#FFFFFF] hover:bg-[#2E2E2E]",
                      FOCUS,
                    )}
                  >
                    Book shutdown dates <Icon name="arrowRight" size={15} />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. Pure Boxless + / - FAQ Accordion */}
      <section aria-labelledby="k9-min-faq-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className={LABEL}>06 · Questions</p>
                <h2
                  id="k9-min-faq-title"
                  className={cn(SERIF, "mt-4 text-[clamp(1.9rem,1.25rem+2vw,2.75rem)] leading-[1.12] text-[#171717]")}
                >
                  K9 security, answered.
                </h2>
                <p className="mt-4 text-[0.95rem] leading-[1.68] text-[#4A4A4A]">
                  Need immediate guidance or urgent cover tonight? Call our 24/7 UK control room on{" "}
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
            </div>
            <div className="lg:col-span-8">
              <MinimalK9Faq faqs={allFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Related Security Guides Editorial Shelf */}
      <section aria-labelledby="k9-min-guides-title" className="border-b border-[#E6E4DE] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={LABEL}>07 · Buyer Guides</p>
              <h2
                id="k9-min-guides-title"
                className={cn(SERIF, "mt-3 text-[clamp(1.8rem,1.25rem+1.8vw,2.6rem)] leading-[1.1] text-[#171717]")}
              >
                Related security guides.
              </h2>
            </div>
            <Link
              href="/blogs/"
              className={cn(
                "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                FOCUS,
              )}
            >
              All Blog &amp; News <Icon name="arrowRight" size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {guides.map((guide) => {
              const ph = photos[guide.cover];
              return (
                <Link key={guide.slug} href={`/${guide.slug}/`} className={cn("group flex flex-col", FOCUS)}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC]">
                    <Image
                      src={ph.src}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 30vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      style={{ objectPosition: ph.focus }}
                    />
                  </div>
                  <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                    {guide.category} · {guide.publishedLabel}
                    {guide.readMinutes ? ` · ${guide.readMinutes} min` : ""}
                  </p>
                  <h3 className={cn(SERIF, "mt-2 text-[1.35rem] leading-snug text-[#171717] group-hover:underline")}>
                    {guide.title}
                  </h3>
                  {guide.description && (
                    <p className="mt-2 line-clamp-3 text-[0.92rem] leading-[1.64] text-[#4A4A4A]">{guide.description}</p>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Quiet White Closing Consultation Block */}
      <section id="quote" aria-labelledby="k9-min-quote-title" className="scroll-mt-24 bg-[#FAF9F6] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 sm:p-10 lg:grid-cols-12 lg:items-start lg:p-14">
            <div className="lg:col-span-6">
              <p className={LABEL}>Free Site Risk Assessment Check</p>
              <h2
                id="k9-min-quote-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3rem)] leading-[1.08] text-[#171717]")}
              >
                Put a patrol dog team on your site.
              </h2>
              <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#4A4A4A]">
                Leave your name, number and site postcode. We arrange a free site risk assessment visit and send a
                tailored written quote within 48 hours.
              </p>

              <ol className="mt-8 border-t border-[#E6E4DE]">
                {processSteps.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[36px_1fr] gap-3 border-b border-[#E6E4DE] py-4">
                    <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[0.95rem] font-medium text-[#171717]">{step.title}</p>
                      <p className="mt-0.5 text-[0.88rem] leading-[1.6] text-[#4A4A4A]">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <a href={contact.phone.href} className={cn("group", FOCUS)}>
                  <span className="block font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                    24/7 UK Control Room
                  </span>
                  <span className={cn(SERIF, "mt-1 block text-[2rem] leading-none tabular text-[#171717]")}>
                    {contact.phone.display}
                  </span>
                </a>
                <a
                  href={k9Whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-2 text-[0.9rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                    FOCUS,
                  )}
                >
                  <Icon name="whatsapp" size={16} className="text-[#15803d]" />
                  WhatsApp control room
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-lg border border-[#E6E4DE] bg-[#FAF9F6] p-6 sm:p-8">
                <h3 className={cn(SERIF, "text-[1.6rem] leading-tight text-[#171717]")}>Request your written quote</h3>
                <p className="mt-1.5 text-[0.9rem] text-[#4A4A4A]">
                  No obligation. Commercial B2B patrol dogs &amp; SIA guarding.
                </p>
                <EnquiryForm
                  variant="quick"
                  service="K9 security"
                  showShutdownDates
                  className="mt-6"
                  id="k9-min-closing-form"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 3: Corporate — British Institutional Navy B2B Dossier
   ────────────────────────────────────────────────────────────────────────── */

function CorporateK9Faq({ faqs }: { faqs: readonly Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-[#DCE3EC] overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF]">
      {faqs.map((faq, i) => {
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
                className="flex w-full items-start justify-between gap-5 px-6 py-5 text-left transition-colors duration-150 hover:bg-[#F4F6F9]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1F36] sm:px-7"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[0.74rem] font-semibold tabular text-[#4B5B70]">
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
                className="border-t border-[#DCE3EC]/80 bg-[#FFFFFF] px-6 pb-6 pt-4 sm:pl-[4.25rem] sm:pr-8"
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

function K9Corporate({ patrolParagraphs, guides }: Props) {
  const showChristmas = new Date() <= new Date(christmas.showUntil);
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const HEADING =
    "font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] font-bold tracking-[-0.025em]";
  const EYEBROW_LIGHT = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#4B5B70]";
  const EYEBROW_DARK = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#B8C7D9]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1F36]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";

  return (
    <div className="bg-[#FFFFFF] text-[16px] leading-[1.65] text-[#3D4C61] antialiased selection:bg-[#0F1F36] selection:text-[#FFFFFF]">
      <JsonLd data={[faqJsonLd(allFaqs), breadcrumbJsonLd(k9Crumbs)]} />

      {/* 1. Full-Width Deep British Navy #0F1F36 Hero Banner + Crisp White B2B Quote Card */}
      <section
        data-surface="dark"
        aria-labelledby="k9-corp-hero-title"
        className="bg-[#0F1F36] py-12 text-[#FFFFFF] lg:py-18"
      >
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#CBD5E1]">
              <li>
                <Link href="/" className={cn("transition-colors hover:text-[#FFFFFF]", FOCUS_DARK)}>
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#FFFFFF]">
                K9 Security
              </li>
            </ol>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_DARK}>
                  SIA Approved Contractor · NASDU Member {accreditations.nasdu.membership}
                </p>
              </div>

              <h1
                id="k9-corp-hero-title"
                className={cn(
                  HEADING,
                  "mt-5 text-[clamp(2.25rem,1.4rem+2.8vw,3.6rem)] leading-[1.08] text-balance text-[#FFFFFF]",
                )}
              >
                Commercial K9 Security &amp; Patrol Dog Handlers.
              </h1>

              <p className="mt-5 max-w-xl text-pretty text-[1.03rem] leading-[1.68] text-[#CBD5E1]">
                General-purpose commercial patrol dogs worked by SIA-licensed, BS 7858 vetted handlers holding the{" "}
                {accreditations.nasdu.handlerAward}. Built for construction compounds, industrial yards, vacant
                properties and commercial estates under 24/7 UK control room oversight.
              </p>

              <ul className="mt-7 grid gap-2.5 text-[0.9rem] font-medium text-[#FFFFFF] sm:grid-cols-2">
                <li className="flex items-center gap-2.5">
                  <Icon name="check" size={16} strokeWidth={2.2} className="shrink-0 text-[#CBD5E1]" />
                  Patrol dog teams from {pricing.dog.from}/hr
                </li>
                <li className="flex items-center gap-2.5">
                  <Icon name="check" size={16} strokeWidth={2.2} className="shrink-0 text-[#CBD5E1]" />
                  BS 8517-1 &amp; Guard Dogs Act 1975
                </li>
                <li className="flex items-center gap-2.5">
                  <Icon name="check" size={16} strokeWidth={2.2} className="shrink-0 text-[#CBD5E1]" />
                  Free site risk assessment check
                </li>
                <li className="flex items-center gap-2.5">
                  <Icon name="check" size={16} strokeWidth={2.2} className="shrink-0 text-[#CBD5E1]" />
                  Written quote within 48 hours
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#FFFFFF] px-6 text-[0.94rem] font-semibold text-[#0F1F36] transition-colors hover:bg-[#F4F6F9]",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="phone" size={16} className="text-[#0F1F36]" />
                  <span className="font-mono tabular">{contact.phone.display}</span>
                </a>
                <Link
                  href="/patrol-dogs/"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/30 bg-[#162944] px-5 text-[0.92rem] font-semibold text-[#FFFFFF] transition-colors hover:border-white/60 hover:bg-[#1B3254]",
                    FOCUS_DARK,
                  )}
                >
                  Patrol Dogs specification <Icon name="arrowRight" size={15} />
                </Link>
              </div>

              <div className="mt-9 border-t border-white/15 pt-5">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#B8C7D9]">
                  Commercial sectors covered
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {sitesWeDeploy.map((s) => (
                    <li key={s}>
                      <a
                        href="#where-we-deploy"
                        className={cn(
                          "inline-flex rounded border border-white/20 bg-[#162944] px-3 py-1 text-[0.82rem] font-medium text-[#FFFFFF] transition-colors hover:border-white/50",
                          FOCUS_DARK,
                        )}
                      >
                        {s}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Crisp White B2B Quick-Quote Card */}
            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-6 text-[#0F1F36] shadow-xl sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DCE3EC] pb-4">
                  <div>
                    <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#B91C1C]">
                      Commercial Enquiry
                    </p>
                    <h2 className={cn(HEADING, "mt-1 text-[1.45rem] leading-tight text-[#0F1F36]")}>
                      Request a K9 site quote
                    </h2>
                    <p className="mt-1 text-[0.88rem] text-[#3D4C61]">
                      Free site risk assessment &amp; written quote within 48 hours.
                    </p>
                  </div>
                </div>
                <EnquiryForm
                  variant="quick"
                  service="K9 security"
                  showShutdownDates
                  className="mt-5"
                  id="k9-corp-hero-form"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Institutional Specification Strip */}
      <section aria-label="Commercial K9 summary" className="border-b border-[#DCE3EC] bg-[#FFFFFF]">
        <div className={cn(WRAP, "grid grid-cols-2 divide-y divide-[#DCE3EC] lg:grid-cols-4 lg:divide-x lg:divide-y-0")}>
          <div className="py-6 pr-4 lg:pr-6">
            <p className={EYEBROW_LIGHT}>Patrol Dog Team</p>
            <p className={cn(HEADING, "mt-1.5 font-mono text-[1.35rem] tabular text-[#0F1F36]")}>£18.00 – £22.40/hr</p>
            <p className="mt-1 text-[0.84rem] text-[#3D4C61]">SIA &amp; NASDU Level 2 handler + dog</p>
          </div>
          <div className="border-l border-[#DCE3EC] py-6 pl-4 lg:border-l-0 lg:px-6">
            <p className={EYEBROW_LIGHT}>Static Security Officer</p>
            <p className={cn(HEADING, "mt-1.5 font-mono text-[1.35rem] tabular text-[#0F1F36]")}>£17.90 – £22.30/hr</p>
            <p className="mt-1 text-[0.84rem] text-[#3D4C61]">BS 7858 vetted gatehouse &amp; static</p>
          </div>
          <div className="py-6 pr-4 lg:px-6">
            <p className={EYEBROW_LIGHT}>Accredited Status</p>
            <p className={cn(HEADING, "mt-1.5 text-[1.22rem] text-[#0F1F36]")}>SIA ACS · NASDU C/0921</p>
            <p className="mt-1 text-[0.84rem] text-[#3D4C61]">Ref BOSESESC02 · Valid to 31 May 2027</p>
          </div>
          <div className="border-l border-[#DCE3EC] py-6 pl-4 lg:border-l-0 lg:pl-6">
            <p className={EYEBROW_LIGHT}>Service Scope</p>
            <p className={cn(HEADING, "mt-1.5 text-[1.22rem] text-[#0F1F36]")}>Patrol Dogs Only</p>
            <p className="mt-1 text-[0.84rem] text-[#3D4C61]">Commercial B2B sites across the UK</p>
          </div>
        </div>
      </section>

      {/* 3. Commercial K9 Capability Dossier & Patrol Briefing */}
      <section aria-labelledby="k9-corp-dossier-title" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_LIGHT}>01 · Operational Briefing</p>
              </div>
              <h2
                id="k9-corp-dossier-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.8rem,1.25rem+1.8vw,2.65rem)] leading-[1.12] text-[#0F1F36]",
                )}
              >
                Patrol. Deter. Respond.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.95rem] leading-[1.66] text-[#3D4C61]">
                Commercial general-purpose patrol dog teams engineered for exposed boundaries, high-value compounds and
                out-of-hours cover. We do not offer domestic protection, search or drug detection dogs.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {patrolOverview.map((pillar) => (
              <div
                key={pillar.code}
                className="flex flex-col rounded-lg border border-[#DCE3EC] border-t-2 border-t-[#0F1F36] bg-[#FFFFFF] p-7"
              >
                <span className="font-mono text-[0.72rem] font-semibold tabular text-[#4B5B70]">{pillar.code}</span>
                <h3 className={cn(HEADING, "mt-3 text-[1.18rem] text-[#0F1F36]")}>{pillar.title}</h3>
                <p className="mt-2.5 text-[0.93rem] leading-[1.64] text-[#3D4C61]">{pillar.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-8 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4] overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#F4F6F9]">
                <Image
                  src={photos.dogUnitDusk.src}
                  alt={photos.dogUnitDusk.alt}
                  fill
                  preload
                  sizes="(min-width:1024px) 38vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: photos.dogUnitDusk.focus }}
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className={EYEBROW_LIGHT}>BS 8517-1 · Guard Dogs Act 1975</p>
              <h3 className={cn(HEADING, "mt-2 text-[1.65rem] leading-tight text-[#0F1F36]")}>
                How our patrol dog deployments operate on site
              </h3>
              <div className="mt-4 space-y-4 text-[0.96rem] leading-[1.68] text-[#3D4C61]">
                {patrolParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/patrol-dogs/"
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-md bg-[#0F1F36] px-5 text-[0.9rem] font-semibold text-[#FFFFFF] hover:bg-[#1B3254]",
                    FOCUS_LIGHT,
                  )}
                >
                  Patrol Dogs specification <Icon name="arrowRight" size={15} />
                </Link>
                <Link
                  href="/manchester/"
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-md border border-[#DCE3EC] bg-[#F4F6F9] px-5 text-[0.9rem] font-semibold text-[#0F1F36] hover:border-[#0F1F36]",
                    FOCUS_LIGHT,
                  )}
                >
                  Manchester K9 hub <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Scannable B2B Patrol Specification & Contractor Comparison Tables */}
      <section aria-labelledby="k9-corp-spec-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_LIGHT}>02 · Specification &amp; Procurement Audit</p>
              </div>
              <h2
                id="k9-corp-spec-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.8rem,1.25rem+1.8vw,2.65rem)] leading-[1.12] text-[#0F1F36]",
                )}
              >
                Patrol specification &amp; contractor comparison.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.95rem] leading-[1.66] text-[#3D4C61]">
                Built for commercial procurement teams auditing handler qualifications, statutory compliance and night-shift supervision.
              </p>
            </div>
          </div>

          {/* Patrol Specification Table */}
          <div className="mt-10 overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">Commercial K9 Patrol Dog technical specification</caption>
                <thead>
                  <tr className="border-b border-[#DCE3EC] bg-[#F4F6F9] font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#4B5B70]">
                    <th scope="col" className="w-[24%] px-6 py-4">
                      Parameter
                    </th>
                    <th scope="col" className="w-[52%] border-l border-[#DCE3EC] px-6 py-4">
                      Operational Delivery
                    </th>
                    <th scope="col" className="w-[24%] border-l border-[#DCE3EC] px-6 py-4 text-[#0F1F36]">
                      Verified Standard
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE3EC] text-[0.93rem]">
                  {patrolSpecRows.map((row) => (
                    <tr key={row.parameter}>
                      <th scope="row" className="bg-[#F4F6F9]/55 px-6 py-4 font-semibold text-[#0F1F36]">
                        {row.parameter}
                      </th>
                      <td className="border-l border-[#DCE3EC] px-6 py-4 text-[#3D4C61]">{row.detail}</td>
                      <td className="border-l border-[#DCE3EC] px-6 py-4 font-mono text-[0.8rem] font-semibold text-[#0F1F36]">
                        {row.standard}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Contractor Comparison Table */}
          <div className="mt-10 overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF]">
            <div className="border-b border-[#DCE3EC] bg-[#F4F6F9] px-6 py-4">
              <h3 className={cn(HEADING, "text-[1.12rem] text-[#0F1F36]")}>
                Compare before you procure — Pristine FM vs low-cost agency or broker
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">Procurement comparison between Pristine FM and low-cost security brokers</caption>
                <thead>
                  <tr className="border-b border-[#DCE3EC] bg-[#FFFFFF] font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#4B5B70]">
                    <th scope="col" className="w-[22%] px-6 py-4">
                      Due Diligence Criteria
                    </th>
                    <th scope="col" className="w-[39%] border-l border-[#DCE3EC] border-t-2 border-t-[#0F1F36] px-6 py-4 text-[#0F1F36]">
                      Pristine FM Standard
                    </th>
                    <th scope="col" className="w-[39%] border-l border-[#DCE3EC] px-6 py-4">
                      Low-Cost Agency or Broker
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE3EC] text-[0.93rem]">
                  {compareRows.map((row) => (
                    <tr key={row.criterion}>
                      <th scope="row" className="bg-[#F4F6F9]/55 px-6 py-5 align-top font-semibold text-[#0F1F36]">
                        {row.criterion}
                      </th>
                      <td className="border-l border-[#DCE3EC] px-6 py-5 align-top">
                        <div className="flex gap-3">
                          <span
                            data-surface="dark"
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0F1F36] text-[#FFFFFF]"
                          >
                            <Icon name="check" size={12} strokeWidth={2.5} />
                          </span>
                          <div>
                            <p className="font-semibold text-[#0F1F36]">{row.ours.title}</p>
                            <p className="mt-1 text-[0.88rem] text-[#3D4C61]">{row.ours.body}</p>
                          </div>
                        </div>
                      </td>
                      <td className="border-l border-[#DCE3EC] px-6 py-5 align-top">
                        <div className="flex gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#DCE3EC] bg-[#F4F6F9] text-[#4B5B70]">
                            <Icon name="close" size={11} strokeWidth={2.5} />
                          </span>
                          <div>
                            <p className="font-semibold text-[#3D4C61]">{row.theirs.title}</p>
                            <p className="mt-1 text-[0.88rem] text-[#4B5B70]">{row.theirs.body}</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Sectors, Scope, Triggers & Why K9 Dossier */}
      <section
        id="where-we-deploy"
        aria-labelledby="k9-corp-where-title"
        className="scroll-mt-20 border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24"
      >
        <div className={WRAP}>
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
            <p className={EYEBROW_LIGHT}>03 · Deployment Boundaries &amp; Scope</p>
          </div>
          <h2
            id="k9-corp-where-title"
            className={cn(HEADING, "mt-3.5 text-[clamp(1.8rem,1.25rem+1.8vw,2.65rem)] leading-[1.12] text-[#0F1F36]")}
          >
            Sites &amp; boundaries we patrol.
          </h2>

          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#DCE3EC] md:grid-cols-2 lg:grid-cols-4">
            {patrolWhere.map((site, i) => (
              <div key={site.title} className="flex flex-col bg-[#FFFFFF] p-6">
                <span className="font-mono text-[0.72rem] font-semibold tabular text-[#4B5B70]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={cn(HEADING, "mt-3.5 text-[1.06rem] leading-snug text-[#0F1F36]")}>{site.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-[1.6] text-[#3D4C61]">{site.body}</p>
                {site.href && (
                  <Link
                    href={site.href}
                    className={cn(
                      "mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.86rem] font-semibold text-[#0F1F36] hover:text-[#1B3254]",
                      FOCUS_LIGHT,
                    )}
                  >
                    {site.link} <Icon name="arrowRight" size={14} />
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Scope Included + Flexible Deployment Modes */}
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-7">
              <p className={EYEBROW_LIGHT}>Included in every shift</p>
              <h3 className={cn(HEADING, "mt-2 text-[1.35rem] text-[#0F1F36]")}>What’s included</h3>
              <ul className="mt-5 divide-y divide-[#DCE3EC] border-t border-[#DCE3EC]">
                {patrolIncluded.map((item) => (
                  <li key={item.title} className="py-4">
                    <p className="text-[0.95rem] font-semibold text-[#0F1F36]">{item.title}</p>
                    <p className="mt-1 text-[0.89rem] leading-[1.6] text-[#3D4C61]">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-7">
              <p className={EYEBROW_LIGHT}>Flexible deployment</p>
              <h3 className={cn(HEADING, "mt-2 text-[1.35rem] text-[#0F1F36]")}>A dog team, deployed your way</h3>
              <ul className="mt-5 divide-y divide-[#DCE3EC] border-t border-[#DCE3EC]">
                {deployedYourWay.map((item) => (
                  <li key={item.title} className="py-4">
                    <p className="text-[0.95rem] font-semibold text-[#0F1F36]">{item.title}</p>
                    <p className="mt-1 text-[0.89rem] leading-[1.6] text-[#3D4C61]">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Why Use Security Dogs + When Clients Call */}
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-7 lg:col-span-7">
              <p className={EYEBROW_LIGHT}>Operational rationale</p>
              <h3 className={cn(HEADING, "mt-2 text-[1.35rem] text-[#0F1F36]")}>Why use security dogs?</h3>
              <ol className="mt-5 divide-y divide-[#DCE3EC] border-t border-[#DCE3EC]">
                {whyDogs.map((w, i) => (
                  <li key={w.title} className="grid gap-2 py-4 sm:grid-cols-[36px_1fr]">
                    <span className="font-mono text-[0.74rem] font-semibold tabular text-[#4B5B70]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[0.96rem] font-semibold text-[#0F1F36]">{w.title}</p>
                      <p className="mt-1 text-[0.89rem] leading-[1.6] text-[#3D4C61]">{w.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-7 lg:col-span-5">
              <p className={EYEBROW_LIGHT}>Common operational triggers</p>
              <h3 className={cn(HEADING, "mt-2 text-[1.35rem] text-[#0F1F36]")}>When clients call us</h3>
              <ul className="mt-5 space-y-4 border-t border-[#DCE3EC] pt-5">
                {patrolWhenClientsCall.map((trigger) => (
                  <li key={trigger.title} className="flex gap-3">
                    <Icon name="alert" size={16} className="mt-1 shrink-0 text-[#B91C1C]" />
                    <div>
                      <p className="text-[0.93rem] font-semibold text-[#0F1F36]">{trigger.title}</p>
                      <p className="mt-0.5 text-[0.87rem] leading-[1.58] text-[#3D4C61]">{trigger.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Centerpiece Deep British Navy #0F1F36 Compliance & Dog Welfare Band */}
      <section
        data-surface="dark"
        aria-labelledby="k9-corp-governance-title"
        className="bg-[#0F1F36] py-20 text-[#FFFFFF] lg:py-24"
      >
        <div className={WRAP}>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
              <p className={EYEBROW_DARK}>04 · Governance, Compliance &amp; Dog Welfare</p>
            </div>
            <h2
              id="k9-corp-governance-title"
              className={cn(
                HEADING,
                "mt-3.5 text-[clamp(1.8rem,1.25rem+1.8vw,2.65rem)] leading-[1.12] text-[#FFFFFF]",
              )}
            >
              Audited accreditations and working dog welfare.
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.68] text-[#CBD5E1]">
              {company.legalName} (Company No. {company.companyNumber}) — {company.yearsProtecting} years delivering
              verifiable commercial K9 protection under SIA ACS, NASDU, BS 7858, BS 8517-1 and Guard Dogs Act 1975
              standards.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <a
                  href={accreditations.sia.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group flex flex-col rounded-lg border border-white/15 bg-[#162944] p-6 transition-colors hover:border-white/40",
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
                    <span className="rounded border border-white/20 bg-[#0F1F36] px-2.5 py-1 font-mono text-[0.7rem] text-[#CBD5E1]">
                      BOSESESC02
                    </span>
                  </div>
                  <h3 className={cn(HEADING, "mt-5 text-[1.14rem] text-[#FFFFFF]")}>{accreditations.sia.name}</h3>
                  <p className="mt-2 text-[0.89rem] leading-[1.62] text-[#CBD5E1]">
                    Independently audited SIA Approved Contractor status covering our vetting, operational governance
                    and night-shift supervision.
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.86rem] font-semibold text-[#FFFFFF] underline decoration-white/35 underline-offset-4 group-hover:decoration-white">
                    Verify on Home Office register <Icon name="arrowUpRight" size={14} />
                  </span>
                </a>

                <a
                  href={accreditations.nasdu.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group flex flex-col rounded-lg border border-white/15 bg-[#162944] p-6 transition-colors hover:border-white/40",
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
                    <span className="rounded border border-white/20 bg-[#0F1F36] px-2.5 py-1 font-mono text-[0.7rem] text-[#CBD5E1]">
                      {accreditations.nasdu.membership}
                    </span>
                  </div>
                  <h3 className={cn(HEADING, "mt-5 text-[1.14rem] text-[#FFFFFF]")}>NASDU Associate Member</h3>
                  <p className="mt-2 text-[0.89rem] leading-[1.62] text-[#CBD5E1]">
                    Membership {accreditations.nasdu.membership}, valid until {accreditations.nasdu.validUntil}.
                    Handlers hold the {accreditations.nasdu.handlerAward}.
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.86rem] font-semibold text-[#FFFFFF] underline decoration-white/35 underline-offset-4 group-hover:decoration-white">
                    View membership certificate <Icon name="arrowUpRight" size={14} />
                  </span>
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-white/15 bg-[#162944] p-5">
                  <p className={EYEBROW_DARK}>Screening</p>
                  <h3 className={cn(HEADING, "mt-2 text-[1rem] text-[#FFFFFF]")}>BS 7858 Vetted</h3>
                  <p className="mt-1.5 text-[0.85rem] leading-[1.6] text-[#CBD5E1]">
                    Full 5-year career screening, SIA licence verification and right-to-work checks.
                  </p>
                </div>
                <div className="rounded-lg border border-white/15 bg-[#162944] p-5">
                  <p className={EYEBROW_DARK}>Legislation</p>
                  <h3 className={cn(HEADING, "mt-2 text-[1rem] text-[#FFFFFF]")}>Guard Dogs Act 1975</h3>
                  <p className="mt-1.5 text-[0.85rem] leading-[1.6] text-[#CBD5E1]">
                    Continuous direct handler control, BS 8517-1 compliance and boundary signage.
                  </p>
                </div>
                <div className="rounded-lg border border-white/15 bg-[#162944] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className={EYEBROW_DARK}>Data Protection</p>
                    <span className="inline-flex rounded bg-[#FFFFFF] px-2 py-1">
                      <Image
                        src={accreditations.ico.logo}
                        alt="ICO logo"
                        width={400}
                        height={225}
                        className="h-4 w-auto object-contain"
                      />
                    </span>
                  </div>
                  <h3 className={cn(HEADING, "mt-2 text-[1rem] text-[#FFFFFF]")}>ICO Registered</h3>
                  <p className="mt-1.5 text-[0.85rem] leading-[1.6] text-[#CBD5E1]">
                    Patrol records and incident logs managed under UK GDPR and Data Protection Act 2018.
                  </p>
                </div>
              </div>
            </div>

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
                <p className={EYEBROW_DARK}>Working Dog Welfare · Fitted K9 Vans</p>
                <h3 className={cn(HEADING, "mt-2 text-[1.22rem] text-[#FFFFFF]")}>
                  Working dogs, treated as professionals.
                </h3>
                <dl className="mt-5 grid gap-4 border-t border-white/15 pt-5 sm:grid-cols-2">
                  {welfarePoints.map((w) => (
                    <div key={w.title}>
                      <dt className="text-[0.9rem] font-semibold text-[#FFFFFF]">{w.title}</dt>
                      <dd className="mt-1 text-[0.83rem] leading-[1.58] text-[#CBD5E1]">{w.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bordered Corporate FAQ Accordion & Christmas Notice */}
      <section aria-labelledby="k9-corp-faq-title" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24">
        <div className={WRAP}>
          {showChristmas && (
            <div className="mb-14 rounded-lg border border-[#DCE3EC] border-l-2 border-l-[#B91C1C] bg-[#FFFFFF] p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#B91C1C]">
                    {christmas.eyebrow} · Holiday Shutdown Cover
                  </p>
                  <h3 className={cn(HEADING, "mt-2 text-[1.4rem] text-[#0F1F36]")}>{christmas.title}</h3>
                  <p className="mt-2 text-[0.94rem] text-[#3D4C61]">{christmas.body}</p>
                </div>
                <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                  <a
                    href="#quote"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md bg-[#0F1F36] px-5 text-[0.9rem] font-semibold text-[#FFFFFF] hover:bg-[#1B3254]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Book shutdown cover <Icon name="arrowRight" size={15} />
                  </a>
                </div>
              </div>
            </div>
          )}

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_LIGHT}>05 · Commercial Buyer FAQs</p>
              </div>
              <h2
                id="k9-corp-faq-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.75rem,1.25rem+1.6vw,2.45rem)] leading-[1.12] text-[#0F1F36]",
                )}
              >
                K9 security FAQs.
              </h2>
              <p className="mt-3.5 text-[0.95rem] leading-[1.66] text-[#3D4C61]">
                Answers on NASDU Level 2 handler qualifications, Guard Dogs Act 1975 safety, combined guarding and
                short-notice deployment.
              </p>

              <div className="mt-7 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-6">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                  <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#0F1F36]">
                    24/7 UK Control Room
                  </span>
                </div>
                <p className="mt-2.5 text-[0.89rem] leading-[1.6] text-[#3D4C61]">
                  Require urgent K9 deployment tonight or a risk assessment visit? Speak directly with operations.
                </p>
                <a
                  href={contact.phone.href}
                  className={cn(
                    "mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#DCE3EC] bg-[#F4F6F9] font-mono text-[0.94rem] font-semibold tabular text-[#0F1F36] hover:border-[#0F1F36] hover:bg-[#FFFFFF]",
                    FOCUS_LIGHT,
                  )}
                >
                  <Icon name="phone" size={15} className="text-[#0F1F36]" />
                  {contact.phone.display}
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <CorporateK9Faq faqs={allFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Related Guides & Executive Closing Bar */}
      <section aria-labelledby="k9-corp-guides-title" className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_LIGHT}>06 · Buyer Briefings</p>
              </div>
              <h2
                id="k9-corp-guides-title"
                className={cn(HEADING, "mt-3 text-[clamp(1.7rem,1.2rem+1.5vw,2.35rem)] text-[#0F1F36]")}
              >
                Related security guides
              </h2>
            </div>
            <Link
              href="/blogs/"
              className={cn(
                "inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-[#0F1F36] underline decoration-[#DCE3EC] underline-offset-4 hover:decoration-[#0F1F36]",
                FOCUS_LIGHT,
              )}
            >
              All Blog &amp; News <Icon name="arrowRight" size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {guides.map((guide) => {
              const ph = photos[guide.cover];
              return (
                <Link
                  key={guide.slug}
                  href={`/${guide.slug}/`}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] transition-colors hover:border-[#0F1F36]/45",
                    FOCUS_LIGHT,
                  )}
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[#DCE3EC] bg-[#F4F6F9]">
                    <Image
                      src={ph.src}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 30vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: ph.focus }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#4B5B70]">
                      {guide.category} · {guide.publishedLabel}
                    </p>
                    <h3 className={cn(HEADING, "mt-2.5 text-[1.1rem] leading-snug text-[#0F1F36]")}>{guide.title}</h3>
                    {guide.description && (
                      <p className="mt-2 line-clamp-3 text-[0.89rem] leading-[1.6] text-[#3D4C61]">{guide.description}</p>
                    )}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.86rem] font-semibold text-[#0F1F36]">
                      Read briefing <Icon name="arrowRight" size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Executive Closing Bar */}
          <div
            id="quote"
            className="mt-16 scroll-mt-24 rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-8 lg:mt-20 lg:p-12"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                  <p className={EYEBROW_LIGHT}>Free Site Risk Assessment · 48h Written Quote</p>
                </div>
                <h2 className={cn(HEADING, "mt-3.5 text-[clamp(1.8rem,1.25rem+1.8vw,2.6rem)] leading-[1.1] text-[#0F1F36]")}>
                  Put a commercial K9 patrol team on your site.
                </h2>
                <p className="mt-4 text-[0.97rem] leading-[1.68] text-[#3D4C61]">
                  Share your site postcode, risk profile and cover hours. We complete a free site risk assessment visit
                  and issue a transparent written quote within 48 hours.
                </p>
                <ol className="mt-7 grid gap-4 sm:grid-cols-2">
                  {processSteps.map((step, i) => (
                    <li key={step.title} className="rounded-md border border-[#DCE3EC] bg-[#FFFFFF] p-4">
                      <span className="font-mono text-[0.7rem] font-semibold tabular text-[#4B5B70]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-1 text-[0.92rem] font-semibold text-[#0F1F36]">{step.title}</p>
                      <p className="mt-1 text-[0.84rem] leading-[1.55] text-[#3D4C61]">{step.body}</p>
                    </li>
                  ))}
                </ol>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md border border-[#DCE3EC] bg-[#FFFFFF] px-4 font-mono text-[0.94rem] font-semibold tabular text-[#0F1F36] hover:border-[#0F1F36]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="phone" size={15} className="text-[#0F1F36]" />
                    {contact.phone.display}
                  </a>
                  <a
                    href={k9Whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-2 text-[0.9rem] font-semibold text-[#0F1F36] hover:underline",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="whatsapp" size={16} className="text-[#15803d]" />
                    WhatsApp ({contact.mobile.display})
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-6 sm:p-8">
                  <h3 className={cn(HEADING, "text-[1.35rem] text-[#0F1F36]")}>Request written quotation</h3>
                  <p className="mt-1 text-[0.88rem] text-[#3D4C61]">Direct response from our UK operations desk.</p>
                  <EnquiryForm
                    variant="quick"
                    service="K9 security"
                    showShutdownDates
                    className="mt-5"
                    id="k9-corp-closing-form"
                  />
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
   Theme 4: Swiss — Stark Pure-White Collapsed-1px Architectural Grid
   ────────────────────────────────────────────────────────────────────────── */

function SwissTag({ code, label }: { code: string; label: string }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#525252]">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
      <span className="tabular text-[#0A0A0A]">{code}</span>
      <span aria-hidden="true">/</span>
      <span>{label}</span>
    </p>
  );
}

function SwissK9Faq({ faqs }: { faqs: readonly Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="border-t border-[#E2E2E2]">
      {faqs.map((faq, i) => {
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
                className="group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-150 hover:bg-[#F7F7F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] sm:px-3"
              >
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-[0.72rem] font-medium tabular text-[#525252]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1rem] font-semibold leading-snug tracking-[-0.015em] text-[#0A0A0A] sm:text-[1.06rem]">
                    {faq.q}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  data-surface={isOpen ? "dark" : undefined}
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-none border font-mono text-[0.95rem] leading-none transition-colors",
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
                className="border-t border-[#E2E2E2] bg-[#F7F7F7] px-4 py-5 sm:pl-[3.6rem] sm:pr-8"
              >
                <p className="max-w-2xl text-[0.95rem] leading-[1.7] text-[#3F3F3F]">{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function K9Swiss({ patrolParagraphs, guides }: Props) {
  const showChristmas = new Date() <= new Date(christmas.showUntil);
  const WRAP = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";

  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      <JsonLd data={[faqJsonLd(allFaqs), breadcrumbJsonLd(k9Crumbs)]} />

      {/* 1. Full-Width 3-Cell Hairline Masthead + Split Brief & Sharp Square Quote Form */}
      <section aria-labelledby="k9-swiss-hero-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] pt-8 lg:pt-10">
        <div className={WRAP}>
          <div className="grid grid-cols-1 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] font-mono text-[0.69rem] font-medium uppercase tracking-[0.11em] text-[#3F3F3F] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 py-2.5 sm:pr-4">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              <span className="text-[#0A0A0A]">K9 / BS 8517-1 PATROL DOGS ONLY</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-center sm:px-4">
              <span>SIA ACS BOSESESC02 · NASDU {accreditations.nasdu.membership}</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-end sm:pl-4">
              <a
                href={contact.phone.href}
                className={cn("inline-flex items-center gap-2 tabular text-[#0A0A0A] hover:text-[#C81E1E]", FOCUS_LIGHT)}
              >
                <span className="text-[#525252]">24/7 CONTROL ·</span>
                <span>{contact.phone.display}</span>
              </a>
            </div>
          </div>

          <div className="py-8 lg:py-10">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#525252]">
                <li>
                  <Link href="/" className={cn("hover:text-[#0A0A0A]", FOCUS_LIGHT)}>
                    HOME
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-[#0A0A0A]">
                  K9 SECURITY
                </li>
              </ol>
            </nav>
            <h1
              id="k9-swiss-hero-title"
              className="text-[clamp(2.65rem,1.45rem+4vw,5.15rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#0A0A0A]"
            >
              All K9 Services.
            </h1>
          </div>

          <div className="grid border-t border-[#E2E2E2] lg:grid-cols-12">
            <div className="flex flex-col justify-between py-8 lg:col-span-7 lg:border-r lg:border-[#E2E2E2] lg:py-10 lg:pr-10">
              <div>
                <p className="max-w-2xl text-[1.02rem] leading-[1.66] text-[#3F3F3F]">
                  General-purpose commercial patrol dogs worked by SIA-licensed, BS 7858 vetted handlers holding the{" "}
                  {accreditations.nasdu.handlerAward}. Structured perimeter cover for construction sites, logistics
                  yards, vacant buildings and commercial estates — strictly commercial B2B patrols (no domestic
                  protection, search or drug detection dogs).
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#where-we-deploy"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-12 items-center gap-2.5 rounded-none bg-[#0A0A0A] px-6 text-[0.9rem] font-semibold text-[#FFFFFF] hover:bg-[#262626]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Deployment boundaries <Icon name="arrowRight" size={15} />
                  </a>
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center gap-2 rounded-none border border-[#0A0A0A] bg-[#FFFFFF] px-5 font-mono text-[0.86rem] font-semibold tabular text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="phone" size={14} /> {contact.phone.display}
                  </a>
                </div>

                {/* Collapsed 1px 3-cell metric strip */}
                <dl className="mt-9 grid grid-cols-3 gap-px border border-[#E2E2E2] bg-[#E2E2E2]">
                  <div className="bg-[#FFFFFF] p-4">
                    <dd className="text-[1.25rem] font-bold leading-none tracking-[-0.03em] tabular text-[#0A0A0A] sm:text-[1.45rem]">
                      {pricing.dog.from}/HR
                    </dd>
                    <dt className="mt-1.5 font-mono text-[0.65rem] uppercase tracking-[0.09em] text-[#525252]">
                      K9 Team From
                    </dt>
                  </div>
                  <div className="bg-[#FFFFFF] p-4">
                    <dd className="text-[1.25rem] font-bold leading-none tracking-[-0.03em] tabular text-[#0A0A0A] sm:text-[1.45rem]">
                      48 HRS
                    </dd>
                    <dt className="mt-1.5 font-mono text-[0.65rem] uppercase tracking-[0.09em] text-[#525252]">
                      Written Quote
                    </dt>
                  </div>
                  <div className="bg-[#FFFFFF] p-4">
                    <dd className="text-[1.25rem] font-bold leading-none tracking-[-0.03em] tabular text-[#0A0A0A] sm:text-[1.45rem]">
                      GDA 1975
                    </dd>
                    <dt className="mt-1.5 font-mono text-[0.65rem] uppercase tracking-[0.09em] text-[#525252]">
                      Full Compliance
                    </dt>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-[#E2E2E2] pt-5">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#525252]">
                  PRIMARY DEPLOYMENT SECTORS
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-3">
                  {sitesWeDeploy.map((s) => (
                    <li key={s} className="bg-[#F7F7F7]">
                      <a
                        href="#where-we-deploy"
                        className={cn(
                          "block px-3 py-2 text-[0.82rem] font-medium text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                          FOCUS_LIGHT,
                        )}
                      >
                        {s}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-[#E2E2E2] py-8 lg:col-span-5 lg:border-t-0 lg:py-10 lg:pl-10">
              <div className="rounded-none border border-[#E2E2E2] bg-[#F7F7F7] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2 border-b border-[#E2E2E2] pb-4">
                  <div>
                    <p className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#525252]">
                      <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                      QUICK QUOTE · 48H RESPONSE
                    </p>
                    <h2 className="mt-1.5 text-[1.4rem] font-bold tracking-[-0.025em] text-[#0A0A0A]">
                      Request K9 cover
                    </h2>
                  </div>
                </div>
                <EnquiryForm
                  variant="quick"
                  service="K9 security"
                  showShutdownDates
                  className="mt-5"
                  id="k9-swiss-hero-form"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 01 / PATROL PILLARS & FIELD BRIEFING */}
      <section aria-labelledby="k9-swiss-pillars-title" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E2E2E2] pb-8 lg:flex-row lg:items-end">
            <div>
              <SwissTag code="01" label="PATROL PILLARS" />
              <h2
                id="k9-swiss-pillars-title"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Patrol. Deter. Respond.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/patrol-dogs/"
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-none border border-[#0A0A0A] bg-[#FFFFFF] px-4 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                  FOCUS_LIGHT,
                )}
              >
                Patrol Dogs <Icon name="arrowRight" size={14} />
              </Link>
              <Link
                href="/manchester/"
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-none border border-[#E2E2E2] bg-[#FFFFFF] px-4 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A] hover:border-[#0A0A0A]",
                  FOCUS_LIGHT,
                )}
              >
                MCR Hub <Icon name="arrowRight" size={14} />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-3">
            {patrolOverview.map((item) => (
              <div key={item.code} className="bg-[#FFFFFF] p-7">
                <span className="flex items-center gap-2 font-mono text-[0.72rem] font-semibold tabular text-[#0A0A0A]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  {item.code} / PILLAR
                </span>
                <h3 className="mt-4 text-[1.25rem] font-bold tracking-[-0.02em] text-[#0A0A0A]">{item.title}</h3>
                <p className="mt-2.5 text-[0.93rem] leading-[1.64] text-[#3F3F3F]">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-px grid gap-px border-x border-b border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
            <div className="bg-[#FFFFFF] p-6 lg:col-span-5 lg:p-8">
              <figure>
                <div className="relative aspect-[4/4] overflow-hidden rounded-none border border-[#E2E2E2] bg-[#F7F7F7]">
                  <Image
                    src={photos.dogUnitDusk.src}
                    alt={photos.dogUnitDusk.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 38vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.dogUnitDusk.focus }}
                  />
                </div>
                <figcaption className="border-x border-b border-[#E2E2E2] bg-[#F7F7F7] px-3.5 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#525252]">
                  FIG 01 — PATROL DOG UNIT · DUSK COMPOUND DEPLOYMENT
                </figcaption>
              </figure>
            </div>
            <div className="flex flex-col justify-center bg-[#FFFFFF] p-7 lg:col-span-7 lg:p-10">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.11em] text-[#525252]">
                OPERATIONAL BRIEF · BS 8517-1
              </p>
              <h3 className="mt-3 text-[1.8rem] font-bold leading-tight tracking-[-0.03em] text-[#0A0A0A]">
                Handler-led perimeter &amp; compound protection.
              </h3>
              <div className="mt-5 space-y-4 text-[0.97rem] leading-[1.68] text-[#3F3F3F]">
                {patrolParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 02 / BOUNDARIES & PATROL SCOPE COLLAPSED 1PX MATRICES */}
      <section
        id="where-we-deploy"
        aria-labelledby="k9-swiss-where-title"
        className="scroll-mt-20 border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24"
      >
        <div className={WRAP}>
          <div className="border-b border-[#E2E2E2] pb-8">
            <SwissTag code="02" label="DEPLOYMENT BOUNDARIES" />
            <h2
              id="k9-swiss-where-title"
              className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
            >
              Sites &amp; boundaries we patrol.
            </h2>
          </div>

          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-2 lg:grid-cols-4">
            {patrolWhere.map((site, i) => (
              <div key={site.title} className="flex flex-col bg-[#FFFFFF] p-6">
                <span className="font-mono text-[0.68rem] font-medium tabular text-[#525252]">
                  B-{String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3.5 text-[1.08rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">{site.title}</h3>
                <p className="mt-2 text-[0.89rem] leading-[1.6] text-[#3F3F3F]">{site.body}</p>
                {site.href && (
                  <Link
                    href={site.href}
                    className={cn(
                      "mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] underline decoration-[#C81E1E] underline-offset-4 hover:text-[#C81E1E]",
                      FOCUS_LIGHT,
                    )}
                  >
                    {site.link} <Icon name="arrowRight" size={13} />
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Patrol Scope & Flexible Deployment Matrices */}
          <div className="mt-14">
            <div className="flex items-center justify-between border-x border-t border-[#E2E2E2] bg-[#F7F7F7] px-5 py-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
              <span className="flex items-center gap-2 text-[#0A0A0A]">
                <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                03 / INCLUDED SCOPE &amp; FLEXIBLE DEPLOYMENT MODES
              </span>
              <span className="text-[#525252]">12 OPERATIONAL CONTROLS</span>
            </div>
            <div className="grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-2 lg:grid-cols-3">
              {patrolIncluded.map((item, i) => (
                <div key={item.title} className="bg-[#FFFFFF] p-6">
                  <span className="font-mono text-[0.68rem] tabular text-[#525252]">
                    INC-{String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-[1.05rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">{item.title}</h3>
                  <p className="mt-2 text-[0.89rem] leading-[1.6] text-[#3F3F3F]">{item.body}</p>
                </div>
              ))}
              {deployedYourWay.map((item, i) => (
                <div key={item.title} className="bg-[#F7F7F7] p-6">
                  <span className="font-mono text-[0.68rem] tabular text-[#525252]">
                    MOD-{String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-[1.05rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">{item.title}</h3>
                  <p className="mt-2 text-[0.89rem] leading-[1.6] text-[#3F3F3F]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 04 / WHY K9 & CALL-OUT TRIGGERS MATRIX */}
      <section aria-labelledby="k9-swiss-why-title" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="border-b border-[#E2E2E2] pb-8">
            <SwissTag code="04" label="RATIONALE & TRIGGERS" />
            <h2
              id="k9-swiss-why-title"
              className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
            >
              Why security dogs &amp; when clients call.
            </h2>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="border-x border-t border-[#E2E2E2] bg-[#FFFFFF] px-5 py-3 font-mono text-[0.69rem] uppercase tracking-[0.11em] text-[#525252]">
                WHY USE SECURITY DOGS · 05 FACTORS
              </div>
              <div className="grid gap-px border border-[#E2E2E2] bg-[#E2E2E2]">
                {whyDogs.map((w, i) => (
                  <div key={w.title} className="grid gap-2 bg-[#FFFFFF] p-5 sm:grid-cols-[44px_1fr]">
                    <span className="font-mono text-[0.72rem] font-semibold tabular text-[#0A0A0A]">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-[1.04rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">{w.title}</h3>
                      <p className="mt-1.5 text-[0.89rem] leading-[1.6] text-[#3F3F3F]">{w.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border-x border-t border-[#E2E2E2] bg-[#FFFFFF] px-5 py-3 font-mono text-[0.69rem] uppercase tracking-[0.11em] text-[#525252]">
                COMMON CALL-OUT TRIGGERS · 06 SCENARIOS
              </div>
              <div className="grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2">
                {patrolWhenClientsCall.map((t, i) => (
                  <div key={t.title} className="bg-[#FFFFFF] p-5">
                    <span className="font-mono text-[0.68rem] tabular text-[#525252]">T-0{i + 1}</span>
                    <h3 className="mt-2.5 text-[0.98rem] font-bold leading-snug text-[#0A0A0A]">{t.title}</h3>
                    <p className="mt-1.5 text-[0.86rem] leading-[1.58] text-[#3F3F3F]">{t.body}</p>
                  </div>
                ))}
              </div>
              <figure className="mt-6 border border-[#E2E2E2] bg-[#FFFFFF]">
                <div className="relative aspect-[16/9] overflow-hidden rounded-none">
                  <Image
                    src={photos.handlerStreet.src}
                    alt={photos.handlerStreet.alt}
                    fill
                    sizes="(min-width:1024px) 46vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.handlerStreet.focus }}
                  />
                </div>
                <figcaption className="border-t border-[#E2E2E2] px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#525252]">
                  FIG 02 — HANDLER CONTROL · DIRECT VOICE &amp; LEAD DISCIPLINE
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 05 / RATES, PROCUREMENT AUDIT & WELFARE MATRIX */}
      <section aria-labelledby="k9-swiss-rates-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 border-b border-[#E2E2E2] pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SwissTag code="05" label="RATES & DUE DILIGENCE" />
              <h2
                id="k9-swiss-rates-title"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Hourly rate specification &amp; contractor audit.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.94rem] leading-[1.65] text-[#3F3F3F]">{pricing.note}</p>
            </div>
          </div>

          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-2">
            {(["dog", "guard"] as const).map((tierKey) => {
              const tier = pricing[tierKey];
              const isDog = tierKey === "dog";
              return (
                <div
                  key={tierKey}
                  className={cn("flex flex-col bg-[#FFFFFF] p-7 lg:p-9", isDog && "border-t-2 border-t-[#C81E1E]")}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#E2E2E2] pb-4 font-mono text-[0.7rem] uppercase tracking-[0.1em]">
                    <span className="flex items-center gap-2 font-semibold text-[#0A0A0A]">
                      {isDog && <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />}
                      {isDog ? "PATROL DOG & HANDLER" : "STATIC SECURITY GUARD"}
                    </span>
                    <span className="text-[#525252]">{isDog ? "NASDU L2 · BS 8517-1" : "SIA · BS 7858"}</span>
                  </div>
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="font-mono text-[0.72rem] uppercase text-[#525252]">FROM</span>
                    <span className="text-[clamp(2.4rem,1.8rem+2vw,3.3rem)] font-bold leading-none tracking-[-0.04em] tabular text-[#0A0A0A]">
                      {tier.from}
                    </span>
                    <span className="font-mono text-[0.8rem] uppercase text-[#525252]">/ HR</span>
                  </p>
                  <p className="mt-3 border-y border-[#E2E2E2] bg-[#F7F7F7] px-3.5 py-2 font-mono text-[0.73rem] tabular text-[#3F3F3F]">
                    RANGE: {tier.range.toUpperCase()}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-[0.93rem] text-[#3F3F3F]">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0A0A0A]" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Sharp Comparison Table */}
          <div className="mt-8 overflow-x-auto border border-[#E2E2E2]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Contractor comparison table</caption>
              <thead>
                <tr className="border-b border-[#E2E2E2] bg-[#F7F7F7] font-mono text-[0.7rem] uppercase tracking-[0.11em] text-[#525252]">
                  <th scope="col" className="w-[22%] px-5 py-3.5">
                    CRITERIA
                  </th>
                  <th scope="col" className="w-[39%] border-l border-[#E2E2E2] px-5 py-3.5 text-[#0A0A0A]">
                    PRISTINE FM STANDARD
                  </th>
                  <th scope="col" className="w-[39%] border-l border-[#E2E2E2] px-5 py-3.5">
                    LOW-COST BROKER
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E2E2] text-[0.91rem]">
                {compareRows.map((row) => (
                  <tr key={row.criterion}>
                    <th scope="row" className="bg-[#F7F7F7] px-5 py-4 align-top font-bold text-[#0A0A0A]">
                      {row.criterion}
                    </th>
                    <td className="border-l border-[#E2E2E2] bg-[#FFFFFF] px-5 py-4 align-top">
                      <p className="font-bold text-[#0A0A0A]">{row.ours.title}</p>
                      <p className="mt-1 text-[0.87rem] text-[#3F3F3F]">{row.ours.body}</p>
                    </td>
                    <td className="border-l border-[#E2E2E2] bg-[#FFFFFF] px-5 py-4 align-top">
                      <p className="font-semibold text-[#3F3F3F]">{row.theirs.title}</p>
                      <p className="mt-1 text-[0.87rem] text-[#525252]">{row.theirs.body}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Standards & Welfare Collapsed Matrix */}
          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("flex flex-col bg-[#FFFFFF] p-6 hover:bg-[#F7F7F7] lg:col-span-4", FOCUS_LIGHT)}
            >
              <div className="flex items-center justify-between gap-2">
                <Image src={accreditations.sia.logo} alt="SIA ACS" width={101} height={122} className="h-10 w-auto" />
                <span className="font-mono text-[0.68rem] text-[#525252]">REF BOSESESC02</span>
              </div>
              <h3 className="mt-4 text-[1.08rem] font-bold text-[#0A0A0A]">{accreditations.sia.name}</h3>
              <span className="mt-auto pt-4 font-mono text-[0.7rem] uppercase tracking-[0.09em] text-[#0A0A0A] underline">
                Verify register ↗
              </span>
            </a>

            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("flex flex-col bg-[#FFFFFF] p-6 hover:bg-[#F7F7F7] lg:col-span-4", FOCUS_LIGHT)}
            >
              <div className="flex items-center justify-between gap-2">
                <Image src={accreditations.nasdu.logo} alt="NASDU" width={535} height={210} className="h-8 w-auto" />
                <span className="font-mono text-[0.68rem] text-[#525252]">
                  {accreditations.nasdu.membership} · TO 31 MAY 2027
                </span>
              </div>
              <h3 className="mt-4 text-[1.08rem] font-bold text-[#0A0A0A]">{accreditations.nasdu.name}</h3>
              <span className="mt-auto pt-4 font-mono text-[0.7rem] uppercase tracking-[0.09em] text-[#0A0A0A] underline">
                View certificate ↗
              </span>
            </a>

            <div className="flex flex-col bg-[#FFFFFF] p-6 lg:col-span-4">
              <div className="flex items-center justify-between gap-2">
                <Image src={accreditations.ico.logo} alt="ICO registered" width={400} height={225} className="h-6 w-auto" />
                <span className="font-mono text-[0.68rem] text-[#525252]">BS 7858 · UK GDPR</span>
              </div>
              <h3 className="mt-4 text-[1.08rem] font-bold text-[#0A0A0A]">Statutory &amp; Data Governance</h3>
              <p className="mt-1.5 text-[0.87rem] text-[#3F3F3F]">
                Guard Dogs Act 1975, BS 8517-1, BS 7858 screening &amp; ICO registered records.
              </p>
            </div>

            <div className="bg-[#F7F7F7] p-7 lg:col-span-7">
              <p className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.11em] text-[#525252]">
                <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                WORKING DOG WELFARE PROTOCOL
              </p>
              <h3 className="mt-2.5 text-[1.5rem] font-bold tracking-[-0.025em] text-[#0A0A0A]">
                Working dogs, treated as professionals.
              </h3>
              <dl className="mt-6 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2">
                {welfarePoints.map((w, i) => (
                  <div key={w.title} className="bg-[#FFFFFF] p-4">
                    <span className="font-mono text-[0.66rem] tabular text-[#525252]">W-0{i + 1}</span>
                    <dt className="mt-1.5 text-[0.96rem] font-bold text-[#0A0A0A]">{w.title}</dt>
                    <dd className="mt-1 text-[0.86rem] leading-[1.58] text-[#3F3F3F]">{w.body}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-[#FFFFFF] p-6 lg:col-span-5">
              <div className="relative aspect-[4/4] overflow-hidden rounded-none border border-[#E2E2E2]">
                <Image
                  src={photos.kennelsSite.src}
                  alt={photos.kennelsSite.alt}
                  fill
                  sizes="(min-width:1024px) 36vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: photos.kennelsSite.focus }}
                />
              </div>
              <p className="mt-2.5 font-mono text-[0.67rem] uppercase tracking-[0.09em] text-[#525252]">
                FIG 03 — VENTILATED KENNELS, FRESH WATER &amp; FIRST AID
              </p>
            </div>
          </div>

          {showChristmas && (
            <div className="mt-8 border border-[#E2E2E2] bg-[#F7F7F7] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.11em] text-[#0A0A0A]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    {christmas.eyebrow.toUpperCase()} · SHUTDOWN COVER
                  </p>
                  <p className="mt-1.5 text-[0.95rem] text-[#3F3F3F]">{christmas.body}</p>
                </div>
                <a
                  href="#quote"
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-11 shrink-0 items-center gap-2 rounded-none bg-[#0A0A0A] px-5 text-[0.88rem] font-semibold text-[#FFFFFF] hover:bg-[#262626]",
                    FOCUS_LIGHT,
                  )}
                >
                  Book shutdown dates <Icon name="arrowRight" size={14} />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. 06 / FAQ INDEX & RELATED GUIDES */}
      <section aria-labelledby="k9-swiss-faq-title" className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SwissTag code="06" label="SPECIFICATION FAQ" />
              <h2
                id="k9-swiss-faq-title"
                className="mt-3 text-[clamp(1.9rem,1.25rem+2vw,2.75rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A]"
              >
                K9 security FAQs.
              </h2>
              <p className="mt-4 text-[0.93rem] leading-[1.66] text-[#3F3F3F]">
                Immediate operational questions? Call the 24/7 control room on{" "}
                <a
                  href={contact.phone.href}
                  className={cn("font-mono font-semibold tabular text-[#0A0A0A] underline", FOCUS_LIGHT)}
                >
                  {contact.phone.display}
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <SwissK9Faq faqs={allFaqs} />
            </div>
          </div>

          {/* Related Guides Collapsed 1px Shelf */}
          <div className="mt-16 border-t border-[#E2E2E2] pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <SwissTag code="07" label="REFERENCE GUIDES" />
                <h2 className="mt-2.5 text-[1.8rem] font-bold tracking-[-0.03em] text-[#0A0A0A]">
                  Related security guides.
                </h2>
              </div>
              <Link
                href="/blogs/"
                className={cn(
                  "font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-[#0A0A0A] underline",
                  FOCUS_LIGHT,
                )}
              >
                All guides →
              </Link>
            </div>

            <div className="mt-8 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-3">
              {guides.map((guide, i) => (
                <Link
                  key={guide.slug}
                  href={`/${guide.slug}/`}
                  className={cn("group flex flex-col bg-[#FFFFFF] p-6 hover:bg-[#F7F7F7]", FOCUS_LIGHT)}
                >
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#525252]">
                    G-0{i + 1} · {guide.category} · {guide.publishedLabel}
                  </span>
                  <h3 className="mt-3 text-[1.12rem] font-bold leading-snug tracking-[-0.015em] text-[#0A0A0A]">
                    {guide.title}
                  </h3>
                  {guide.description && (
                    <p className="mt-2 line-clamp-3 text-[0.88rem] leading-[1.6] text-[#3F3F3F]">{guide.description}</p>
                  )}
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A]">
                    Read guide <Icon name="arrowRight" size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Stark #0A0A0A Closing Architectural Slab */}
          <div
            id="quote"
            data-surface="dark"
            className="mt-16 scroll-mt-24 border border-[#0A0A0A] bg-[#0A0A0A] p-8 text-[#FFFFFF] lg:p-12"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#B5B5B5]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  FREE SITE RISK ASSESSMENT · 48H WRITTEN QUOTE
                </p>
                <h2 className="mt-4 text-[clamp(1.95rem,1.25rem+2.2vw,3rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#FFFFFF]">
                  Put a patrol dog team on your site.
                </h2>
                <p className="mt-4 text-[0.98rem] leading-[1.68] text-[#D4D4D4]">
                  Share your site postcode, boundary layout and cover hours. We inspect the site free of charge and
                  deliver a written quotation within 48 hours.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center gap-2.5 rounded-none bg-[#FFFFFF] px-5 font-mono text-[0.9rem] font-semibold tabular text-[#0A0A0A] hover:bg-[#E8E8E8]",
                      FOCUS_DARK,
                    )}
                  >
                    <Icon name="phone" size={15} /> {contact.phone.display}
                  </a>
                  <a
                    href={k9Whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex h-12 items-center gap-2 rounded-none border border-white/30 px-5 font-mono text-[0.76rem] uppercase tracking-[0.09em] text-[#FFFFFF] hover:border-white",
                      FOCUS_DARK,
                    )}
                  >
                    <Icon name="whatsapp" size={15} /> WhatsApp 24/7
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <div className="rounded-none border border-[#E2E2E2] bg-[#FFFFFF] p-6 text-[#0A0A0A] sm:p-7">
                  <h3 className="text-[1.3rem] font-bold tracking-[-0.02em] text-[#0A0A0A]">Request K9 quotation</h3>
                  <EnquiryForm
                    variant="quick"
                    service="K9 security"
                    showShutdownDates
                    className="mt-5"
                    id="k9-swiss-closing-form"
                  />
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
   Theme 5: Heritage — Deep British Pine, Warm Linen & Muted Brass Executive
   ────────────────────────────────────────────────────────────────────────── */

function HeritageK9Faq({ faqs }: { faqs: readonly Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="border-t border-[#E0DDD4]">
      {faqs.map((faq, i) => {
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
                className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:text-[#162420] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162420]"
              >
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-[0.72rem] font-medium tabular text-[#755930]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.04rem] font-medium leading-snug text-[#1A1E1D] sm:text-[1.1rem]">
                    {faq.q}
                  </span>
                </span>
                <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[#162420]">
                  <Icon name={isOpen ? "minus" : "plus"} size={16} strokeWidth={1.6} />
                </span>
              </button>
            </h3>
            {isOpen && (
              <div id={panelId} role="region" aria-labelledby={btnId} className="pb-7 pl-9 pr-6 sm:pl-11">
                <p className="max-w-2xl text-[0.97rem] leading-[1.74] text-[#444C49]">{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function K9Heritage({ patrolParagraphs, guides }: Props) {
  const showChristmas = new Date() <= new Date(christmas.showUntil);
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
  const EYEBROW_LIGHT = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#755930]";
  const EYEBROW_DARK = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162420]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A87A]";

  return (
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
      <JsonLd data={[faqJsonLd(allFaqs), breadcrumbJsonLd(k9Crumbs)]} />

      {/* 1. Deep British Pine #162420 Executive Hero + Warm Ivory Quick-Quote Card */}
      <section
        data-surface="dark"
        aria-labelledby="k9-her-hero-title"
        className="bg-[#162420] py-12 text-[#FCFBFA] lg:py-20"
      >
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#D4DCD8]">
              <li>
                <Link href="/" className={cn("transition-colors hover:text-[#FCFBFA]", FOCUS_DARK)}>
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#C5A87A]">
                K9 Security
              </li>
            </ol>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]" />
                <p className={EYEBROW_DARK}>
                  K9 Security · NASDU Member {accreditations.nasdu.membership}
                </p>
              </div>

              <h1
                id="k9-her-hero-title"
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.6rem,1.45rem+3.4vw,4.35rem)] leading-[1.06] text-balance text-[#FCFBFA]",
                )}
              >
                Discreet, authoritative commercial K9 patrol units.
              </h1>

              <p className="mt-6 max-w-xl text-pretty text-[1.05rem] leading-[1.72] text-[#D4DCD8]">
                Trained general-purpose patrol dogs worked by SIA-licensed, BS 7858 vetted handlers holding the{" "}
                {accreditations.nasdu.handlerAward}. Protecting commercial sites, construction compounds and vacant
                buildings under Guard Dogs Act 1975 compliance and 24/7 control room oversight.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-12 items-center gap-2.5 rounded-md bg-[#FCFBFA] px-6 text-[0.94rem] font-medium tabular text-[#162420] hover:bg-[#ECE9E0]",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="phone" size={15} className="text-[#162420]" />
                  Call {contact.phone.display}
                </a>
                <Link
                  href="/patrol-dogs/"
                  className={cn(
                    "inline-flex h-12 items-center gap-2 rounded-md border border-white/25 bg-[#1D2F2A] px-5 text-[0.92rem] font-medium text-[#FCFBFA] hover:border-[#C5A87A]",
                    FOCUS_DARK,
                  )}
                >
                  Patrol Dogs detail <Icon name="arrowRight" size={15} className="text-[#C5A87A]" />
                </Link>
              </div>

              <div className="mt-10 border-t border-white/15 pt-5">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#C5A87A]">
                  Sites we protect across England &amp; Scotland
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {sitesWeDeploy.map((s) => (
                    <li key={s}>
                      <a
                        href="#where-we-deploy"
                        className={cn(
                          "inline-flex rounded border border-white/20 bg-[#1D2F2A] px-3 py-1 text-[0.83rem] text-[#FCFBFA] transition-colors hover:border-[#C5A87A]",
                          FOCUS_DARK,
                        )}
                      >
                        {s}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#C5A87A] bg-[#FCFBFA] p-6 text-[#1A1E1D] sm:p-8">
                <p className={EYEBROW_LIGHT}>Free Site Risk Assessment</p>
                <h2 className={cn(SERIF, "mt-1.5 text-[1.7rem] leading-tight text-[#1A1E1D]")}>
                  Arrange a K9 site quote
                </h2>
                <p className="mt-1.5 text-[0.9rem] text-[#444C49]">
                  Name, telephone and site postcode — written quotation within 48 hours.
                </p>
                <EnquiryForm
                  variant="quick"
                  service="K9 security"
                  showShutdownDates
                  className="mt-5"
                  id="k9-her-hero-form"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Warm Ivory Credentials Strip with Brass Ticks */}
      <section aria-label="Key K9 credentials" className="border-b border-[#E0DDD4] bg-[#FCFBFA]">
        <div className={cn(WRAP, "grid grid-cols-2 lg:grid-cols-4")}>
          {[
            { value: `${pricing.dog.from} / hr`, label: "Patrol dog & NASDU L2 handler, from" },
            { value: `${pricing.guard.from} / hr`, label: "SIA static guarding support, from" },
            { value: "48 hours", label: "Tailored written quote after free visit" },
            { value: `${company.yearsProtecting} years`, label: "Protecting commercial UK sites" },
          ].map((item, i) => (
            <div
              key={item.label}
              className={cn(
                "border-[#E0DDD4] py-8",
                i % 2 === 1 ? "border-l pl-6 lg:pl-8" : "pr-6 lg:pr-8",
                i >= 2 && "border-t lg:border-t-0",
                i === 2 && "lg:border-l lg:pl-8",
              )}
            >
              <span aria-hidden="true" className="block h-[2px] w-7 bg-[#8C6D43]" />
              <p className={cn(SERIF, "mt-4 tabular text-[clamp(1.65rem,1.2rem+1.3vw,2.2rem)] leading-none text-[#1A1E1D]")}>
                {item.value}
              </p>
              <p className="mt-2 text-[0.87rem] leading-snug text-[#444C49]">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Asymmetric Editorial Showcase of K9 Patrol Dogs */}
      <section aria-labelledby="k9-her-showcase-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={EYEBROW_LIGHT}>01 · Commercial Patrol Dogs</p>
              <h2
                id="k9-her-showcase-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3.1rem)] leading-[1.08] text-[#1A1E1D]")}
              >
                Patrol. Deter. Respond.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.97rem] leading-[1.7] text-[#444C49]">
                General-purpose patrol dogs exclusively for commercial B2B sites (BS 8517-1). We do not offer domestic
                protection, search or drug detection dogs.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <article className="flex flex-col overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] lg:col-span-7">
              <div className="relative h-[260px] w-full overflow-hidden border-b border-[#E0DDD4] bg-[#EAE6DC] sm:h-[340px]">
                <Image
                  src={photos.dogUnitDusk.src}
                  alt={photos.dogUnitDusk.alt}
                  fill
                  preload
                  sizes="(min-width:1024px) 56vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: photos.dogUnitDusk.focus }}
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <p className={EYEBROW_LIGHT}>BS 8517-1 · Guard Dogs Act 1975</p>
                <h3 className={cn(SERIF, "mt-2.5 text-[1.85rem] leading-tight text-[#1A1E1D]")}>
                  Handler-led site protection
                </h3>
                <div className="mt-4 space-y-4 text-[0.96rem] leading-[1.72] text-[#444C49]">
                  {patrolParagraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-6 border-t border-[#E0DDD4] pt-6 text-[0.92rem]">
                  <Link
                    href="/patrol-dogs/"
                    className={cn(
                      "inline-flex items-center gap-2 font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 hover:decoration-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Patrol Dogs page <Icon name="arrowRight" size={15} />
                  </Link>
                  <Link
                    href="/manchester/"
                    className={cn(
                      "inline-flex items-center gap-2 font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 hover:decoration-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Greater Manchester K9 hub <Icon name="arrowRight" size={15} />
                  </Link>
                </div>
              </div>
            </article>

            <div className="flex flex-col gap-6 lg:col-span-5">
              {patrolOverview.map((item) => (
                <div
                  key={item.code}
                  className="flex-1 rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#8C6D43] bg-[#FCFBFA] p-7"
                >
                  <span className="font-mono text-[0.72rem] font-medium tabular text-[#755930]">{item.code}</span>
                  <h3 className={cn(SERIF, "mt-2.5 text-[1.45rem] leading-snug text-[#1A1E1D]")}>{item.title}</h3>
                  <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#444C49]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Boundaries, Included Scope & Flexible Deployment (Warm Ivory) */}
      <section
        id="where-we-deploy"
        aria-labelledby="k9-her-where-title"
        className="scroll-mt-20 border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-28"
      >
        <div className={WRAP}>
          <p className={EYEBROW_LIGHT}>02 · Boundaries &amp; Deployment Scope</p>
          <h2
            id="k9-her-where-title"
            className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3.1rem)] leading-[1.08] text-[#1A1E1D]")}
          >
            Sites &amp; boundaries we patrol.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {patrolWhere.map((site, i) => (
              <div
                key={site.title}
                className="flex flex-col rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] p-6"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[0.72rem] tabular text-[#755930]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-[#E0DDD4]" />
                </div>
                <h3 className={cn(SERIF, "mt-4 text-[1.35rem] leading-snug text-[#1A1E1D]")}>{site.title}</h3>
                <p className="mt-2 text-[0.91rem] leading-[1.65] text-[#444C49]">{site.body}</p>
                {site.href && (
                  <Link
                    href={site.href}
                    className={cn(
                      "mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.86rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 hover:decoration-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    {site.link} <Icon name="arrowRight" size={14} />
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 border-t border-[#E0DDD4] pt-14 lg:grid-cols-2">
            <div>
              <p className={EYEBROW_LIGHT}>What’s included</p>
              <h3 className={cn(SERIF, "mt-2.5 text-[1.85rem] text-[#1A1E1D]")}>Every shift specification</h3>
              <ol className="mt-6 border-t border-[#E0DDD4]">
                {patrolIncluded.map((item, idx) => (
                  <li key={item.title} className="grid gap-2 border-b border-[#E0DDD4] py-4 sm:grid-cols-[36px_1fr]">
                    <span className="font-mono text-[0.72rem] tabular text-[#755930]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[0.98rem] font-medium text-[#1A1E1D]">{item.title}</p>
                      <p className="mt-1 text-[0.9rem] leading-[1.64] text-[#444C49]">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <p className={EYEBROW_LIGHT}>Flexible deployment</p>
              <h3 className={cn(SERIF, "mt-2.5 text-[1.85rem] text-[#1A1E1D]")}>A dog team, deployed your way</h3>
              <ol className="mt-6 border-t border-[#E0DDD4]">
                {deployedYourWay.map((item, idx) => (
                  <li key={item.title} className="grid gap-2 border-b border-[#E0DDD4] py-4 sm:grid-cols-[36px_1fr]">
                    <span className="font-mono text-[0.72rem] tabular text-[#755930]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[0.98rem] font-medium text-[#1A1E1D]">{item.title}</p>
                      <p className="mt-1 text-[0.9rem] leading-[1.64] text-[#444C49]">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Security Dogs & Common Client Triggers (Warm Linen) */}
      <section aria-labelledby="k9-her-why-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className={EYEBROW_LIGHT}>03 · The Case for K9</p>
                <h2
                  id="k9-her-why-title"
                  className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3.05rem)] leading-[1.1] text-[#1A1E1D]")}
                >
                  Why commercial sites choose patrol dogs.
                </h2>
                <p className="mt-4 text-[0.97rem] leading-[1.7] text-[#444C49]">
                  Site managers and landlords bring in a K9 unit when a footprint is too broad, dark or exposed for
                  fixed cameras or solo guards alone.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#EAE6DC]">
                    <Image
                      src={photos.handlerStreet.src}
                      alt={photos.handlerStreet.alt}
                      fill
                      sizes="(min-width:1024px) 18vw, 45vw"
                      className="object-cover"
                      style={{ objectPosition: photos.handlerStreet.focus }}
                    />
                  </div>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#EAE6DC]">
                    <Image
                      src={photos.handlerNightBond.src}
                      alt={photos.handlerNightBond.alt}
                      fill
                      sizes="(min-width:1024px) 18vw, 45vw"
                      className="object-cover"
                      style={{ objectPosition: photos.handlerNightBond.focus }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-7 sm:p-9">
                <p className={EYEBROW_LIGHT}>Five operational advantages</p>
                <ol className="mt-4 border-t border-[#E0DDD4]">
                  {whyDogs.map((w, i) => (
                    <li key={w.title} className="grid gap-2 border-b border-[#E0DDD4] py-5 sm:grid-cols-[44px_1fr]">
                      <span className="font-mono text-[0.74rem] font-medium tabular text-[#755930]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className={cn(SERIF, "text-[1.42rem] text-[#1A1E1D]")}>{w.title}</h3>
                        <p className="mt-1.5 text-[0.94rem] leading-[1.66] text-[#444C49]">{w.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <p className={cn(EYEBROW_LIGHT, "mt-10")}>When clients call us</p>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                  {patrolWhenClientsCall.map((t) => (
                    <li key={t.title} className="rounded-md border border-[#E0DDD4] bg-[#F5F3EE] p-4">
                      <p className="text-[0.94rem] font-medium text-[#1A1E1D]">{t.title}</p>
                      <p className="mt-1.5 text-[0.87rem] leading-[1.6] text-[#444C49]">{t.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Signature Deep British Pine #162420 Governance, Standards & Dog Welfare Band */}
      <section
        data-surface="dark"
        aria-labelledby="k9-her-governance-title"
        className="bg-[#162420] py-20 text-[#FCFBFA] lg:py-28"
      >
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]" />
                <p className={EYEBROW_DARK}>04 · Governance, Standards &amp; Dog Welfare</p>
              </div>
              <h2
                id="k9-her-governance-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3.1rem)] leading-[1.08] text-[#FCFBFA]")}
              >
                Audited accreditations and responsible canine care.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.97rem] leading-[1.7] text-[#D4DCD8]">
                For {company.yearsProtecting} years, {company.legalName} (Company No. {company.companyNumber}) has
                operated audited commercial security with working dog welfare at its core.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-white/15 bg-[#1D2F2A] p-7 transition-colors hover:border-[#C5A87A] lg:col-span-6",
                FOCUS_DARK,
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-16 items-center justify-center rounded-md bg-[#FCFBFA] px-3 py-2">
                  <Image src={accreditations.sia.logo} alt="SIA ACS logo" width={101} height={122} className="h-12 w-auto" />
                </span>
                <span className="rounded border border-white/15 bg-[#162420] px-2.5 py-1 font-mono text-[0.68rem] uppercase text-[#C5A87A]">
                  Ref BOSESESC02
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-6 text-[1.5rem] text-[#FCFBFA]")}>{accreditations.sia.name}</h3>
              <p className="mt-2 text-[0.93rem] leading-[1.68] text-[#D4DCD8]">
                Independently audited status confirming our screening, supervision and operational governance meet
                Security Industry Authority standards.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.88rem] font-medium text-[#C5A87A] group-hover:text-[#FCFBFA]">
                Verify on Home Office register <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-white/15 bg-[#1D2F2A] p-7 transition-colors hover:border-[#C5A87A] lg:col-span-6",
                FOCUS_DARK,
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-16 items-center justify-center rounded-md bg-[#FCFBFA] px-3 py-2">
                  <Image src={accreditations.nasdu.logo} alt="NASDU logo" width={535} height={210} className="h-10 w-auto" />
                </span>
                <span className="rounded border border-white/15 bg-[#162420] px-2.5 py-1 font-mono text-[0.68rem] uppercase text-[#C5A87A]">
                  {accreditations.nasdu.membership} · Valid to {accreditations.nasdu.validUntil}
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-6 text-[1.5rem] text-[#FCFBFA]")}>{accreditations.nasdu.name}</h3>
              <p className="mt-2 text-[0.93rem] leading-[1.68] text-[#D4DCD8]">
                Patrol dog handlers hold the {accreditations.nasdu.handlerAward} and work strictly to BS 8517-1 and the
                Guard Dogs Act 1975.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.88rem] font-medium text-[#C5A87A] group-hover:text-[#FCFBFA]">
                View membership certificate <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            <div className="grid gap-10 rounded-lg border border-white/15 bg-[#1D2F2A] p-8 lg:col-span-12 lg:grid-cols-12 lg:items-center lg:p-10">
              <div className="lg:col-span-7">
                <p className={EYEBROW_DARK}>Working Dog Welfare &amp; Statutory Care</p>
                <h3 className={cn(SERIF, "mt-3 text-[clamp(1.7rem,1.25rem+1.4vw,2.3rem)] text-[#FCFBFA]")}>
                  Working dogs, cared for as professionals.
                </h3>
                <dl className="mt-7 grid gap-x-8 gap-y-6 border-t border-white/15 pt-7 sm:grid-cols-2">
                  {welfarePoints.map((w) => (
                    <div key={w.title}>
                      <dt className="flex items-center gap-2 text-[0.98rem] font-medium text-[#FCFBFA]">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C5A87A]" />
                        {w.title}
                      </dt>
                      <dd className="mt-1.5 text-[0.9rem] leading-[1.64] text-[#D4DCD8]">{w.body}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5 text-[0.86rem] text-[#D4DCD8]">
                  <span>BS 7858 Vetted</span>
                  <span aria-hidden="true">·</span>
                  <span>Guard Dogs Act 1975</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex rounded bg-[#FCFBFA] px-1.5 py-0.5">
                      <Image src={accreditations.ico.logo} alt="ICO registered" width={400} height={225} className="h-4 w-auto" />
                    </span>
                    ICO Registered
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-white/15 bg-[#162420]">
                  <Image
                    src={photos.kennelsSite.src}
                    alt={photos.kennelsSite.alt}
                    fill
                    sizes="(min-width:1024px) 36vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.kennelsSite.focus }}
                  />
                </div>
                <p className="mt-2.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#B0BEB8]">
                  Purpose-fitted K9 vehicle · Ventilated kennels, fresh water &amp; first aid
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Transparent Rates & Procurement Comparison (Warm Ivory) */}
      <section aria-labelledby="k9-her-rates-title" className="border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={EYEBROW_LIGHT}>05 · Transparent Rates &amp; Comparison</p>
              <h2
                id="k9-her-rates-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3.1rem)] leading-[1.08] text-[#1A1E1D]")}
              >
                Clear hourly rates, confirmed in writing.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.96rem] leading-[1.7] text-[#444C49]">{pricing.note}</p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {(["dog", "guard"] as const).map((key) => {
              const tier = pricing[key];
              return (
                <div
                  key={key}
                  className={cn(
                    "flex flex-col rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] p-8 lg:p-10",
                    key === "dog" && "border-t-2 border-t-[#8C6D43]",
                  )}
                >
                  <p className={EYEBROW_LIGHT}>{tier.subtitle}</p>
                  <h3 className={cn(SERIF, "mt-2 text-[1.75rem] text-[#1A1E1D]")}>{tier.title}</h3>
                  <div className="mt-7 flex items-baseline gap-2">
                    <span className="font-mono text-[0.72rem] uppercase text-[#4E5754]">From</span>
                    <span className={cn(SERIF, "tabular text-[2.9rem] leading-none text-[#1A1E1D]")}>{tier.from}</span>
                    <span className="font-mono text-[0.78rem] text-[#4E5754]">/ hr</span>
                  </div>
                  <p className="mt-2 text-[0.9rem] text-[#444C49]">{tier.range}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-[#E0DDD4] pt-6 text-[0.94rem] text-[#444C49]">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#8C6D43]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Procurement Comparison */}
          <div className="mt-12 rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] p-7 sm:p-9">
            <p className={EYEBROW_LIGHT}>Procurement due diligence</p>
            <h3 className={cn(SERIF, "mt-2 text-[1.75rem] text-[#1A1E1D]")}>Compare before you procure</h3>
            <div className="mt-6 divide-y divide-[#E0DDD4] border-t border-[#E0DDD4]">
              {compareRows.map((row) => (
                <div key={row.criterion} className="grid gap-4 py-5 md:grid-cols-[1fr_1.4fr_1.4fr]">
                  <p className={cn(SERIF, "text-[1.2rem] text-[#1A1E1D]")}>{row.criterion}</p>
                  <div>
                    <p className="text-[0.94rem] font-medium text-[#162420]">{row.ours.title}</p>
                    <p className="mt-1 text-[0.88rem] text-[#444C49]">{row.ours.body}</p>
                  </div>
                  <div>
                    <p className="text-[0.94rem] font-medium text-[#444C49]">{row.theirs.title}</p>
                    <p className="mt-1 text-[0.88rem] text-[#4E5754]">{row.theirs.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {showChristmas && (
            <div className="mt-10 rounded-lg border border-[#E0DDD4] border-l-2 border-l-[#8C6D43] bg-[#F5F3EE] p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="max-w-2xl">
                  <p className={EYEBROW_LIGHT}>{christmas.eyebrow} · Shutdown Cover</p>
                  <h3 className={cn(SERIF, "mt-1.5 text-[1.55rem] text-[#1A1E1D]")}>{christmas.title}</h3>
                  <p className="mt-2 text-[0.93rem] text-[#444C49]">{christmas.body}</p>
                </div>
                <a
                  href="#quote"
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-md bg-[#162420] px-5 text-[0.9rem] font-medium text-[#FCFBFA] hover:bg-[#213630]",
                    FOCUS_LIGHT,
                  )}
                >
                  Book shutdown dates <Icon name="arrowRight" size={15} />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. Brass-Accented Hairline FAQ Accordion (Warm Linen) */}
      <section aria-labelledby="k9-her-faq-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className={EYEBROW_LIGHT}>06 · Common Questions</p>
                <h2
                  id="k9-her-faq-title"
                  className={cn(SERIF, "mt-4 text-[clamp(1.9rem,1.25rem+2vw,2.75rem)] leading-[1.12] text-[#1A1E1D]")}
                >
                  K9 security, answered.
                </h2>
                <p className="mt-4 text-[0.95rem] leading-[1.7] text-[#444C49]">
                  Need immediate guidance or urgent night cover? Call our 24/7 UK control room on{" "}
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "font-medium tabular text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 hover:decoration-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    {contact.phone.display}
                  </a>
                  .
                </p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <HeritageK9Faq faqs={allFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Related Guides & Composed Ivory Consultation Block */}
      <section aria-labelledby="k9-her-guides-title" className="bg-[#FCFBFA] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={EYEBROW_LIGHT}>07 · Buyer Guides</p>
              <h2
                id="k9-her-guides-title"
                className={cn(SERIF, "mt-3 text-[clamp(1.85rem,1.25rem+1.8vw,2.6rem)] text-[#1A1E1D]")}
              >
                Related security guides
              </h2>
            </div>
            <Link
              href="/blogs/"
              className={cn(
                "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 hover:decoration-[#162420]",
                FOCUS_LIGHT,
              )}
            >
              All Blog &amp; News <Icon name="arrowRight" size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {guides.map((guide) => {
              const ph = photos[guide.cover];
              return (
                <Link
                  key={guide.slug}
                  href={`/${guide.slug}/`}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] transition-colors hover:border-[#8C6D43]",
                    FOCUS_LIGHT,
                  )}
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E0DDD4]">
                    <Image
                      src={ph.src}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 30vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: ph.focus }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#755930]">
                      {guide.category} · {guide.publishedLabel}
                    </p>
                    <h3 className={cn(SERIF, "mt-2.5 text-[1.35rem] leading-snug text-[#1A1E1D]")}>{guide.title}</h3>
                    {guide.description && (
                      <p className="mt-2 line-clamp-3 text-[0.9rem] leading-[1.64] text-[#444C49]">{guide.description}</p>
                    )}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.86rem] font-medium text-[#162420]">
                      Read guide <Icon name="arrowRight" size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Composed Ivory Consultation Block */}
          <div
            id="quote"
            className="mt-16 scroll-mt-24 rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#8C6D43] bg-[#F5F3EE] p-8 sm:p-10 lg:mt-20 lg:p-14"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className={EYEBROW_LIGHT}>Free Site Risk Assessment · 48-Hour Written Quote</p>
                <h2 className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.3rem+2.2vw,3rem)] leading-[1.08] text-[#1A1E1D]")}>
                  Put a patrol dog team on your site.
                </h2>
                <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#444C49]">
                  Leave your contact details and site postcode. We arrange a free site risk assessment visit and send a
                  clear written quotation within 48 hours.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center gap-2.5 rounded-md border border-[#CFCAC0] bg-[#FCFBFA] px-5 font-mono text-[0.94rem] font-medium tabular text-[#162420] hover:border-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="phone" size={15} className="text-[#8C6D43]" />
                    {contact.phone.display}
                  </a>
                  <a
                    href={k9Whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-2 text-[0.9rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 hover:decoration-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="whatsapp" size={16} className="text-[#15803d]" />
                    WhatsApp ({contact.mobile.display})
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <div className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-6 sm:p-8">
                  <h3 className={cn(SERIF, "text-[1.6rem] text-[#1A1E1D]")}>Request your written quote</h3>
                  <EnquiryForm
                    variant="quick"
                    service="K9 security"
                    showShutdownDates
                    className="mt-5"
                    id="k9-her-closing-form"
                  />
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
   Main K9View Switcher
   ────────────────────────────────────────────────────────────────────────── */

export function K9View(props: Props) {
  const { theme } = useSiteTheme();

  switch (theme) {
    case "2":
      return <K9Minimal {...props} />;
    case "3":
      return <K9Corporate {...props} />;
    case "4":
      return <K9Swiss {...props} />;
    case "5":
      return <K9Heritage {...props} />;
    default:
      return <K9Classic {...props} />;
  }
}
