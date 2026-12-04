"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import {
  accreditations,
  christmas,
  compareRows,
  contact,
  freeCheck,
  pricing,
  processSteps,
  welfarePoints,
  whatsappLink,
} from "@/content/site";
import { photos } from "@/content/media";
import type { Faq } from "@/content/services";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { ServiceThemeViewProps } from "./ServiceView";

const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
const LABEL = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#5C5C5C]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]";

const SHIFT_RECORD = [
  ["Patrol", "Every area patrolled on an agreed route and timetable"],
  ["Check", "Escape routes, fire doors, extinguishers and call points"],
  ["Log", "Time-stamped records for your fire risk assessment and insurer"],
  ["Alarm", "Raise the alarm, call the fire service and help people out"],
  ["Support", "Control room on hand around the clock, every shift"],
] as const;

function MinimalServiceFaq({ faqs }: { faqs: readonly Faq[] }) {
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
                className={cn(
                  "flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-150 hover:text-[#000000]",
                  FOCUS,
                )}
              >
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.04rem] font-medium leading-snug text-[#171717] sm:text-[1.1rem]">
                    {faq.q}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center font-mono text-lg leading-none text-[#4A4A4A]"
                >
                  {isOpen ? "−" : "+"}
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

export function MinimalServiceView({
  service: s,
  crumbs,
  formService,
  related,
  guides,
  showChristmasBanner,
}: ServiceThemeViewProps) {
  const isDogs = s.group === "dogs";
  const heroPhoto = photos[s.image];
  const altPhoto = photos[s.imageAlt ?? s.image];
  const allCrumbs = [{ name: "Home", path: "/" }, ...crumbs];
  const pricingOrder: ("guard" | "dog")[] =
    s.pricing === "both" ? (isDogs ? ["dog", "guard"] : ["guard", "dog"]) : s.pricing ? [s.pricing] : [];

  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
      <JsonLd data={[faqJsonLd(s.faqs), breadcrumbJsonLd(allCrumbs)]} />

      {/* ── 1. Literary Editorial Header & Framed Hero Spread ── */}
      <section aria-labelledby="minimal-svc-hero-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] pb-16 pt-10 lg:pb-24 lg:pt-14">
        <div className={WRAP}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#5C5C5C]">
              {allCrumbs.map((crumb, i) => (
                <li key={crumb.path} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {i < allCrumbs.length - 1 ? (
                    <Link href={crumb.path} className={cn("transition-colors hover:text-[#171717]", FOCUS)}>
                      {crumb.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-[#171717]">
                      {crumb.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* Editorial Masthead */}
          <div className="mt-8 grid gap-8 border-b border-[#E6E4DE] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className={LABEL}>{s.eyebrow}</p>
              <h1
                id="minimal-svc-hero-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2.5rem,1.5rem+3.4vw,4.45rem)] leading-[1.06] text-balance text-[#171717]",
                )}
              >
                {s.title}
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-[1.06rem] leading-[1.72] text-[#4A4A4A] md:text-[1.12rem]">
                {s.intro}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <a
                href="#quote"
                data-surface="dark"
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#171717] px-6 text-[0.94rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                  FOCUS,
                )}
              >
                Get a quote
                <Icon name="arrowRight" size={16} strokeWidth={1.75} />
              </a>
              <a
                href={contact.phone.href}
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#D6D3CB] bg-[#FFFFFF] px-5 text-[0.94rem] font-medium tabular text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F3F1EC]",
                  FOCUS,
                )}
              >
                <Icon name="phone" size={15} className="text-[#4A4A4A]" />
                {contact.phone.display}
              </a>
            </div>
          </div>

          {s.deployChips && s.deployChips.length > 0 && (
            <div className="border-b border-[#E6E4DE] py-5">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                <span className={LABEL}>Sites covered</span>
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {s.deployChips.map((chip) => (
                    <li key={chip}>
                      <a
                        href="#where-we-deploy"
                        className={cn(
                          "text-[0.88rem] text-[#4A4A4A] underline decoration-[#D6D3CB] underline-offset-4 transition-colors hover:text-[#171717] hover:decoration-[#171717]",
                          FOCUS,
                        )}
                      >
                        {chip}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Wide Editorial Photograph + Refined Compact Quote Card */}
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <figure>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC]">
                  <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 58vw, 100vw"
                    className="object-cover [filter:saturate(0.86)_contrast(1.03)]"
                    style={{ objectPosition: heroPhoto.focus }}
                  />
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.7rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                  <span>{s.shortTitle} · Field deployment</span>
                  <span>SIA Approved Contractor · NASDU {accreditations.nasdu.membership}</span>
                </figcaption>
              </figure>

              {/* Editorial Key Assurances below image to maintain serene visual balance */}
              <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E6E4DE] pt-7 sm:grid-cols-3">
                <div>
                  <dt className={LABEL}>Site Assessment</dt>
                  <dd className="mt-2 text-[0.94rem] leading-relaxed text-[#4A4A4A]">
                    Free on-site risk visit and tailored written quote within 48 hours.
                  </dd>
                </div>
                <div>
                  <dt className={LABEL}>Vetting &amp; Licensing</dt>
                  <dd className="mt-2 text-[0.94rem] leading-relaxed text-[#4A4A4A]">
                    BS 7858 screened, SIA-licensed officers and NASDU Level 2 handlers.
                  </dd>
                </div>
                <div>
                  <dt className={LABEL}>Control Room</dt>
                  <dd className="mt-2 text-[0.94rem] leading-relaxed text-[#4A4A4A]">
                    24/7 UK operational oversight, patrol logs and rapid escalation.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-6 sm:p-8">
                <div className="flex items-start justify-between gap-3 border-b border-[#E6E4DE] pb-5">
                  <div>
                    <h2 className={cn(SERIF, "text-[1.7rem] leading-tight text-[#171717]")}>Get a free quote</h2>
                    <p className="mt-1.5 text-[0.9rem] text-[#4A4A4A]">
                      Name, number and site postcode. We will call you back.
                    </p>
                  </div>
                  <span className="shrink-0 rounded border border-[#E6E4DE] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                    24/7 desk
                  </span>
                </div>
                <EnquiryForm
                  variant="quick"
                  service={formService}
                  showShutdownDates={s.showChristmas}
                  className="mt-6"
                  id="hero-form"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Quiet Hairline Accreditations Ledger ── */}
      <section aria-label="Accreditations and standards" className="border-b border-[#E6E4DE] bg-[#FFFFFF]">
        <div className={WRAP}>
          <ul className="grid grid-cols-1 divide-y divide-[#E6E4DE] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <li className="py-6 sm:pr-6 lg:py-7">
              <a
                href={accreditations.sia.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn("group flex items-center gap-4", FOCUS)}
              >
                <span className="flex h-11 w-10 shrink-0 items-center justify-center rounded border border-[#E6E4DE] bg-[#FAF9F6] p-1">
                  <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-8 w-auto" />
                </span>
                <span>
                  <span className="block text-[0.92rem] font-medium text-[#171717] group-hover:underline">
                    SIA Approved Contractor
                  </span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                    Verify on Home Office register ↗
                  </span>
                </span>
              </a>
            </li>
            <li className="py-6 sm:border-l sm:border-[#E6E4DE] sm:pl-6 lg:py-7 lg:px-6">
              <a
                href={accreditations.nasdu.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn("group flex items-center gap-4", FOCUS)}
              >
                <span className="flex h-11 w-14 shrink-0 items-center justify-center rounded border border-[#E6E4DE] bg-[#FAF9F6] px-1">
                  <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-auto w-full" />
                </span>
                <span>
                  <span className="block text-[0.92rem] font-medium text-[#171717] group-hover:underline">
                    NASDU Member {accreditations.nasdu.membership}
                  </span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                    Level 2 Award handlers · cert ↗
                  </span>
                </span>
              </a>
            </li>
            <li className="py-6 sm:border-t sm:border-[#E6E4DE] sm:pr-6 lg:border-t-0 lg:px-6 lg:py-7">
              <Link href="/get-a-quote/" className={cn("group flex items-center gap-4", FOCUS)}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-[#E6E4DE] bg-[#FAF9F6] text-[#171717]">
                  <Icon name="doc" size={18} />
                </span>
                <span>
                  <span className="block text-[0.92rem] font-medium text-[#171717] group-hover:underline">
                    Free site risk assessment check
                  </span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                    We visit · quote within 48 hours
                  </span>
                </span>
              </Link>
            </li>
            <li className="py-6 sm:border-l sm:border-t sm:border-[#E6E4DE] sm:pl-6 lg:border-t-0 lg:py-7 lg:pl-6">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-[#E6E4DE] bg-[#FAF9F6] text-[#171717]">
                  <Icon name="shield" size={18} />
                </span>
                <span>
                  <span className="block text-[0.92rem] font-medium text-[#171717]">BS 7858 vetted, SIA licensed</span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                    24/7 UK control room oversight
                  </span>
                </span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* ── 3. Christmas 2026 Editorial Notice ── */}
      {showChristmasBanner && (
        <section aria-labelledby="minimal-xmas-title" className="border-b border-[#E6E4DE] bg-[#F3F1EC] py-14 lg:py-16">
          <div className={WRAP}>
            <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className={LABEL}>{christmas.eyebrow} · Shutdown Cover</p>
                  <h2
                    id="minimal-xmas-title"
                    className={cn(SERIF, "mt-2.5 text-[clamp(1.65rem,1.2rem+1.4vw,2.3rem)] leading-[1.12] text-[#171717]")}
                  >
                    {christmas.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-[0.96rem] leading-[1.68] text-[#4A4A4A]">{christmas.body}</p>
                  <ul className="mt-6 grid gap-5 border-t border-[#E6E4DE] pt-6 sm:grid-cols-3">
                    {christmas.dates.map((d) => (
                      <li key={d.title}>
                        <span className="block text-[0.88rem] font-medium text-[#171717]">{d.title}</span>
                        <span className="mt-1 block text-[0.84rem] leading-snug text-[#4A4A4A]">{d.body}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[0.82rem] text-[#5C5C5C]">{christmas.footnote}</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                  <a
                    href="#quote"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#171717] px-6 text-[0.92rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                      FOCUS,
                    )}
                  >
                    Book shutdown dates <Icon name="arrowRight" size={15} />
                  </a>
                  <Link
                    href="/christmas-security-dog-cover/"
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]",
                      FOCUS,
                    )}
                  >
                    Christmas cover guide <Icon name="arrowRight" size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 4. How We Protect It (Single-Column Prose + Framed Photo & Where Ledger) ── */}
      <section aria-labelledby="protect-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-28">
        <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12 lg:gap-16")}>
          <div className="lg:col-span-7">
            <p className={LABEL}>{s.shortTitle} · Operational Brief</p>
            <h2
              id="protect-title"
              className={cn(
                SERIF,
                "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#171717]",
              )}
            >
              {s.protect.heading}
            </h2>
            <div className="mt-8 max-w-2xl space-y-5 text-[1.04rem] leading-[1.76] text-[#4A4A4A]">
              {s.protect.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>

            {s.pricingBanner && (
              <div className="mt-10 border-l-2 border-[#171717] bg-[#FFFFFF] px-6 py-6 shadow-[inset_0_0_0_1px_#E6E4DE]">
                <p className={cn(SERIF, "text-[1.55rem] leading-snug text-[#171717]")}>{s.pricingBanner.title}</p>
                <p className="mt-2.5 text-[0.95rem] leading-[1.68] text-[#4A4A4A]">
                  {s.pricingBanner.body} Need urgent cover tonight? Call our 24/7 control room on{" "}
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "font-medium tabular text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]",
                      FOCUS,
                    )}
                  >
                    {contact.phone.display}
                  </a>
                  .
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <figure>
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC]">
                  <Image
                    src={altPhoto.src}
                    alt={altPhoto.alt}
                    fill
                    sizes="(min-width:1024px) 38vw, 100vw"
                    className="object-cover [filter:saturate(0.86)_contrast(1.03)]"
                    style={{ objectPosition: altPhoto.focus }}
                  />
                </div>
              </figure>

              <div id={s.whereDetailed ? undefined : "where-we-deploy"} className="mt-9 scroll-mt-28">
                <h3 className={LABEL}>Where we deploy</h3>
                <ul className="mt-4 divide-y divide-[#E6E4DE] border-y border-[#E6E4DE]">
                  {s.where.map((place, i) => (
                    <li key={place} className="flex items-baseline gap-4 py-3 text-[0.94rem] text-[#171717]">
                      <span className="font-mono text-[0.7rem] tabular text-[#5C5C5C]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{place}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Where We Deploy Detailed (2-Column Horizontal Hairline Ledger) ── */}
      {s.whereDetailed && (
        <section
          id="where-we-deploy"
          aria-labelledby="where-title"
          className="scroll-mt-24 border-b border-[#E6E4DE] bg-[#FFFFFF] py-20 lg:py-28"
        >
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className={LABEL}>Where we deploy</p>
                <h2
                  id="where-title"
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#171717]",
                  )}
                >
                  {s.whereDetailed.heading}
                </h2>
              </div>
              {s.whereDetailed.intro && (
                <div className="lg:col-span-5">
                  <p className="text-[0.98rem] leading-[1.7] text-[#4A4A4A]">{s.whereDetailed.intro}</p>
                </div>
              )}
            </div>

            <ol className="mt-14 grid gap-x-12 border-t border-[#E6E4DE] md:grid-cols-2">
              {s.whereDetailed.items.map((item, i) => (
                <li key={item.title} className="flex items-baseline gap-5 border-b border-[#E6E4DE] py-7">
                  <span className="font-mono text-[0.74rem] tabular text-[#5C5C5C]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className={cn(SERIF, "text-[1.42rem] leading-snug text-[#171717]")}>{item.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-[1.68] text-[#4A4A4A]">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── 6. Flat Side-by-Side White Specification Sheets for Pricing ── */}
      {s.pricing && (
        <section aria-labelledby="minimal-pricing-title" className="border-b border-[#E6E4DE] bg-[#F3F1EC] py-20 lg:py-28">
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className={LABEL}>Transparent rates · No hidden fees</p>
                <h2
                  id="minimal-pricing-title"
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#171717]",
                  )}
                >
                  {isDogs ? "Patrol dog teams from £18.00 an hour" : "Hire a security guard from £17.90 an hour"}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.98rem] leading-[1.7] text-[#4A4A4A]">{pricing.note}</p>
              </div>
            </div>

            <div className={cn("mt-14 grid gap-6", pricingOrder.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-2")}>
              {pricingOrder.map((key) => {
                const tier = pricing[key];
                return (
                  <div
                    key={key}
                    className="flex flex-col rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 lg:p-10"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-[#E6E4DE] pb-5">
                      <div>
                        <p className={LABEL}>{tier.subtitle}</p>
                        <h3 className={cn(SERIF, "mt-2 text-[1.75rem] leading-tight text-[#171717]")}>{tier.title}</h3>
                      </div>
                      <span className="rounded border border-[#E6E4DE] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#4A4A4A]">
                        {key === "dog" ? "NASDU L2 K9" : "SIA licensed"}
                      </span>
                    </div>

                    <div className="mt-7 flex items-baseline gap-2">
                      <span className={LABEL}>From</span>
                      <span className={cn(SERIF, "tabular text-[2.95rem] leading-none text-[#171717]")}>{tier.from}</span>
                      <span className="font-mono text-[0.8rem] text-[#5C5C5C]">/ hr</span>
                    </div>
                    <p className="mt-2 text-[0.92rem] text-[#4A4A4A]">{tier.range}</p>

                    <ul className="mt-7 divide-y divide-[#E6E4DE] border-y border-[#E6E4DE] text-[0.95rem] text-[#4A4A4A]">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 py-3.5">
                          <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#171717]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                      <Link
                        href={tier.href}
                        className={cn(
                          "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]",
                          FOCUS,
                        )}
                      >
                        {tier.linkLabel} <Icon name="arrowRight" size={15} />
                      </Link>
                      <a
                        href="#quote"
                        className={cn(
                          "inline-flex h-10 items-center justify-center rounded-md border border-[#D6D3CB] px-4 text-[0.88rem] font-medium text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#FAF9F6]",
                          FOCUS,
                        )}
                      >
                        Request quote
                      </a>
                    </div>
                  </div>
                );
              })}

              {/* When only 1 pricing tier is displayed, place the Free Site Check sheet directly beside it */}
              {pricingOrder.length === 1 && (
                <div className="flex flex-col rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 lg:p-10">
                  <div className="border-b border-[#E6E4DE] pb-5">
                    <p className={LABEL}>Free · No obligation</p>
                    <h3 className={cn(SERIF, "mt-2 text-[1.75rem] leading-tight text-[#171717]")}>
                      {freeCheck.title}
                    </h3>
                  </div>
                  <p className="mt-5 text-[0.96rem] leading-[1.68] text-[#4A4A4A]">{freeCheck.body}</p>
                  <ol className="mt-6 divide-y divide-[#E6E4DE] border-y border-[#E6E4DE]">
                    {freeCheck.steps.map((step, i) => (
                      <li key={step.title} className="grid grid-cols-[28px_1fr] gap-3 py-4">
                        <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>
                          <span className="block font-medium text-[#171717]">{step.title}</span>
                          <span className="mt-0.5 block text-[0.9rem] text-[#4A4A4A]">{step.body}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-auto flex flex-wrap gap-3 pt-8">
                    <a
                      href="#quote"
                      data-surface="dark"
                      className={cn(
                        "inline-flex h-11 items-center gap-2 rounded-md bg-[#171717] px-5 text-[0.9rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                        FOCUS,
                      )}
                    >
                      Book my free check <Icon name="arrowRight" size={15} />
                    </a>
                    <a
                      href={contact.phone.href}
                      className={cn(
                        "inline-flex h-11 items-center gap-2 rounded-md border border-[#D6D3CB] px-4 text-[0.9rem] font-medium tabular text-[#171717] transition-colors hover:border-[#171717]",
                        FOCUS,
                      )}
                    >
                      <Icon name="phone" size={15} className="text-[#4A4A4A]" /> {contact.phone.display}
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* When both pricing tiers are shown, place the Free Site Check sheet cleanly below as a flat horizontal specification sheet */}
            {pricingOrder.length === 2 && (
              <div className="mt-6 rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 lg:p-10">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className={LABEL}>Free · No obligation</p>
                    <h3 className={cn(SERIF, "mt-2 text-[1.65rem] leading-tight text-[#171717]")}>
                      {freeCheck.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-[#4A4A4A]">{freeCheck.body}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="#quote"
                      data-surface="dark"
                      className={cn(
                        "inline-flex h-11 shrink-0 items-center gap-2 rounded-md bg-[#171717] px-5 text-[0.9rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                        FOCUS,
                      )}
                    >
                      Book my free check <Icon name="arrowRight" size={15} />
                    </a>
                    <a
                      href={contact.phone.href}
                      className={cn(
                        "inline-flex h-11 shrink-0 items-center gap-2 rounded-md border border-[#D6D3CB] px-4 text-[0.9rem] font-medium tabular text-[#171717] transition-colors hover:border-[#171717]",
                        FOCUS,
                      )}
                    >
                      <Icon name="phone" size={15} className="text-[#4A4A4A]" /> {contact.phone.display}
                    </a>
                  </div>
                </div>
                <ol className="mt-8 grid gap-6 border-t border-[#E6E4DE] pt-7 sm:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-[#E6E4DE]">
                  {freeCheck.steps.map((step, i) => (
                    <li key={step.title} className={cn(i > 0 && "lg:pl-8", i < 2 && "lg:pr-8")}>
                      <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-2 font-medium text-[#171717]">{step.title}</p>
                      <p className="mt-1 text-[0.9rem] leading-relaxed text-[#4A4A4A]">{step.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── 7. What's Included (Single/2-Column Hairline Ledger) ── */}
      <section aria-labelledby="included-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-28">
        <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12")}>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className={LABEL}>Scope of service</p>
              <h2
                id="included-title"
                className={cn(
                  SERIF,
                  "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3rem)] leading-[1.1] text-balance text-[#171717]",
                )}
              >
                What&apos;s included
              </h2>
              <p className="mt-4 text-[0.96rem] leading-[1.7] text-[#4A4A4A]">
                Written site assignment instructions, logged shift handovers and direct 24/7 UK control room backing as
                standard.
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ol className="grid gap-x-10 border-t border-[#E6E4DE] sm:grid-cols-2">
              {s.included.map((item, i) => (
                <li key={item.title} className="border-b border-[#E6E4DE] py-7">
                  <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={cn(SERIF, "mt-2.5 text-[1.45rem] leading-snug text-[#171717]")}>{item.title}</h3>
                  <p className="mt-2.5 text-[0.95rem] leading-[1.68] text-[#4A4A4A]">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── 8. Extra Section (Retail Guarding on static-site-security) ── */}
      {s.extra && (
        <section aria-labelledby="extra-title" className="border-b border-[#E6E4DE] bg-[#FFFFFF] py-20 lg:py-28">
          <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12 lg:items-center")}>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC]">
                <Image
                  src={photos.handlerNight.src}
                  alt={photos.handlerNight.alt}
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover [filter:saturate(0.86)_contrast(1.03)]"
                  style={{ objectPosition: photos.handlerNight.focus }}
                />
              </div>
            </div>
            <div className="lg:col-span-7 lg:pl-4">
              <p className={LABEL}>Shops, shopping centres &amp; retail parks</p>
              <h2
                id="extra-title"
                className={cn(
                  SERIF,
                  "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-[#171717]",
                )}
              >
                {s.extra.heading}
              </h2>
              <p className="mt-5 text-[1.06rem] leading-[1.7] text-[#171717]">{s.extra.intro}</p>
              <p className="mt-4 text-[0.98rem] leading-[1.72] text-[#4A4A4A]">{s.extra.body}</p>

              <ul className="mt-8 grid gap-x-8 border-t border-[#E6E4DE] sm:grid-cols-2">
                {s.extra.items.map((item) => (
                  <li key={item.title} className="border-b border-[#E6E4DE] py-5">
                    <span className="flex items-center gap-2.5 text-[0.98rem] font-medium text-[#171717]">
                      <Icon name="check" size={16} className="shrink-0 text-[#171717]" />
                      {item.title}
                    </span>
                    <span className="mt-1.5 block text-[0.92rem] leading-[1.64] text-[#4A4A4A]">{item.body}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/get-a-quote/"
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-12 items-center gap-2.5 rounded-md bg-[#171717] px-6 text-[0.94rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                    FOCUS,
                  )}
                >
                  {s.extra.cta} <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 9. Why It Works (2-Column Horizontal Hairline Ledger) ── */}
      {s.why && (
        <section aria-labelledby="why-title" className="border-b border-[#E6E4DE] bg-[#F3F1EC] py-20 lg:py-28">
          <div className={WRAP}>
            <div className="max-w-2xl">
              <p className={LABEL}>Why it works</p>
              <h2
                id="why-title"
                className={cn(
                  SERIF,
                  "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#171717]",
                )}
              >
                {s.why.heading}
              </h2>
            </div>

            <ol className="mt-14 grid gap-x-12 border-t border-[#D6D3CB] md:grid-cols-2">
              {s.why.items.map((item, i) => (
                <li key={item.title} className="flex items-baseline gap-5 border-b border-[#D6D3CB] py-7">
                  <span className="font-mono text-[0.74rem] tabular text-[#5C5C5C]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className={cn(SERIF, "text-[1.45rem] leading-snug text-[#171717]")}>{item.title}</h3>
                    <p className="mt-2.5 text-[0.95rem] leading-[1.68] text-[#4A4A4A]">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── 10. Step by Step (Horizontal 4-Column Editorial Strip — NO vertical timeline!) ── */}
      {s.steps && (
        <section aria-labelledby="steps-title" className="border-b border-[#E6E4DE] bg-[#FFFFFF] py-20 lg:py-28">
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className={LABEL}>Step by step</p>
                <h2
                  id="steps-title"
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#171717]",
                  )}
                >
                  {s.steps.heading}
                </h2>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <a
                  href="#quote"
                  className={cn(
                    "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]",
                    FOCUS,
                  )}
                >
                  Arrange your free site risk assessment <Icon name="arrowRight" size={15} />
                </a>
              </div>
            </div>

            <ol className="mt-14 grid gap-8 border-y border-[#E6E4DE] py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E6E4DE]">
              {s.steps.items.map((step, i) => (
                <li
                  key={step.title}
                  className={cn(
                    "flex flex-col",
                    i > 0 && "lg:pl-8",
                    i < s.steps!.items.length - 1 && "lg:pr-8",
                  )}
                >
                  <span className="font-mono text-[0.74rem] tabular text-[#5C5C5C]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={cn(SERIF, "mt-3 text-[1.45rem] leading-snug text-[#171717]")}>{step.title}</h3>
                  <p className="mt-3 text-[0.93rem] leading-[1.68] text-[#4A4A4A]">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── 11. When Clients Call (Editorial Split Ledger) ── */}
      {s.whenClientsCall && (
        <section aria-labelledby="when-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-28">
          <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12")}>
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className={LABEL}>Common requests</p>
                <h2
                  id="when-title"
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3rem)] leading-[1.1] text-[#171717]",
                  )}
                >
                  When clients call us
                </h2>
                <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#4A4A4A]">{s.whenClientsCall.intro}</p>
                <div className="mt-8 relative aspect-[4/3] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC]">
                  <Image
                    src={photos[isDogs ? "dogUnitAudi" : "handlerStreet"].src}
                    alt={photos[isDogs ? "dogUnitAudi" : "handlerStreet"].alt}
                    fill
                    sizes="(min-width:1024px) 38vw, 100vw"
                    className="object-cover [filter:saturate(0.86)_contrast(1.03)]"
                    style={{ objectPosition: photos[isDogs ? "dogUnitAudi" : "handlerStreet"].focus }}
                  />
                </div>
                <div className="mt-7">
                  <a
                    href="#quote"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md bg-[#171717] px-5 text-[0.92rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                      FOCUS,
                    )}
                  >
                    Get a free quote <Icon name="arrowRight" size={15} />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="border-t border-[#E6E4DE]">
                {s.whenClientsCall.items.map((item, i) => (
                  <li
                    key={item.title}
                    className="grid gap-3 border-b border-[#E6E4DE] py-7 sm:grid-cols-[40px_1fr]"
                  >
                    <span className="font-mono text-[0.74rem] tabular text-[#5C5C5C]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className={cn(SERIF, "text-[1.42rem] leading-snug text-[#171717]")}>{item.title}</h3>
                      <p className="mt-2 text-[0.95rem] leading-[1.68] text-[#4A4A4A]">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ── 12. Assurance / Standards (patrol-dogs) ── */}
      {s.assurance && (
        <section aria-labelledby="assurance-title" className="border-b border-[#E6E4DE] bg-[#FFFFFF] py-20 lg:py-28">
          <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12 lg:items-start")}>
            <div className="lg:col-span-5">
              <p className={LABEL}>Standards</p>
              <h2
                id="assurance-title"
                className={cn(
                  SERIF,
                  "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3rem)] leading-[1.1] text-[#171717]",
                )}
              >
                {s.assurance.heading}
              </h2>
              <div className="mt-6 space-y-4 text-[0.98rem] leading-[1.72] text-[#4A4A4A]">
                {s.assurance.paragraphs.map((p) => (
                  <p key={p.slice(0, 30)}>{p}</p>
                ))}
              </div>
              <div className="mt-7">
                <Link
                  href="/k9-security/"
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-md border border-[#D6D3CB] px-5 text-[0.92rem] font-medium text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#FAF9F6]",
                    FOCUS,
                  )}
                >
                  How our K9 units work <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="grid gap-x-10 border-t border-[#E6E4DE] sm:grid-cols-2">
                {s.assurance.items.map((item, i) => (
                  <li key={item.title} className="border-b border-[#E6E4DE] py-7">
                    <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className={cn(SERIF, "mt-2.5 text-[1.4rem] leading-snug text-[#171717]")}>{item.title}</h3>
                    <p className="mt-2 text-[0.94rem] leading-[1.68] text-[#4A4A4A]">{item.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* ── 13. K9 Dog Upsell ── */}
      {s.showDogUpsell && (
        <section aria-labelledby="upsell-title" className="border-b border-[#E6E4DE] bg-[#F3F1EC] py-20 lg:py-24">
          <div className={cn(WRAP, "grid gap-10 lg:grid-cols-12 lg:items-center")}>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#FFFFFF]">
                <Image
                  src={photos.handlerStreet.src}
                  alt={photos.handlerStreet.alt}
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover [filter:saturate(0.86)_contrast(1.03)]"
                  style={{ objectPosition: photos.handlerStreet.focus }}
                />
              </div>
            </div>
            <div className="lg:col-span-7 lg:pl-6">
              <p className={LABEL}>K9 support</p>
              <h2
                id="upsell-title"
                className={cn(SERIF, "mt-3 text-[clamp(1.9rem,1.25rem+2vw,2.9rem)] leading-[1.1] text-[#171717]")}
              >
                Add a dog team
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.72] text-[#4A4A4A]">
                For large, isolated or high-risk sites, a K9 patrol unit can support intrusion detection and help deter
                unauthorised access, especially overnight and at weekends.
              </p>
              <p className="mt-3 max-w-xl text-[0.98rem] leading-[1.72] text-[#4A4A4A]">
                Dog teams can work on their own or alongside your officers, under the same account manager and control
                room.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/k9-security/"
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-md bg-[#171717] px-5 text-[0.92rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                    FOCUS,
                  )}
                >
                  K9 security <Icon name="arrowRight" size={15} />
                </Link>
                <Link
                  href="/patrol-dogs/"
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-md border border-[#D6D3CB] bg-[#FFFFFF] px-5 text-[0.92rem] font-medium text-[#171717] transition-colors hover:border-[#171717]",
                    FOCUS,
                  )}
                >
                  Patrol dogs from {pricing.dog.from}/hr <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 14. 24/7 Control Room Block (waking-watch & fire-marshals) ── */}
      {s.showControlRoom && (
        <section aria-labelledby="control-title" className="border-b border-[#E6E4DE] bg-[#FFFFFF] py-20 lg:py-28">
          <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12 lg:items-center")}>
            <div className="lg:col-span-5">
              <p className={LABEL}>Round-the-clock support</p>
              <h2
                id="control-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.25rem+2vw,3rem)] leading-[1.1] text-[#171717]")}
              >
                Backed by a 24/7 control room
              </h2>
              <p className="mt-5 text-[0.98rem] leading-[1.72] text-[#4A4A4A]">
                Every patrol and check is logged, and our control room is available around the clock if something goes
                wrong at 2am.
              </p>
              <p className="mt-3.5 text-[0.98rem] leading-[1.72] text-[#4A4A4A]">
                Officers can also keep the building secure while they patrol, so one team covers both fire safety and
                security.
              </p>
              <div className="mt-8">
                <a
                  href={contact.phone.href}
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-12 items-center gap-2.5 rounded-md bg-[#171717] px-6 text-[0.94rem] font-medium tabular text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                    FOCUS,
                  )}
                >
                  <Icon name="phone" size={16} /> Call {contact.phone.display}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                aria-label="How shift activity is recorded"
                className="rounded-lg border border-[#E6E4DE] bg-[#FAF9F6] p-7 sm:p-9"
              >
                <div className="flex items-center justify-between border-b border-[#E6E4DE] pb-4 font-mono text-[0.72rem] uppercase tracking-[0.1em]">
                  <span className="text-[#5C5C5C]">Shift record ledger</span>
                  <span className="flex items-center gap-2 text-[#171717]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#171717]" aria-hidden="true" /> 24/7 monitored
                  </span>
                </div>
                <ul className="divide-y divide-[#E6E4DE]">
                  {SHIFT_RECORD.map(([k, v]) => (
                    <li key={k} className="grid grid-cols-[96px_1fr] gap-4 py-4 text-[0.94rem]">
                      <span className="font-mono text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#171717]">
                        {k}
                      </span>
                      <span className="leading-relaxed text-[#4A4A4A]">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 15. Working Dog Welfare (patrol-dogs) ── */}
      {s.showWelfare && (
        <section aria-labelledby="welfare-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-28">
          <div className={WRAP}>
            <div className="grid gap-10 rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 lg:grid-cols-12 lg:items-center lg:p-12">
              <div className="lg:col-span-7">
                <p className={LABEL}>Responsible K9 operations</p>
                <h2
                  id="welfare-title"
                  className={cn(SERIF, "mt-3 text-[clamp(1.85rem,1.25rem+1.8vw,2.75rem)] leading-[1.12] text-[#171717]")}
                >
                  Working dogs, treated as professionals
                </h2>
                <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.7] text-[#4A4A4A]">
                  Every Pristine FM deployment follows strict welfare and legal standards. Our dogs are cared for by
                  dedicated handlers and operate from purpose-fitted K9 vehicles across every shift.
                </p>
                <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-[#E6E4DE] pt-7 sm:grid-cols-2">
                  {welfarePoints.map((w) => (
                    <div key={w.title}>
                      <dt className={cn(SERIF, "text-[1.28rem] leading-snug text-[#171717]")}>{w.title}</dt>
                      <dd className="mt-1.5 text-[0.92rem] leading-[1.64] text-[#4A4A4A]">{w.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-5">
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC]">
                    <Image
                      src={photos.kennels.src}
                      alt={photos.kennels.alt}
                      fill
                      sizes="(min-width:1024px) 36vw, 100vw"
                      className="object-cover [filter:saturate(0.86)_contrast(1.03)]"
                      style={{ objectPosition: photos.kennels.focus }}
                    />
                  </div>
                  <figcaption className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                    Purpose-fitted K9 vehicle · Ventilated kennels, water &amp; first aid
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 16. Compare Before You Procure (Flat White Specification Sheet) ── */}
      {s.showCompare && (
        <section aria-labelledby="compare-title" className="border-b border-[#E6E4DE] bg-[#F3F1EC] py-20 lg:py-28">
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className={LABEL}>Procurement due diligence</p>
                <h2
                  id="compare-title"
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-[#171717]",
                  )}
                >
                  Compare before you procure
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.96rem] leading-[1.7] text-[#4A4A4A]">
                  Many security brokers win contracts on a headline rate and then cut corners on vetting, supervision
                  and kit. Compare how our standards protect your site and your audit trail.
                </p>
              </div>
            </div>

            <div className="mt-12 overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#FFFFFF]">
              <div className="hidden grid-cols-[1fr_1.4fr_1.4fr] border-b border-[#E6E4DE] bg-[#FAF9F6] px-7 py-4 font-mono text-[0.72rem] uppercase tracking-[0.1em] md:grid">
                <div className="text-[#5C5C5C]">Criteria</div>
                <div className="pl-8 text-[#171717]">Pristine FM standard</div>
                <div className="pl-8 text-[#5C5C5C]">Low-cost agency or broker</div>
              </div>
              <div className="divide-y divide-[#E6E4DE]">
                {compareRows.map((row) => (
                  <div
                    key={row.criterion}
                    className="grid px-7 md:grid-cols-[1fr_1.4fr_1.4fr] md:divide-x md:divide-[#E6E4DE]"
                  >
                    <div className={cn(SERIF, "pb-2 pt-7 text-[1.35rem] leading-snug text-[#171717] md:py-7 md:pr-6")}>
                      {row.criterion}
                    </div>
                    <div className="flex gap-3.5 py-4 md:px-8 md:py-7">
                      <span
                        data-surface="dark"
                        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#171717] text-[#FFFFFF]"
                      >
                        <Icon name="check" size={14} strokeWidth={2.4} />
                      </span>
                      <span>
                        <span className="block font-medium text-[#171717]">{row.ours.title}</span>
                        <span className="mt-1 block text-[0.93rem] leading-relaxed text-[#4A4A4A]">
                          {row.ours.body}
                        </span>
                      </span>
                    </div>
                    <div className="flex gap-3.5 pb-7 pt-2 md:py-7 md:pl-8">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[#D6D3CB] text-[#5C5C5C]">
                        <Icon name="close" size={12} strokeWidth={2.2} />
                      </span>
                      <span>
                        <span className="block font-medium text-[#4A4A4A]">{row.theirs.title}</span>
                        <span className="mt-1 block text-[0.93rem] leading-relaxed text-[#5C5C5C]">
                          {row.theirs.body}
                        </span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 17. Boxless Hairline FAQ Accordion ── */}
      <section aria-labelledby="faq-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-28">
        <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12")}>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className={LABEL}>Questions</p>
              <h2
                id="faq-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(1.9rem,1.25rem+2vw,2.75rem)] leading-[1.12] text-[#171717]")}
              >
                {s.shortTitle} FAQs
              </h2>
              <p className="mt-4 text-[0.96rem] leading-[1.7] text-[#4A4A4A]">
                Anything else? Call the control room on{" "}
                <a
                  href={contact.phone.href}
                  className={cn(
                    "font-medium tabular text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]",
                    FOCUS,
                  )}
                >
                  {contact.phone.display}
                </a>
                , day or night.
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <MinimalServiceFaq faqs={s.faqs} />
          </div>
        </div>
      </section>

      {/* ── 18. Related Guides (patrol-dogs) ── */}
      {isDogs && guides.length > 0 && (
        <section aria-labelledby="guides-title" className="border-b border-[#E6E4DE] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className={LABEL}>Practical buyer guides</p>
                <h2
                  id="guides-title"
                  className={cn(SERIF, "mt-3 text-[clamp(1.85rem,1.25rem+1.8vw,2.65rem)] leading-[1.12] text-[#171717]")}
                >
                  Related security guides
                </h2>
              </div>
              <Link
                href="/blogs/"
                className={cn(
                  "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]",
                  FOCUS,
                )}
              >
                All Blog &amp; News <Icon name="arrowRight" size={15} />
              </Link>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {guides.map((g) => {
                const ph = photos[g.cover];
                return (
                  <Link
                    key={g.slug}
                    href={`/${g.slug}/`}
                    className={cn("group flex flex-col border-t border-[#E6E4DE] pt-6", FOCUS)}
                  >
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
                    <p className="mt-5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                      {g.category}
                      {g.publishedLabel ? ` · ${g.publishedLabel}` : ""}
                      {g.readMinutes ? ` · ${g.readMinutes} min read` : ""}
                    </p>
                    <h3 className={cn(SERIF, "mt-2.5 text-[1.42rem] leading-snug text-[#171717] group-hover:text-[#4A4A4A]")}>
                      {g.title}
                    </h3>
                    {g.description && (
                      <p className="mt-2.5 line-clamp-3 text-[0.92rem] leading-[1.64] text-[#4A4A4A]">
                        {g.description}
                      </p>
                    )}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.88rem] font-medium text-[#171717]">
                      Read guide <Icon name="arrowRight" size={14} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── 19. Related Services ── */}
      <section
        aria-labelledby="related-title"
        className={cn(
          "border-b border-[#E6E4DE] py-20 lg:py-24",
          isDogs && guides.length > 0 ? "bg-[#FAF9F6]" : "bg-[#FFFFFF]",
        )}
      >
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={LABEL}>Explore</p>
              <h2
                id="related-title"
                className={cn(SERIF, "mt-3 text-[clamp(1.85rem,1.25rem+1.8vw,2.65rem)] leading-[1.12] text-[#171717]")}
              >
                Related services
              </h2>
            </div>
            <Link
              href="/services/"
              className={cn(
                "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]",
                FOCUS,
              )}
            >
              All services <Icon name="arrowRight" size={15} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {related.map((card, i) => {
              const ph = photos[card.image];
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] transition-colors hover:border-[#171717]",
                    FOCUS,
                  )}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#F3F1EC]">
                    <Image
                      src={ph.src}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 30vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      style={{ objectPosition: ph.focus }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-mono text-[0.7rem] tabular text-[#5C5C5C]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className={cn(SERIF, "mt-2 text-[1.5rem] leading-snug text-[#171717]")}>{card.title}</h3>
                    <p className="mt-2.5 text-[0.93rem] leading-[1.64] text-[#4A4A4A]">{card.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.88rem] font-medium text-[#171717]">
                      Find out more <Icon name="arrowRight" size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 20. Quiet Closing Consultation Card ── */}
      <section id="quote" aria-labelledby="quote-title" className="scroll-mt-24 bg-[#F3F1EC] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7 sm:p-10 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className={LABEL}>Free site risk assessment check</p>
                <h2
                  id="quote-title"
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(2rem,1.3rem+2.2vw,3.15rem)] leading-[1.08] text-balance text-[#171717]",
                  )}
                >
                  Get a quote for your site
                </h2>
                <p className="mt-4 max-w-xl text-[1rem] leading-[1.7] text-[#4A4A4A]">
                  Leave your name, number and site postcode. We will call you back, book your free site risk assessment
                  check and send a tailored quote within 48 hours.
                </p>

                <ol className="mt-9 grid gap-x-8 border-t border-[#E6E4DE] sm:grid-cols-2">
                  {processSteps.map((step, i) => (
                    <li key={step.title} className="border-b border-[#E6E4DE] py-5">
                      <span className="font-mono text-[0.7rem] tabular text-[#5C5C5C]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-1.5 text-[0.96rem] font-medium text-[#171717]">{step.title}</p>
                      <p className="mt-1 text-[0.88rem] leading-relaxed text-[#4A4A4A]">{step.body}</p>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <a href={contact.phone.href} className={cn("group", FOCUS)}>
                    <span className={LABEL}>Need cover tonight? Call</span>
                    <span className={cn(SERIF, "mt-1 block text-[2.1rem] leading-none tabular text-[#171717]")}>
                      {contact.phone.display}
                    </span>
                  </a>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-2 text-[0.9rem] font-medium text-[#4A4A4A] transition-colors hover:text-[#171717]",
                      FOCUS,
                    )}
                  >
                    <Icon name="whatsapp" size={17} className="text-[#15803d]" />
                    Or message the control room on WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-6 sm:p-8">
                  <div className="border-b border-[#E6E4DE] pb-4">
                    <p className={cn(SERIF, "text-[1.6rem] leading-tight text-[#171717]")}>Request a site quote</p>
                    <p className="mt-1 text-[0.88rem] text-[#4A4A4A]">
                      Tailored written quote within 48 hours of your free visit.
                    </p>
                  </div>
                  <EnquiryForm
                    variant="quick"
                    service={formService}
                    showShutdownDates={s.showChristmas}
                    className="mt-6"
                    id="quote-form"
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
