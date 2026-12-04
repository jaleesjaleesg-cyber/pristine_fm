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
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { ServiceThemeViewProps } from "./ServiceView";

const WRAP = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
const MONO_META = "font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252]";
const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]";
const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";

const SHIFT_RECORD = [
  ["PATROL", "Every area patrolled on an agreed route and timetable"],
  ["CHECK", "Escape routes, fire doors, extinguishers and call points"],
  ["LOG", "Time-stamped records for your fire risk assessment and insurer"],
  ["ALARM", "Raise the alarm, call the fire service and help people out"],
  ["SUPPORT", "Control room on hand around the clock, every shift"],
] as const;

function SectionTag({ code, label }: { code: string; label: string }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#525252]">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
      <span className="tabular text-[#0A0A0A]">{code}</span>
      <span aria-hidden="true">/</span>
      <span>{label}</span>
    </p>
  );
}

function SwissServiceFaq({ faqs }: { faqs: readonly Faq[] }) {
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
                className={cn(
                  "group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-150 hover:bg-[#F7F7F7] sm:px-3",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-[0.72rem] font-medium tabular text-[#525252]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.02rem] font-semibold leading-snug tracking-[-0.015em] text-[#0A0A0A] sm:text-[1.08rem]">
                    {faq.q}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  data-surface={isOpen ? "dark" : undefined}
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

export function SwissServiceView({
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
  const whyIcons: IconName[] = isDogs
    ? ["eye", "radio", "bolt", "clock", "users", "shield"]
    : ["shield", "users", "doc", "doc", "radio", "paw"];
  const pricingOrder: ("guard" | "dog")[] =
    s.pricing === "both" ? (isDogs ? ["dog", "guard"] : ["guard", "dog"]) : s.pricing ? [s.pricing] : [];

  // Sequential Swiss section codes (zero skipped numbers across all 8 service pages)
  const sectionCodes = (() => {
    let n = 0;
    const next = () => String(++n).padStart(2, "0");
    return {
      overview: next(),
      deployment: s.whereDetailed ? next() : "",
      rates: s.pricing ? next() : "",
      scope: next(),
      extra: s.extra ? next() : "",
      rationale: s.why ? next() : "",
      sequence: s.steps ? next() : "",
      triggers: s.whenClientsCall ? next() : "",
      assurance: s.assurance ? next() : "",
      upsell: s.showDogUpsell ? next() : "",
      controlRoom: s.showControlRoom ? next() : "",
      welfare: s.showWelfare ? next() : "",
      compare: s.showCompare ? next() : "",
      faq: next(),
      guides: isDogs && guides.length > 0 ? next() : "",
      related: next(),
    };
  })();

  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      <JsonLd data={[faqJsonLd(s.faqs), breadcrumbJsonLd(allCrumbs)]} />

      {/* ── 1. Swiss Typographic Masthead Hero ── */}
      <section aria-labelledby="swiss-svc-hero-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] pt-8 lg:pt-12">
        <div className={WRAP}>
          {/* 3-Cell Hairline Masthead Rule Above H1 */}
          <div className="grid grid-cols-1 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] font-mono text-[0.69rem] font-medium uppercase tracking-[0.11em] text-[#3F3F3F] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 py-2.5 sm:pr-4">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1.5">
                  {allCrumbs.map((crumb, i) => (
                    <li key={crumb.path} className="flex items-center gap-1.5">
                      {i > 0 && <span aria-hidden="true">/</span>}
                      {i < allCrumbs.length - 1 ? (
                        <Link href={crumb.path} className={cn("text-[#525252] hover:text-[#0A0A0A]", FOCUS_LIGHT)}>
                          {crumb.name}
                        </Link>
                      ) : (
                        <span aria-current="page" className="text-[#0A0A0A]">
                          {crumb.name}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
            <div className="flex items-center py-2.5 sm:justify-center sm:px-4">
              <span>SIA ACS · NASDU {accreditations.nasdu.membership}</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-end sm:pl-4">
              <a
                href={contact.phone.href}
                className={cn(
                  "inline-flex items-center gap-2 tabular text-[#0A0A0A] transition-colors hover:text-[#C81E1E]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="text-[#525252]">24/7 CONTROL ·</span>
                <span>{contact.phone.display}</span>
              </a>
            </div>
          </div>

          {/* Tight-Tracked Display H1 */}
          <div className="py-8 lg:py-10">
            <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#525252]">
              <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
              {s.eyebrow}
            </p>
            <h1
              id="swiss-svc-hero-title"
              className="mt-3 text-[clamp(2.5rem,1.4rem+4vw,5.1rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#0A0A0A] text-balance"
            >
              {s.title}
            </h1>
          </div>

          {/* Split Below by 1px Vertical Hairline: Specification Brief + Sharp Square Form Card */}
          <div className="grid border-t border-[#E2E2E2] lg:grid-cols-12">
            <div className="flex flex-col justify-between py-8 lg:col-span-7 lg:border-r lg:border-[#E2E2E2] lg:py-10 lg:pr-10">
              <div>
                <p className="max-w-2xl text-[1.03rem] leading-[1.68] text-[#3F3F3F]">{s.intro}</p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#quote"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2.5 rounded-none bg-[#0A0A0A] px-6 text-[0.92rem] font-semibold tracking-[-0.01em] text-[#FFFFFF] transition-colors hover:bg-[#262626]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Get a quote
                    <Icon name="arrowRight" size={15} strokeWidth={2} />
                  </a>
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2.5 rounded-none border border-[#0A0A0A] bg-[#FFFFFF] px-5 font-mono text-[0.86rem] font-medium tabular text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="phone" size={14} strokeWidth={1.8} />
                    <span>{contact.phone.display}</span>
                  </a>
                </div>

                {/* Sharp Uncropped Hero Photograph */}
                <figure className="mt-8 border border-[#E2E2E2] bg-[#F7F7F7]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none">
                    <Image
                      src={heroPhoto.src}
                      alt={heroPhoto.alt}
                      fill
                      preload
                      sizes="(min-width:1024px) 54vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: heroPhoto.focus }}
                    />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E2E2] bg-[#F7F7F7] px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#525252]">
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                      FIG 01 — {s.shortTitle.toUpperCase()}
                    </span>
                    <span className="text-[#0A0A0A]">BS 7858 / SIA ACS</span>
                  </figcaption>
                </figure>
              </div>

              {s.deployChips && s.deployChips.length > 0 && (
                <div className="mt-8 border-t border-[#E2E2E2] pt-6">
                  <p className={MONO_META}>DEPLOYMENT SECTORS</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.deployChips.map((chip) => (
                      <li key={chip}>
                        <a
                          href="#where-we-deploy"
                          className={cn(
                            "inline-flex rounded-none border border-[#E2E2E2] bg-[#F7F7F7] px-3 py-1.5 font-mono text-[0.72rem] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#FFFFFF]",
                            FOCUS_LIGHT,
                          )}
                        >
                          {chip}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="border-t border-[#E2E2E2] py-8 lg:col-span-5 lg:border-t-0 lg:py-10 lg:pl-10">
              <div className="rounded-none border border-[#E2E2E2] bg-[#FFFFFF]">
                <div className="flex items-center justify-between border-b border-[#E2E2E2] bg-[#F7F7F7] px-6 py-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.11em]">
                  <span className="flex items-center gap-2 text-[#0A0A0A]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    QUOTE SPECIFICATION
                  </span>
                  <span className="text-[#525252]">48H WRITTEN QUOTE</span>
                </div>
                <div className="p-6 sm:p-7">
                  <h2 className="text-[1.4rem] font-bold tracking-[-0.025em] text-[#0A0A0A]">Get a free quote</h2>
                  <p className="mt-1.5 text-[0.9rem] text-[#3F3F3F]">
                    Name, number and site postcode. We will call you back.
                  </p>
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
        </div>
      </section>

      {/* ── 2. Collapsed 1px Credentials Matrix ── */}
      <section aria-label="Accreditations" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-8">
        <div className={WRAP}>
          <ul className="grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2 lg:grid-cols-4">
            <li className="bg-[#FFFFFF]">
              <a
                href={accreditations.sia.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex h-full items-center gap-4 p-5 transition-colors hover:bg-[#F7F7F7]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex h-11 w-10 shrink-0 items-center justify-center border border-[#E2E2E2] bg-[#FFFFFF] p-1">
                  <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-8 w-auto" />
                </span>
                <span>
                  <span className="block text-[0.9rem] font-bold text-[#0A0A0A]">SIA Approved Contractor</span>
                  <span className="mt-0.5 block font-mono text-[0.66rem] uppercase tracking-[0.08em] text-[#525252]">
                    REF BOSESESC02 ↗
                  </span>
                </span>
              </a>
            </li>
            <li className="bg-[#FFFFFF]">
              <a
                href={accreditations.nasdu.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex h-full items-center gap-4 p-5 transition-colors hover:bg-[#F7F7F7]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex h-11 w-14 shrink-0 items-center justify-center border border-[#E2E2E2] bg-[#FFFFFF] px-1">
                  <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-auto w-full" />
                </span>
                <span>
                  <span className="block text-[0.9rem] font-bold text-[#0A0A0A]">
                    NASDU {accreditations.nasdu.membership}
                  </span>
                  <span className="mt-0.5 block font-mono text-[0.66rem] uppercase tracking-[0.08em] text-[#525252]">
                    L2 AWARD HANDLERS · CERT ↗
                  </span>
                </span>
              </a>
            </li>
            <li className="bg-[#FFFFFF]">
              <Link
                href="/get-a-quote/"
                className={cn(
                  "flex h-full items-center gap-4 p-5 transition-colors hover:bg-[#F7F7F7]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#E2E2E2] bg-[#F7F7F7] text-[#0A0A0A]">
                  <Icon name="doc" size={18} />
                </span>
                <span>
                  <span className="block text-[0.9rem] font-bold text-[#0A0A0A]">Free site risk assessment</span>
                  <span className="mt-0.5 block font-mono text-[0.66rem] uppercase tracking-[0.08em] text-[#525252]">
                    48H WRITTEN QUOTE
                  </span>
                </span>
              </Link>
            </li>
            <li className="bg-[#FFFFFF]">
              <div className="flex h-full items-center gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#E2E2E2] bg-[#F7F7F7] text-[#0A0A0A]">
                  <Icon name="shield" size={18} />
                </span>
                <span>
                  <span className="block text-[0.9rem] font-bold text-[#0A0A0A]">BS 7858 vetted &amp; SIA</span>
                  <span className="mt-0.5 block font-mono text-[0.66rem] uppercase tracking-[0.08em] text-[#525252]">
                    24/7 UK CONTROL ROOM
                  </span>
                </span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* ── 3. Christmas 2026 Specification Strip ── */}
      {showChristmasBanner && (
        <section aria-labelledby="swiss-xmas-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-14">
          <div className={WRAP}>
            <div className="border border-[#E2E2E2] bg-[#FFFFFF]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E2E2] bg-[#F7F7F7] px-6 py-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                <span className="flex items-center gap-2.5 text-[#0A0A0A]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  {christmas.eyebrow.toUpperCase()} · SHUTDOWN SPECIFICATION
                </span>
                <span className="tabular text-[#525252]">FRI 18 DEC 2026 – MON 04 JAN 2027</span>
              </div>
              <div className="grid lg:grid-cols-12">
                <div className="p-6 lg:col-span-8 lg:border-r lg:border-[#E2E2E2] lg:p-8">
                  <h2 id="swiss-xmas-title" className="text-[1.5rem] font-bold tracking-[-0.025em] text-[#0A0A0A]">
                    {christmas.title}
                  </h2>
                  <p className="mt-2.5 max-w-2xl text-[0.94rem] leading-[1.64] text-[#3F3F3F]">{christmas.body}</p>
                  <ul className="mt-6 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-3">
                    {christmas.dates.map((d) => (
                      <li key={d.title} className="bg-[#F7F7F7] p-4">
                        <span className="block text-[0.86rem] font-bold leading-snug text-[#0A0A0A]">{d.title}</span>
                        <span className="mt-1 block text-[0.82rem] leading-snug text-[#3F3F3F]">{d.body}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-between gap-5 border-t border-[#E2E2E2] p-6 lg:col-span-4 lg:border-t-0 lg:p-8">
                  <p className="text-[0.88rem] leading-[1.6] text-[#3F3F3F]">{christmas.footnote}</p>
                  <div className="flex flex-col gap-3">
                    <a
                      href="#quote"
                      data-surface="dark"
                      className={cn(
                        "inline-flex h-12 items-center justify-center gap-2 rounded-none bg-[#0A0A0A] px-5 text-[0.9rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#262626]",
                        FOCUS_LIGHT,
                      )}
                    >
                      Book shutdown dates <Icon name="arrowRight" size={15} strokeWidth={2} />
                    </a>
                    <Link
                      href="/christmas-security-dog-cover/"
                      className={cn(
                        "inline-flex items-center justify-center gap-1.5 border border-[#E2E2E2] py-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.09em] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#F7F7F7]",
                        FOCUS_LIGHT,
                      )}
                    >
                      Christmas cover guide <Icon name="arrowRight" size={13} strokeWidth={1.8} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 4. 01 / OVERVIEW (Collapsed 1px Split) ── */}
      <section aria-labelledby="protect-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="border-b border-[#E2E2E2] pb-8">
            <SectionTag code={sectionCodes.overview} label="OVERVIEW" />
            <h2
              id="protect-title"
              className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
            >
              {s.protect.heading}
            </h2>
          </div>

          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-[#FFFFFF] p-7 lg:col-span-7 lg:p-10">
              <div className="space-y-5 text-[1rem] leading-[1.72] text-[#3F3F3F]">
                {s.protect.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>

              {s.pricingBanner && (
                <div className="mt-8 border border-[#E2E2E2] border-l-2 border-l-[#C81E1E] bg-[#F7F7F7] p-6">
                  <p className="text-[1.25rem] font-bold tracking-[-0.02em] text-[#0A0A0A]">{s.pricingBanner.title}</p>
                  <p className="mt-2 text-[0.94rem] leading-relaxed text-[#3F3F3F]">
                    {s.pricingBanner.body} Need urgent cover tonight? Call our 24/7 control room on{" "}
                    <a
                      href={contact.phone.href}
                      className={cn("font-mono font-semibold text-[#0A0A0A] underline underline-offset-4", FOCUS_LIGHT)}
                    >
                      {contact.phone.display}
                    </a>
                    .
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col bg-[#F7F7F7] lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E2E2E2]">
                <Image
                  src={altPhoto.src}
                  alt={altPhoto.alt}
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: altPhoto.focus }}
                />
              </div>
              <div id={s.whereDetailed ? undefined : "where-we-deploy"} className="scroll-mt-24 p-6 lg:p-7">
                <p className={MONO_META}>WHERE WE DEPLOY</p>
                <ul className="mt-4 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] bg-[#FFFFFF]">
                  {s.where.map((place, i) => (
                    <li key={place} className="flex items-baseline gap-3 px-4 py-3 text-[0.9rem] font-medium text-[#0A0A0A]">
                      <span className="font-mono text-[0.68rem] tabular text-[#525252]">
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

      {/* ── 5. Where We Deploy Detailed (Collapsed 1px Architectural Grid) ── */}
      {s.whereDetailed && (
        <section
          id="where-we-deploy"
          aria-labelledby="where-title"
          className="scroll-mt-24 border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24"
        >
          <div className={WRAP}>
            <div className="grid gap-6 border-b border-[#E2E2E2] pb-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <SectionTag code={sectionCodes.deployment} label="DEPLOYMENT ZONES" />
                <h2
                  id="where-title"
                  className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
                >
                  {s.whereDetailed.heading}
                </h2>
              </div>
              {s.whereDetailed.intro && (
                <div className="lg:col-span-5">
                  <p className="text-[0.94rem] leading-[1.65] text-[#3F3F3F]">{s.whereDetailed.intro}</p>
                </div>
              )}
            </div>

            <ol className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-2 lg:grid-cols-4">
              {s.whereDetailed.items.map((item, i) => (
                <li key={item.title} className="flex flex-col bg-[#FFFFFF] p-6">
                  <span className="font-mono text-[0.7rem] font-medium tabular text-[#525252]">
                    D-{String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-[1.06rem] font-bold leading-snug tracking-[-0.015em] text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.89rem] leading-[1.6] text-[#3F3F3F]">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── 6. Sharp Tabular Rate Specification ── */}
      {s.pricing && (
        <section aria-labelledby="swiss-rates-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="grid gap-6 border-b border-[#E2E2E2] pb-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <SectionTag code={sectionCodes.rates} label="RATE SPECIFICATION" />
                <h2
                  id="swiss-rates-title"
                  className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
                >
                  {isDogs ? "Patrol dog teams from £18.00/hr" : "Security guards from £17.90/hr"}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.94rem] leading-[1.65] text-[#3F3F3F]">{pricing.note}</p>
              </div>
            </div>

            <div className="mt-10 border border-[#E2E2E2]">
              <div className={cn("grid gap-px bg-[#E2E2E2]", pricingOrder.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-2")}>
                {pricingOrder.map((tierKey, idx) => {
                  const tier = pricing[tierKey];
                  const isDogTier = tierKey === "dog";
                  return (
                    <div
                      key={tierKey}
                      className={cn(
                        "flex flex-col bg-[#FFFFFF] p-7 lg:p-10",
                        idx === 0 && "border-t-2 border-t-[#C81E1E]",
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E2E2] pb-4 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                        <span className="flex items-center gap-2 text-[#0A0A0A]">
                          {idx === 0 && <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />}
                          {tier.title.toUpperCase()}
                        </span>
                        <span className="text-[#525252]">
                          {isDogTier ? "NASDU LEVEL 2 · BS 8517-1" : "SIA LICENSED · BS 7858"}
                        </span>
                      </div>

                      <div className="mt-7">
                        <p className={MONO_META}>HOURLY RATE SPECIFICATION</p>
                        <p className="mt-2 flex items-baseline gap-2">
                          <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#525252]">
                            FROM
                          </span>
                          <span className="text-[clamp(2.4rem,1.8rem+2vw,3.35rem)] font-bold leading-none tracking-[-0.04em] tabular text-[#0A0A0A]">
                            {tier.from}
                          </span>
                          <span className="font-mono text-[0.82rem] font-medium uppercase text-[#525252]">/ HR</span>
                        </p>
                      </div>

                      <div className="mt-5 border-y border-[#E2E2E2] bg-[#F7F7F7] px-4 py-2.5 font-mono text-[0.73rem] tabular text-[#3F3F3F]">
                        RANGE: {tier.range.toUpperCase()}
                      </div>

                      <ul className="mt-6 space-y-3 text-[0.94rem] text-[#3F3F3F]">
                        {tier.features.map((f) => (
                          <li key={f} className="flex items-start gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0A0A0A]" aria-hidden="true" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                        <a
                          href="#quote"
                          data-surface="dark"
                          className={cn(
                            "inline-flex h-11 items-center gap-2 rounded-none bg-[#0A0A0A] px-5 text-[0.88rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#262626]",
                            FOCUS_LIGHT,
                          )}
                        >
                          Request quote <Icon name="arrowRight" size={14} strokeWidth={2} />
                        </a>
                        <Link
                          href={tier.href}
                          className={cn(
                            "inline-flex h-11 items-center gap-2 rounded-none border border-[#E2E2E2] bg-[#FFFFFF] px-5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.09em] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#F7F7F7]",
                            FOCUS_LIGHT,
                          )}
                        >
                          {tier.linkLabel} <Icon name="arrowUpRight" size={14} />
                        </Link>
                      </div>
                    </div>
                  );
                })}

                {pricingOrder.length === 1 && (
                  <div className="flex flex-col bg-[#F7F7F7] p-7 lg:p-10">
                    <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#0A0A0A]">
                      <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                      FREE · NO OBLIGATION
                    </p>
                    <h3 className="mt-3 text-[1.6rem] font-bold tracking-[-0.03em] text-[#0A0A0A]">
                      {freeCheck.title}
                    </h3>
                    <p className="mt-3 text-[0.94rem] leading-[1.65] text-[#3F3F3F]">{freeCheck.body}</p>
                    <ol className="mt-6 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2]">
                      {freeCheck.steps.map((step, i) => (
                        <li key={step.title} className="grid grid-cols-[44px_1fr] gap-3 bg-[#FFFFFF] p-4">
                          <span className="font-mono text-[0.7rem] tabular text-[#525252]">
                            0{i + 1} /
                          </span>
                          <div>
                            <span className="block text-[0.94rem] font-bold text-[#0A0A0A]">{step.title}</span>
                            <span className="mt-0.5 block text-[0.86rem] text-[#3F3F3F]">{step.body}</span>
                          </div>
                        </li>
                      ))}
                    </ol>
                    <div className="mt-auto flex flex-wrap gap-3 pt-8">
                      <a
                        href="#quote"
                        data-surface="dark"
                        className={cn(
                          "inline-flex h-11 items-center gap-2 rounded-none bg-[#0A0A0A] px-5 text-[0.88rem] font-semibold text-[#FFFFFF] hover:bg-[#262626]",
                          FOCUS_LIGHT,
                        )}
                      >
                        Book free check <Icon name="arrowRight" size={14} />
                      </a>
                      <a
                        href={contact.phone.href}
                        className={cn(
                          "inline-flex h-11 items-center gap-2 rounded-none border border-[#0A0A0A] bg-[#FFFFFF] px-4 font-mono text-[0.82rem] font-medium tabular text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                          FOCUS_LIGHT,
                        )}
                      >
                        {contact.phone.display}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {pricingOrder.length === 2 && (
                <div className="border-t border-[#E2E2E2]">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E2E2] bg-[#F7F7F7] px-6 py-3.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                    <span className="flex items-center gap-2 text-[#0A0A0A]">
                      <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                      {freeCheck.title.toUpperCase()}
                    </span>
                    <span className="text-[#525252]">ZERO COST · NO OBLIGATION</span>
                  </div>
                  <ol className="grid gap-px bg-[#E2E2E2] sm:grid-cols-3">
                    {freeCheck.steps.map((step, i) => (
                      <li key={step.title} className="bg-[#FFFFFF] p-6">
                        <span className="font-mono text-[0.68rem] tabular text-[#525252]">0{i + 1} / CHECK</span>
                        <h3 className="mt-2.5 text-[1.02rem] font-bold text-[#0A0A0A]">{step.title}</h3>
                        <p className="mt-1.5 text-[0.88rem] leading-[1.6] text-[#3F3F3F]">{step.body}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── 7. Scope of Service (Collapsed 1px Architectural Grid) ── */}
      <section aria-labelledby="included-title" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="border-b border-[#E2E2E2] pb-8">
            <SectionTag code={sectionCodes.scope} label="SCOPE OF SERVICE" />
            <h2
              id="included-title"
              className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
            >
              What&apos;s included
            </h2>
          </div>

          <ol
            className={cn(
              "mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2]",
              s.included.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3",
            )}
          >
            {s.included.map((item, i) => (
              <li key={item.title} className="flex flex-col bg-[#FFFFFF] p-7">
                <span className="font-mono text-[0.7rem] font-medium tabular text-[#525252]">
                  S-{String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-[1.16rem] font-bold leading-snug tracking-[-0.02em] text-[#0A0A0A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[0.92rem] leading-[1.62] text-[#3F3F3F]">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 8. Extra Section (Retail Guarding — Collapsed 1px Split) ── */}
      {s.extra && (
        <section aria-labelledby="extra-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="border-b border-[#E2E2E2] pb-8">
              <SectionTag code={sectionCodes.extra} label="RETAIL GUARDING" />
              <h2
                id="extra-title"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                {s.extra.heading}
              </h2>
            </div>

            <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
              <div className="bg-[#F7F7F7] lg:col-span-5">
                <div className="relative h-full min-h-[340px] w-full overflow-hidden">
                  <Image
                    src={photos.handlerNight.src}
                    alt={photos.handlerNight.alt}
                    fill
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.handlerNight.focus }}
                  />
                </div>
              </div>
              <div className="flex flex-col justify-between bg-[#FFFFFF] p-7 lg:col-span-7 lg:p-10">
                <div>
                  <p className="text-[1.06rem] font-semibold leading-snug text-[#0A0A0A]">{s.extra.intro}</p>
                  <p className="mt-3 text-[0.95rem] leading-[1.68] text-[#3F3F3F]">{s.extra.body}</p>

                  <ul className="mt-8 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2">
                    {s.extra.items.map((item, i) => (
                      <li key={item.title} className="bg-[#F7F7F7] p-5">
                        <span className="font-mono text-[0.68rem] tabular text-[#525252]">R-0{i + 1}</span>
                        <span className="mt-2 block text-[0.98rem] font-bold text-[#0A0A0A]">{item.title}</span>
                        <span className="mt-1.5 block text-[0.88rem] leading-[1.58] text-[#3F3F3F]">{item.body}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    href="/get-a-quote/"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-12 items-center gap-2.5 rounded-none bg-[#0A0A0A] px-6 text-[0.92rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#262626]",
                      FOCUS_LIGHT,
                    )}
                  >
                    {s.extra.cta} <Icon name="arrowRight" size={15} strokeWidth={2} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 9. Why It Works (Collapsed 1px Architectural Grid) ── */}
      {s.why && (
        <section aria-labelledby="why-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="border-b border-[#E2E2E2] pb-8">
              <SectionTag code={sectionCodes.rationale} label="OPERATIONAL RATIONALE" />
              <h2
                id="why-title"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                {s.why.heading}
              </h2>
            </div>

            <ol className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-2 lg:grid-cols-3">
              {s.why.items.map((item, i) => (
                <li key={item.title} className="bg-[#FFFFFF] p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.7rem] font-medium tabular text-[#525252]">
                      0{i + 1} / ADVANTAGE
                    </span>
                    <Icon name={whyIcons[i] ?? "shield"} size={18} strokeWidth={1.6} className="text-[#0A0A0A]" />
                  </div>
                  <h3 className="mt-5 text-[1.12rem] font-bold leading-snug tracking-[-0.02em] text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.91rem] leading-[1.62] text-[#3F3F3F]">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── 10. Step by Step (Collapsed 1px 4-Column Deployment Sequence) ── */}
      {s.steps && (
        <section aria-labelledby="steps-title" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="border-b border-[#E2E2E2] pb-8">
              <SectionTag code={sectionCodes.sequence} label="DEPLOYMENT SEQUENCE" />
              <h2
                id="steps-title"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                {s.steps.heading}
              </h2>
            </div>

            <ol className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2 lg:grid-cols-4">
              {s.steps.items.map((step, i) => (
                <li key={step.title} className="flex flex-col bg-[#FFFFFF] p-6 lg:p-7">
                  <span className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] tabular text-[#525252]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    STEP 0{i + 1}
                  </span>
                  <h3 className="mt-4 text-[1.08rem] font-bold leading-snug tracking-[-0.02em] text-[#0A0A0A]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9rem] leading-[1.62] text-[#3F3F3F]">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── 11. When Clients Call (Collapsed 1px Matrix) ── */}
      {s.whenClientsCall && (
        <section aria-labelledby="when-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="grid gap-6 border-b border-[#E2E2E2] pb-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <SectionTag code={sectionCodes.triggers} label="INCIDENT TRIGGERS" />
                <h2
                  id="when-title"
                  className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
                >
                  When clients call us
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.94rem] leading-[1.65] text-[#3F3F3F]">{s.whenClientsCall.intro}</p>
              </div>
            </div>

            <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-2 lg:grid-cols-3">
              {s.whenClientsCall.items.map((item, i) => (
                <div key={item.title} className="bg-[#FFFFFF] p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.68rem] font-medium tabular text-[#525252]">
                      T-0{i + 1}
                    </span>
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-[1.04rem] font-bold leading-snug tracking-[-0.015em] text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-[1.6] text-[#3F3F3F]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 12. Standards & Assurance (patrol-dogs) ── */}
      {s.assurance && (
        <section aria-labelledby="assurance-title" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
              <div className="flex flex-col justify-between bg-[#FFFFFF] p-7 lg:col-span-5 lg:p-10">
                <div>
                  <SectionTag code={sectionCodes.assurance} label="STANDARDS" />
                  <h2
                    id="assurance-title"
                    className="mt-4 text-[clamp(1.85rem,1.25rem+1.8vw,2.75rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0A0A0A]"
                  >
                    {s.assurance.heading}
                  </h2>
                  <div className="mt-5 space-y-4 text-[0.95rem] leading-[1.68] text-[#3F3F3F]">
                    {s.assurance.paragraphs.map((p) => (
                      <p key={p.slice(0, 30)}>{p}</p>
                    ))}
                  </div>
                </div>
                <div className="mt-8">
                  <Link
                    href="/k9-security/"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-none border border-[#0A0A0A] bg-[#FFFFFF] px-5 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                      FOCUS_LIGHT,
                    )}
                  >
                    How our K9 units work <Icon name="arrowRight" size={14} />
                  </Link>
                </div>
              </div>

              <div className="grid gap-px bg-[#E2E2E2] sm:grid-cols-2 lg:col-span-7">
                {s.assurance.items.map((item, i) => (
                  <div key={item.title} className="bg-[#FFFFFF] p-7">
                    <span className="font-mono text-[0.68rem] tabular text-[#525252]">A-0{i + 1}</span>
                    <h3 className="mt-4 text-[1.06rem] font-bold leading-snug tracking-[-0.015em] text-[#0A0A0A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[0.9rem] leading-[1.6] text-[#3F3F3F]">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 13. K9 Support Upsell ── */}
      {s.showDogUpsell && (
        <section aria-labelledby="upsell-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
              <div className="bg-[#F7F7F7] lg:col-span-5">
                <div className="relative aspect-[4/3] h-full w-full overflow-hidden">
                  <Image
                    src={photos.handlerStreet.src}
                    alt={photos.handlerStreet.alt}
                    fill
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.handlerStreet.focus }}
                  />
                </div>
              </div>
              <div className="flex flex-col justify-center bg-[#FFFFFF] p-7 lg:col-span-7 lg:p-10">
                <SectionTag code={sectionCodes.upsell} label="K9 SUPPORT" />
                <h2
                  id="upsell-title"
                  className="mt-3 text-[clamp(1.85rem,1.25rem+1.8vw,2.75rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0A0A0A]"
                >
                  Add a dog team
                </h2>
                <p className="mt-4 max-w-xl text-[0.96rem] leading-[1.68] text-[#3F3F3F]">
                  For large, isolated or high-risk sites, a K9 patrol unit can support intrusion detection and help
                  deter unauthorised access, especially overnight and at weekends. Dog teams can work on their own or
                  alongside your officers, under the same account manager and control room.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/k9-security/"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-none bg-[#0A0A0A] px-5 text-[0.9rem] font-semibold text-[#FFFFFF] hover:bg-[#262626]",
                      FOCUS_LIGHT,
                    )}
                  >
                    K9 security <Icon name="arrowRight" size={14} />
                  </Link>
                  <Link
                    href="/patrol-dogs/"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-none border border-[#0A0A0A] bg-[#FFFFFF] px-5 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Patrol dogs from {pricing.dog.from}/hr <Icon name="arrowRight" size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 14. 24/7 Control Room Telemetry Log (waking-watch & fire-marshals) ── */}
      {s.showControlRoom && (
        <section aria-labelledby="control-title" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
              <div className="flex flex-col justify-between bg-[#FFFFFF] p-7 lg:col-span-5 lg:p-10">
                <div>
                  <SectionTag code={sectionCodes.controlRoom} label="24/7 CONTROL ROOM" />
                  <h2
                    id="control-title"
                    className="mt-4 text-[clamp(1.85rem,1.25rem+1.8vw,2.75rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0A0A0A]"
                  >
                    Backed by a 24/7 control room
                  </h2>
                  <p className="mt-4 text-[0.95rem] leading-[1.68] text-[#3F3F3F]">
                    Every patrol and check is logged, and our control room is available around the clock if something
                    goes wrong at 2am. Officers can also keep the building secure while they patrol, so one team covers
                    both fire safety and security.
                  </p>
                </div>
                <div className="mt-8">
                  <a
                    href={contact.phone.href}
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-12 items-center gap-2.5 rounded-none bg-[#0A0A0A] px-6 font-mono text-[0.88rem] font-semibold tabular text-[#FFFFFF] hover:bg-[#262626]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="phone" size={15} /> CALL {contact.phone.display}
                  </a>
                </div>
              </div>

              <div className="bg-[#FFFFFF] lg:col-span-7" aria-label="How shift activity is recorded">
                <div className="flex items-center justify-between border-b border-[#E2E2E2] bg-[#F7F7F7] px-6 py-3.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                  <span className="text-[#525252]">SHIFT RECORD LOG</span>
                  <span className="flex items-center gap-2 text-[#0A0A0A]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" /> 24/7 ACTIVE
                  </span>
                </div>
                <ul className="divide-y divide-[#E2E2E2]">
                  {SHIFT_RECORD.map(([k, v]) => (
                    <li key={k} className="grid grid-cols-[104px_1fr] gap-4 px-6 py-5 text-[0.92rem]">
                      <span className="font-mono text-[0.74rem] font-semibold tracking-[0.08em] text-[#0A0A0A]">
                        {k}
                      </span>
                      <span className="text-[#3F3F3F]">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 15. Working Dog Welfare (Collapsed 1px Architectural Grid — patrol-dogs) ── */}
      {s.showWelfare && (
        <section aria-labelledby="welfare-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
              <div className="bg-[#F7F7F7] p-7 lg:col-span-7 lg:p-10">
                <SectionTag code={sectionCodes.welfare} label="WORKING DOG WELFARE" />
                <h2
                  id="welfare-title"
                  className="mt-3 text-[clamp(1.85rem,1.25rem+1.8vw,2.75rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0A0A0A]"
                >
                  Working dogs, treated as professionals.
                </h2>
                <p className="mt-3 max-w-xl text-[0.95rem] leading-[1.66] text-[#3F3F3F]">
                  Every Pristine FM deployment follows strict welfare and legal standards. Our dogs are cared for by
                  dedicated handlers and operate from purpose-fitted K9 vehicles across every shift.
                </p>
                <dl className="mt-8 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2">
                  {welfarePoints.map((w, i) => (
                    <div key={w.title} className="bg-[#FFFFFF] p-5">
                      <span className="font-mono text-[0.66rem] font-medium tabular text-[#525252]">W-0{i + 1}</span>
                      <dt className="mt-2 text-[0.98rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">{w.title}</dt>
                      <dd className="mt-1.5 text-[0.88rem] leading-[1.6] text-[#3F3F3F]">{w.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="flex flex-col bg-[#FFFFFF] p-6 lg:col-span-5 lg:p-8">
                <figure className="flex h-full flex-col">
                  <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden border border-[#E2E2E2] bg-[#F7F7F7] lg:aspect-[4/5]">
                    <Image
                      src={photos.kennels.src}
                      alt={photos.kennels.alt}
                      fill
                      sizes="(min-width:1024px) 36vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: photos.kennels.focus }}
                    />
                  </div>
                  <figcaption className="border-x border-b border-[#E2E2E2] bg-[#F7F7F7] px-3.5 py-2.5 font-mono text-[0.67rem] uppercase tracking-[0.09em] text-[#525252]">
                    PURPOSE-FITTED K9 VEHICLE · VENTILATED KENNELS, WATER &amp; FIRST AID
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 16. Sharp Tabular Comparison Matrix (patrol-dogs) ── */}
      {s.showCompare && (
        <section aria-labelledby="compare-title" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="grid gap-6 border-b border-[#E2E2E2] pb-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <SectionTag code={sectionCodes.compare} label="PROCUREMENT AUDIT" />
                <h2
                  id="compare-title"
                  className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
                >
                  Compare before you procure.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.94rem] leading-[1.65] text-[#3F3F3F]">
                  Many security brokers win contracts on a headline rate and then cut corners on vetting, supervision
                  and kit. Compare how our standards protect your site and your audit trail.
                </p>
              </div>
            </div>

            <div className="mt-10 overflow-x-auto border border-[#E2E2E2] bg-[#FFFFFF]">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">Procurement audit comparison matrix</caption>
                <thead>
                  <tr className="border-b border-[#E2E2E2] bg-[#F7F7F7] font-mono text-[0.7rem] uppercase tracking-[0.1em]">
                    <th scope="col" className="w-[24%] px-6 py-4 text-[#525252]">
                      CRITERIA
                    </th>
                    <th
                      scope="col"
                      className="w-[38%] border-l border-[#E2E2E2] border-t-2 border-t-[#C81E1E] bg-[#FFFFFF] px-6 py-4 text-[#0A0A0A]"
                    >
                      PRISTINE FM STANDARD
                    </th>
                    <th scope="col" className="w-[38%] border-l border-[#E2E2E2] px-6 py-4 text-[#525252]">
                      LOW-COST AGENCY / BROKER
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E2E2]">
                  {compareRows.map((row) => (
                    <tr key={row.criterion}>
                      <th scope="row" className="bg-[#F7F7F7] px-6 py-5 align-top font-bold text-[#0A0A0A]">
                        {row.criterion}
                      </th>
                      <td className="border-l border-[#E2E2E2] px-6 py-5 align-top">
                        <div className="flex gap-3">
                          <span
                            data-surface="dark"
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-none bg-[#0A0A0A] text-[#FFFFFF]"
                          >
                            <Icon name="check" size={12} strokeWidth={2.5} />
                          </span>
                          <div>
                            <span className="block font-bold text-[#0A0A0A]">{row.ours.title}</span>
                            <span className="mt-1 block text-[0.9rem] leading-relaxed text-[#3F3F3F]">
                              {row.ours.body}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="border-l border-[#E2E2E2] px-6 py-5 align-top">
                        <div className="flex gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-none border border-[#CCCCCC] text-[#525252]">
                            <Icon name="close" size={11} strokeWidth={2.4} />
                          </span>
                          <div>
                            <span className="block font-semibold text-[#3F3F3F]">{row.theirs.title}</span>
                            <span className="mt-1 block text-[0.9rem] leading-relaxed text-[#525252]">
                              {row.theirs.body}
                            </span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ── 17. Pure Mono +/- Hairline FAQ ── */}
      <section aria-labelledby="faq-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionTag code={sectionCodes.faq} label="SPECIFICATION FAQ" />
              <h2
                id="faq-title"
                className="mt-3 text-[clamp(1.9rem,1.25rem+2vw,2.8rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A]"
              >
                {s.shortTitle} FAQs
              </h2>
              <p className="mt-4 text-[0.94rem] leading-[1.66] text-[#3F3F3F]">
                Need immediate clarification or short-notice cover? Call our 24/7 UK control room on{" "}
                <a
                  href={contact.phone.href}
                  className={cn(
                    "font-mono font-semibold tabular text-[#0A0A0A] underline decoration-[#0A0A0A]/40 underline-offset-4 hover:decoration-[#0A0A0A]",
                    FOCUS_LIGHT,
                  )}
                >
                  {contact.phone.display}
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <SwissServiceFaq faqs={s.faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* ── 18. Related Guides (Collapsed 1px Grid — patrol-dogs) ── */}
      {isDogs && guides.length > 0 && (
        <section aria-labelledby="guides-title" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#E2E2E2] pb-8">
              <div>
                <SectionTag code={sectionCodes.guides} label="BUYER GUIDES" />
                <h2
                  id="guides-title"
                  className="mt-3 text-[clamp(1.85rem,1.25rem+1.8vw,2.75rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A]"
                >
                  Related security guides
                </h2>
              </div>
              <Link
                href="/blogs/"
                className={cn(
                  "inline-flex items-center gap-2 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-[#0A0A0A] underline underline-offset-4",
                  FOCUS_LIGHT,
                )}
              >
                All Blog &amp; News <Icon name="arrowRight" size={14} />
              </Link>
            </div>

            <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-3">
              {guides.map((g, i) => {
                const ph = photos[g.cover];
                return (
                  <Link
                    key={g.slug}
                    href={`/${g.slug}/`}
                    className={cn(
                      "group flex flex-col bg-[#FFFFFF] transition-colors hover:bg-[#F7F7F7]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E2E2E2] bg-[#F7F7F7]">
                      <Image
                        src={ph.src}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 31vw, 100vw"
                        className="object-cover"
                        style={{ objectPosition: ph.focus }}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#525252]">
                        0{i + 1} · {g.category}
                        {g.publishedLabel ? ` · ${g.publishedLabel}` : ""}
                      </p>
                      <h3 className="mt-3 text-[1.12rem] font-bold leading-snug tracking-[-0.02em] text-[#0A0A0A]">
                        {g.title}
                      </h3>
                      {g.description && (
                        <p className="mt-2.5 line-clamp-3 text-[0.9rem] leading-[1.6] text-[#3F3F3F]">{g.description}</p>
                      )}
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A]">
                        Read guide <Icon name="arrowRight" size={14} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── 19. Related Services (Collapsed 1px Architectural Grid) ── */}
      <section aria-labelledby="related-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#E2E2E2] pb-8">
            <div>
              <SectionTag code={sectionCodes.related} label="RELATED CAPABILITIES" />
              <h2
                id="related-title"
                className="mt-3 text-[clamp(1.85rem,1.25rem+1.8vw,2.75rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Related services
              </h2>
            </div>
            <Link
              href="/services/"
              className={cn(
                "inline-flex items-center gap-2 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-[#0A0A0A] underline underline-offset-4",
                FOCUS_LIGHT,
              )}
            >
              All services <Icon name="arrowRight" size={14} />
            </Link>
          </div>

          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-3">
            {related.map((card, i) => {
              const ph = photos[card.image];
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className={cn(
                    "group flex flex-col bg-[#FFFFFF] transition-colors hover:bg-[#F7F7F7]",
                    FOCUS_LIGHT,
                  )}
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E2E2E2] bg-[#F7F7F7]">
                    <Image
                      src={ph.src}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 31vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: ph.focus }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-mono text-[0.68rem] tabular text-[#525252]">0{i + 1}</span>
                    <h3 className="mt-3 text-[1.18rem] font-bold leading-snug tracking-[-0.02em] text-[#0A0A0A]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[0.9rem] leading-[1.6] text-[#3F3F3F]">{card.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A]">
                      Find out more <Icon name="arrowRight" size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 20. Stark Black Closing Consultation Slab (#0A0A0A, data-surface="dark") ── */}
      <section
        id="quote"
        data-surface="dark"
        aria-labelledby="quote-title"
        className="scroll-mt-24 bg-[#0A0A0A] py-20 text-[#FFFFFF] lg:py-24"
      >
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#B3B3B3]">
                <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                FREE SITE RISK ASSESSMENT · 48H WRITTEN QUOTE
              </p>
              <h2
                id="quote-title"
                className="mt-4 text-[clamp(2rem,1.3rem+2.3vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#FFFFFF] text-balance"
              >
                Get a quote for your site.
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.68] text-[#D4D4D4]">
                Leave your name, number and site postcode. We will call you back, book your free site risk assessment
                check and send a tailored quote within 48 hours.
              </p>

              <ol className="mt-8 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
                {processSteps.map((step, i) => (
                  <li key={step.title} className="bg-[#141414] p-5">
                    <span className="font-mono text-[0.68rem] tabular text-[#B3B3B3]">0{i + 1} / STEP</span>
                    <p className="mt-2 text-[0.95rem] font-bold text-[#FFFFFF]">{step.title}</p>
                    <p className="mt-1 text-[0.86rem] leading-relaxed text-[#D4D4D4]">{step.body}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/get-a-quote/"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-none bg-[#FFFFFF] px-6 text-[0.92rem] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#E8E8E8]",
                    FOCUS_DARK,
                  )}
                >
                  Full quote form <Icon name="arrowRight" size={15} strokeWidth={2} />
                </Link>
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-none border border-white/35 bg-transparent px-5 font-mono text-[0.88rem] font-medium tabular text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-white/10",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="phone" size={14} strokeWidth={1.8} />
                  {contact.phone.display}
                </a>
              </div>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "mt-5 inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#D4D4D4] transition-colors hover:text-[#FFFFFF]",
                  FOCUS_DARK,
                )}
              >
                <Icon name="whatsapp" size={14} />
                24/7 WhatsApp control room · {contact.mobile.display}
              </a>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-none border border-[#FFFFFF] bg-[#FFFFFF] text-[#0A0A0A]">
                <div className="flex items-center justify-between border-b border-[#E2E2E2] bg-[#F7F7F7] px-6 py-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.11em]">
                  <span className="flex items-center gap-2 text-[#0A0A0A]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    DIRECT SPECIFICATION ENQUIRY
                  </span>
                  <span className="text-[#525252]">24/7 DESK</span>
                </div>
                <div className="p-6 sm:p-8">
                  <EnquiryForm
                    variant="quick"
                    service={formService}
                    showShutdownDates={s.showChristmas}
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
