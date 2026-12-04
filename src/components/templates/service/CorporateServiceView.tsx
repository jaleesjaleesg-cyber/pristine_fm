"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import {
  accreditations,
  christmas,
  company,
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

const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
const HEADING =
  "font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] font-bold tracking-[-0.025em]";
const EYEBROW_LIGHT = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#475569]";
const EYEBROW_DARK = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#CBD5E1]";
const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1F36]";
const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";

const HERO_REASSURANCES = [
  "Free site risk assessment",
  "Written quote within 48 hours",
  "24/7 UK control room",
] as const;

const RATE_SPEC_ROWS = [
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

const SHIFT_RECORD = [
  ["Patrol", "Every area patrolled on an agreed route and timetable"],
  ["Check", "Escape routes, fire doors, extinguishers and call points"],
  ["Log", "Time-stamped records for your fire risk assessment and insurer"],
  ["Alarm", "Raise the alarm, call the fire service and help people out"],
  ["Support", "Control room on hand around the clock, every shift"],
] as const;

function EyebrowBar({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
      <p className={dark ? EYEBROW_DARK : EYEBROW_LIGHT}>{label}</p>
    </div>
  );
}

function CorporateFaqAccordion({ faqs }: { faqs: readonly Faq[] }) {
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
                className={cn(
                  "flex w-full items-start justify-between gap-5 px-6 py-5 text-left transition-colors duration-150 hover:bg-[#F4F6F9] sm:px-7",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[0.74rem] font-semibold tabular text-[#475569]">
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
                className="border-t border-[#DCE3EC] bg-[#FFFFFF] px-6 pb-6 pt-4 sm:pl-[4.25rem] sm:pr-8"
              >
                <p className="text-[0.95rem] leading-[1.68] text-[#334155]">{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function CorporateServiceView({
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

  return (
    <div className="bg-[#FFFFFF] text-[16px] leading-[1.65] text-[#334155] antialiased selection:bg-[#0F1F36] selection:text-[#FFFFFF]">
      <JsonLd data={[faqJsonLd(s.faqs), breadcrumbJsonLd(allCrumbs)]} />

      {/* ── 1. Full-Width Deep British Navy Institutional Hero Banner ── */}
      <section
        data-surface="dark"
        aria-labelledby="corp-svc-hero-title"
        className="border-b border-[#1E3352] bg-[#0F1F36] py-12 text-[#FFFFFF] lg:py-16"
      >
        <div className={WRAP}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#CBD5E1]">
              {allCrumbs.map((crumb, i) => (
                <li key={crumb.path} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {i < allCrumbs.length - 1 ? (
                    <Link href={crumb.path} className={cn("transition-colors hover:text-[#FFFFFF]", FOCUS_DARK)}>
                      {crumb.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-[#FFFFFF]">
                      {crumb.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left 7 cols: Title, brief, reassurances, actions & operational dossier frame */}
            <div className="lg:col-span-7">
              <EyebrowBar label={s.eyebrow} dark />
              <h1
                id="corp-svc-hero-title"
                className={cn(
                  HEADING,
                  "mt-4 text-[clamp(2.25rem,1.4rem+2.7vw,3.65rem)] leading-[1.06] text-balance text-[#FFFFFF]",
                )}
              >
                {s.title}
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-[1.03rem] leading-[1.68] text-[#CBD5E1]">{s.intro}</p>

              <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[0.88rem] font-medium text-[#FFFFFF]">
                {HERO_REASSURANCES.map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <Icon name="check" size={15} strokeWidth={2.2} className="shrink-0 text-[#CBD5E1]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#quote"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#FFFFFF] px-6 text-[0.94rem] font-semibold text-[#0F1F36] transition-colors hover:bg-[#E2E8F0]",
                    FOCUS_DARK,
                  )}
                >
                  Get a quote
                  <Icon name="arrowRight" size={16} strokeWidth={2} />
                </a>
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-white/25 bg-[#162944] px-5 text-[0.94rem] font-semibold text-[#FFFFFF] transition-colors hover:border-white hover:bg-[#1B3254]",
                    FOCUS_DARK,
                  )}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                  <span className="font-mono tabular">{contact.phone.display}</span>
                </a>
              </div>

              {/* Framed operational photograph inside hero left column */}
              <figure className="mt-8 overflow-hidden rounded-lg border border-white/15 bg-[#162944]">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A1628]">
                  <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 55vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: heroPhoto.focus }}
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 px-4 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.09em] text-[#CBD5E1]">
                  <span>{s.shortTitle} · Audited UK Deployment</span>
                  <span>SIA ACS · NASDU {accreditations.nasdu.membership}</span>
                </figcaption>
              </figure>

              {s.deployChips && s.deployChips.length > 0 && (
                <div className="mt-6 border-t border-white/15 pt-5">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#CBD5E1]">
                    Sites we deploy to
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.deployChips.map((chip) => (
                      <li key={chip}>
                        <a
                          href="#where-we-deploy"
                          className={cn(
                            "inline-flex rounded border border-white/20 bg-[#162944] px-3 py-1.5 text-[0.84rem] text-[#FFFFFF] transition-colors hover:border-white hover:bg-[#1B3254]",
                            FOCUS_DARK,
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

            {/* Right 5 cols: Crisp elevated #FFFFFF B2B Quick-Quote Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] text-[#0F1F36] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)]">
                <div className="h-[3px] w-full bg-[#B91C1C]" aria-hidden="true" />
                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-3 border-b border-[#DCE3EC] pb-5">
                    <div>
                      <h2 className={cn(HEADING, "text-[1.45rem] leading-tight text-[#0F1F36]")}>Get a free quote</h2>
                      <p className="mt-1 text-[0.88rem] text-[#334155]">
                        Name, number and site postcode. We will call you back.
                      </p>
                    </div>
                    <span className="shrink-0 rounded border border-[#DCE3EC] bg-[#F4F6F9] px-2.5 py-1 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-[#0F1F36]">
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
        </div>
      </section>

      {/* ── 2. B2B Institutional Credentials Strip ── */}
      <section aria-label="Verified credentials" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-6">
        <div className={WRAP}>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <li>
              <a
                href={accreditations.sia.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex h-full items-center gap-4 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-4 transition-colors hover:border-[#0F1F36]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex h-11 w-10 shrink-0 items-center justify-center rounded border border-[#DCE3EC] bg-[#FFFFFF] p-1">
                  <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-8 w-auto" />
                </span>
                <span>
                  <span className="block text-[0.9rem] font-semibold text-[#0F1F36]">SIA Approved Contractor</span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.07em] text-[#475569]">
                    Verify register BOSESESC02 ↗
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
                  "flex h-full items-center gap-4 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-4 transition-colors hover:border-[#0F1F36]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex h-11 w-14 shrink-0 items-center justify-center rounded border border-[#DCE3EC] bg-[#FFFFFF] px-1">
                  <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-auto w-full" />
                </span>
                <span>
                  <span className="block text-[0.9rem] font-semibold text-[#0F1F36]">
                    NASDU Member {accreditations.nasdu.membership}
                  </span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.07em] text-[#475569]">
                    Level 2 Award handlers · cert ↗
                  </span>
                </span>
              </a>
            </li>
            <li>
              <Link
                href="/get-a-quote/"
                className={cn(
                  "flex h-full items-center gap-4 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-4 transition-colors hover:border-[#0F1F36]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-[#DCE3EC] bg-[#F4F6F9] text-[#0F1F36]">
                  <Icon name="doc" size={19} />
                </span>
                <span>
                  <span className="block text-[0.9rem] font-semibold text-[#0F1F36]">Free site risk assessment</span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.07em] text-[#475569]">
                    Tailored quote in 48 hours
                  </span>
                </span>
              </Link>
            </li>
            <li>
              <div className="flex h-full items-center gap-4 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-[#DCE3EC] bg-[#F4F6F9] text-[#0F1F36]">
                  <Icon name="shield" size={19} />
                </span>
                <span>
                  <span className="block text-[0.9rem] font-semibold text-[#0F1F36]">BS 7858 vetted &amp; licensed</span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.07em] text-[#475569]">
                    24/7 UK control room support
                  </span>
                </span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* ── 3. Christmas 2026 Shutdown Dossier Notice ── */}
      {showChristmasBanner && (
        <section aria-labelledby="corp-xmas-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-12 lg:py-16">
          <div className={WRAP}>
            <div className="rounded-lg border border-[#DCE3EC] border-l-2 border-l-[#B91C1C] bg-[#F4F6F9] p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#B91C1C]">
                    {christmas.eyebrow} · Holiday Shutdown Cover
                  </p>
                  <h2 id="corp-xmas-title" className={cn(HEADING, "mt-2 text-[1.55rem] leading-tight text-[#0F1F36]")}>
                    {christmas.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-[0.95rem] leading-[1.64] text-[#334155]">{christmas.body}</p>
                  <ul className="mt-5 grid gap-4 border-t border-[#DCE3EC] pt-5 sm:grid-cols-3">
                    {christmas.dates.map((d) => (
                      <li key={d.title} className="rounded border border-[#DCE3EC] bg-[#FFFFFF] p-4">
                        <span className="block text-[0.86rem] font-semibold text-[#0F1F36]">{d.title}</span>
                        <span className="mt-1 block text-[0.82rem] leading-snug text-[#475569]">{d.body}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[0.82rem] text-[#475569]">{christmas.footnote}</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                  <a
                    href="#quote"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#0F1F36] px-5 text-[0.9rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Book shutdown dates <Icon name="arrowRight" size={15} />
                  </a>
                  <Link
                    href="/christmas-security-dog-cover/"
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#0F1F36] underline decoration-[#C3CFE0] underline-offset-4 hover:decoration-[#0F1F36]",
                      FOCUS_LIGHT,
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

      {/* ── 4. Operational Dossier: How We Protect It ── */}
      <section aria-labelledby="protect-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12")}>
          <div className="lg:col-span-7">
            <EyebrowBar label={`${s.shortTitle} · Service Brief`} />
            <h2
              id="protect-title"
              className={cn(
                HEADING,
                "mt-3.5 text-[clamp(1.85rem,1.25rem+1.7vw,2.7rem)] leading-[1.12] text-balance text-[#0F1F36]",
              )}
            >
              {s.protect.heading}
            </h2>
            <div className="mt-6 space-y-5 text-[1rem] leading-[1.72] text-[#334155]">
              {s.protect.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>

            {s.pricingBanner && (
              <div className="mt-8 rounded-lg border border-[#DCE3EC] border-l-[3px] border-l-[#0F1F36] bg-[#F4F6F9] p-6">
                <p className={cn(HEADING, "text-[1.28rem] text-[#0F1F36]")}>{s.pricingBanner.title}</p>
                <p className="mt-2 text-[0.94rem] leading-relaxed text-[#334155]">
                  {s.pricingBanner.body} Need urgent cover tonight? Call our 24/7 control room on{" "}
                  <a
                    href={contact.phone.href}
                    className={cn("font-mono font-semibold text-[#0F1F36] underline underline-offset-4", FOCUS_LIGHT)}
                  >
                    {contact.phone.display}
                  </a>
                  .
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#F4F6F9]">
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#DCE3EC] bg-[#E8EDF3]">
                <Image
                  src={altPhoto.src}
                  alt={altPhoto.alt}
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: altPhoto.focus }}
                />
              </div>
              <div id={s.whereDetailed ? undefined : "where-we-deploy"} className="scroll-mt-28 p-6">
                <p className={EYEBROW_LIGHT}>Where we deploy</p>
                <ul className="mt-4 divide-y divide-[#DCE3EC] border-t border-[#DCE3EC]">
                  {s.where.map((place) => (
                    <li key={place} className="flex items-center gap-3 py-3 text-[0.92rem] font-medium text-[#0F1F36]">
                      <Icon name="check" size={15} strokeWidth={2.2} className="shrink-0 text-[#0F1F36]" />
                      <span>{place}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Where We Deploy Detailed (Structured Dossier Cards) ── */}
      {s.whereDetailed && (
        <section
          id="where-we-deploy"
          aria-labelledby="where-title"
          className="scroll-mt-24 border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24"
        >
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <EyebrowBar label="Deployment Sectors" />
                <h2
                  id="where-title"
                  className={cn(
                    HEADING,
                    "mt-3.5 text-[clamp(1.8rem,1.25rem+1.6vw,2.6rem)] leading-[1.12] text-[#0F1F36]",
                  )}
                >
                  {s.whereDetailed.heading}
                </h2>
              </div>
              {s.whereDetailed.intro && (
                <div className="lg:col-span-5">
                  <p className="text-[0.96rem] leading-[1.66] text-[#334155]">{s.whereDetailed.intro}</p>
                </div>
              )}
            </div>

            <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {s.whereDetailed.items.map((item, i) => (
                <li
                  key={item.title}
                  className="rounded-lg border border-[#DCE3EC] border-t-2 border-t-[#0F1F36] bg-[#FFFFFF] p-6"
                >
                  <span className="font-mono text-[0.72rem] font-semibold tabular text-[#475569]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={cn(HEADING, "mt-3 text-[1.08rem] leading-snug text-[#0F1F36]")}>{item.title}</h3>
                  <p className="mt-2.5 text-[0.9rem] leading-[1.62] text-[#334155]">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── 6. Scannable B2B HTML Rate Specification Table ── */}
      {s.pricing && (
        <section aria-labelledby="corp-pricing-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <EyebrowBar label="Transparent Rates · Procurement Schedule" />
                <h2
                  id="corp-pricing-title"
                  className={cn(
                    HEADING,
                    "mt-3.5 text-[clamp(1.8rem,1.25rem+1.6vw,2.6rem)] leading-[1.12] text-[#0F1F36]",
                  )}
                >
                  {isDogs ? "Patrol dog teams from £18.00 an hour" : "Hire a security guard from £17.90 an hour"}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.95rem] leading-[1.66] text-[#334155]">{pricing.note}</p>
              </div>
            </div>

            <div className="mt-12 overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <caption className="sr-only">Commercial security hourly rates and specification table</caption>
                  <thead>
                    <tr className="border-b border-[#DCE3EC] bg-[#F4F6F9]">
                      <th
                        scope="col"
                        className="w-[22%] px-6 py-5 align-bottom font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#475569]"
                      >
                        Specification
                      </th>
                      {pricingOrder.map((key, idx) => {
                        const tier = pricing[key];
                        const highlighted = idx === 0;
                        return (
                          <th
                            key={key}
                            scope="col"
                            className={cn(
                              "border-l border-[#DCE3EC] px-6 py-5 align-top",
                              pricingOrder.length === 2 ? "w-[39%]" : "w-[78%]",
                              highlighted && "border-t-2 border-t-[#0F1F36] bg-[#FFFFFF]",
                            )}
                          >
                            <span className="block font-mono text-[0.7rem] font-medium uppercase tracking-[0.09em] text-[#475569]">
                              {tier.subtitle}
                            </span>
                            <span className={cn(HEADING, "mt-1 block text-[1.15rem] text-[#0F1F36]")}>
                              {tier.title}
                            </span>
                            <span className="mt-2 inline-flex items-baseline gap-2 font-mono text-[1.05rem] font-semibold tabular text-[#0F1F36]">
                              From {tier.from}/hr
                              <span className="font-sans text-[0.8rem] font-normal text-[#475569]">{tier.range}</span>
                            </span>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE3EC] text-[0.93rem] leading-[1.6] text-[#334155]">
                    {RATE_SPEC_ROWS.map((row) => (
                      <tr key={row.spec}>
                        <th
                          scope="row"
                          className="bg-[#F4F6F9] px-6 py-4 align-top font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-[#0F1F36]"
                        >
                          {row.spec}
                        </th>
                        {pricingOrder.map((key) => (
                          <td
                            key={key}
                            className="border-l border-[#DCE3EC] px-6 py-4 align-top text-[#334155]"
                          >
                            {key === "dog" ? row.dog : row.guard}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE3EC] bg-[#F4F6F9] px-6 py-5">
                <div>
                  <p className="text-[0.9rem] font-semibold text-[#0F1F36]">{freeCheck.title}</p>
                  <p className="mt-0.5 text-[0.86rem] text-[#334155]">{freeCheck.body}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#quote"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-10 items-center gap-2 rounded-md bg-[#0F1F36] px-4 text-[0.88rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Book my free check <Icon name="arrowRight" size={14} />
                  </a>
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-10 items-center gap-2 rounded-md border border-[#DCE3EC] bg-[#FFFFFF] px-4 font-mono text-[0.86rem] font-semibold tabular text-[#0F1F36] transition-colors hover:border-[#0F1F36]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="phone" size={14} /> {contact.phone.display}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 7. Scope of Service (Structured 2-Column B2B Dossier Cards) ── */}
      <section aria-labelledby="included-title" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24">
        <div className={WRAP}>
          <EyebrowBar label="Scope of Service" />
          <h2
            id="included-title"
            className={cn(
              HEADING,
              "mt-3.5 text-[clamp(1.8rem,1.25rem+1.6vw,2.6rem)] leading-[1.12] text-[#0F1F36]",
            )}
          >
            What&apos;s included
          </h2>

          <ol className="mt-12 grid gap-5 md:grid-cols-2">
            {s.included.map((item, i) => (
              <li
                key={item.title}
                className="flex gap-5 rounded-lg border border-[#DCE3EC] border-t-2 border-t-[#0F1F36] bg-[#FFFFFF] p-6 sm:p-7"
              >
                <span
                  data-surface="dark"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#0F1F36] font-mono text-[0.74rem] font-semibold tabular text-[#FFFFFF]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className={cn(HEADING, "text-[1.12rem] leading-snug text-[#0F1F36]")}>{item.title}</h3>
                  <p className="mt-2 text-[0.94rem] leading-[1.64] text-[#334155]">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 8. Extra Section (Retail Guarding) ── */}
      {s.extra && (
        <section aria-labelledby="extra-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12 lg:items-center")}>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#F4F6F9]">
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
            <div className="lg:col-span-7">
              <EyebrowBar label="Shops, Shopping Centres & Retail Parks" />
              <h2
                id="extra-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.8rem,1.25rem+1.6vw,2.6rem)] leading-[1.12] text-[#0F1F36]",
                )}
              >
                {s.extra.heading}
              </h2>
              <p className="mt-4 text-[1.02rem] font-medium leading-relaxed text-[#0F1F36]">{s.extra.intro}</p>
              <p className="mt-3 text-[0.96rem] leading-[1.68] text-[#334155]">{s.extra.body}</p>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {s.extra.items.map((item) => (
                  <li key={item.title} className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-5">
                    <span className="flex items-center gap-2 font-semibold text-[#0F1F36]">
                      <Icon name="check" size={16} strokeWidth={2.2} className="shrink-0 text-[#B91C1C]" />
                      {item.title}
                    </span>
                    <span className="mt-1.5 block text-[0.9rem] leading-relaxed text-[#334155]">{item.body}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/get-a-quote/"
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-12 items-center gap-2 rounded-md bg-[#0F1F36] px-6 text-[0.94rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                    FOCUS_LIGHT,
                  )}
                >
                  {s.extra.cta} <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 9. Why It Works (Structured Dossier Grid) ── */}
      {s.why && (
        <section aria-labelledby="why-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={WRAP}>
            <EyebrowBar label="Operational Rationale" />
            <h2
              id="why-title"
              className={cn(
                HEADING,
                "mt-3.5 text-[clamp(1.8rem,1.25rem+1.6vw,2.6rem)] leading-[1.12] text-[#0F1F36]",
              )}
            >
              {s.why.heading}
            </h2>

            <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {s.why.items.map((item, i) => (
                <li
                  key={item.title}
                  className="flex flex-col rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.72rem] font-semibold tabular text-[#475569]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded border border-[#DCE3EC] bg-[#FFFFFF] text-[#0F1F36]">
                      <Icon name={whyIcons[i] ?? "shield"} size={17} />
                    </span>
                  </div>
                  <h3 className={cn(HEADING, "mt-4 text-[1.12rem] leading-snug text-[#0F1F36]")}>{item.title}</h3>
                  <p className="mt-2.5 text-[0.92rem] leading-[1.64] text-[#334155]">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── 10. Horizontal 4-Step Navy Badge Mobilisation Bar ── */}
      {s.steps && (
        <section aria-labelledby="steps-title" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-7 sm:p-10">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE3EC] pb-7">
                <div>
                  <EyebrowBar label="Mobilisation Protocol" />
                  <h2
                    id="steps-title"
                    className={cn(
                      HEADING,
                      "mt-3 text-[clamp(1.65rem,1.2rem+1.4vw,2.35rem)] leading-[1.12] text-[#0F1F36]",
                    )}
                  >
                    {s.steps.heading}
                  </h2>
                </div>
                <span className="rounded border border-[#DCE3EC] bg-[#F4F6F9] px-3 py-1.5 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[#0F1F36]">
                  48h written quote · Free assessment
                </span>
              </div>

              <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#DCE3EC]">
                {s.steps.items.map((step, i) => (
                  <li
                    key={step.title}
                    className={cn(
                      "flex flex-col",
                      i > 0 && "lg:pl-7",
                      i < s.steps!.items.length - 1 && "lg:pr-7",
                    )}
                  >
                    <span
                      data-surface="dark"
                      className="inline-flex w-fit items-center rounded bg-[#0F1F36] px-2.5 py-1 font-mono text-[0.72rem] font-semibold tabular text-[#FFFFFF]"
                    >
                      STEP {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className={cn(HEADING, "mt-4 text-[1.08rem] leading-snug text-[#0F1F36]")}>{step.title}</h3>
                    <p className="mt-2 text-[0.9rem] leading-[1.64] text-[#334155]">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* ── 11. When Clients Call (Dossier Trigger Matrix) ── */}
      {s.whenClientsCall && (
        <section aria-labelledby="when-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12")}>
            <div className="lg:col-span-4">
              <EyebrowBar label="Common Triggers" />
              <h2
                id="when-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.75rem,1.2rem+1.5vw,2.45rem)] leading-[1.12] text-[#0F1F36]",
                )}
              >
                When clients call us
              </h2>
              <p className="mt-4 text-[0.95rem] leading-[1.68] text-[#334155]">{s.whenClientsCall.intro}</p>
              <div className="mt-7 overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#F4F6F9]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={photos[isDogs ? "dogUnitAudi" : "handlerStreet"].src}
                    alt={photos[isDogs ? "dogUnitAudi" : "handlerStreet"].alt}
                    fill
                    sizes="(min-width:1024px) 32vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos[isDogs ? "dogUnitAudi" : "handlerStreet"].focus }}
                  />
                </div>
              </div>
              <div className="mt-6">
                <a
                  href="#quote"
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-md bg-[#0F1F36] px-5 text-[0.9rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                    FOCUS_LIGHT,
                  )}
                >
                  Get a free quote <Icon name="arrowRight" size={15} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ul className="grid gap-4 sm:grid-cols-2">
                {s.whenClientsCall.items.map((item, i) => (
                  <li
                    key={item.title}
                    className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.72rem] font-semibold tabular text-[#475569]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Icon name="alert" size={16} className="text-[#B91C1C]" />
                    </div>
                    <h3 className={cn(HEADING, "mt-3 text-[1.06rem] leading-snug text-[#0F1F36]")}>{item.title}</h3>
                    <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#334155]">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ── 12. CENTERPIECE: Deep British Navy Assurance, Welfare, Control Room & Accreditations Band ── */}
      <section
        data-surface="dark"
        aria-labelledby="corp-governance-title"
        className="bg-[#0F1F36] py-20 text-[#FFFFFF] lg:py-24"
      >
        <div className={WRAP}>
          <div className="max-w-3xl">
            <EyebrowBar label="Governance, Compliance & Operational Standards" dark />
            <h2
              id="corp-governance-title"
              className={cn(
                HEADING,
                "mt-3.5 text-[clamp(1.85rem,1.25rem+1.7vw,2.75rem)] leading-[1.12] text-balance text-[#FFFFFF]",
              )}
            >
              {s.assurance
                ? s.assurance.heading
                : s.showControlRoom
                  ? "Backed by a 24/7 UK control room and audited standards."
                  : "Audited accreditations, BS 7858 vetting and 24/7 oversight."}
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.68] text-[#CBD5E1]">
              For {company.yearsProtecting} years, {company.legalName} (Company No.{" "}
              <span className="font-mono tabular text-[#FFFFFF]">{company.companyNumber}</span>,{" "}
              {company.companyJurisdiction}) has delivered independently audited UK site protection.
            </p>
          </div>

          {/* White Accreditation Logo Plates */}
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-white/15 bg-[#162944] p-6 transition-colors hover:border-white/40",
                FOCUS_DARK,
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-14 items-center justify-center rounded bg-[#FFFFFF] px-3 py-1.5">
                  <Image
                    src={accreditations.sia.logo}
                    alt="SIA Approved Contractor logo"
                    width={101}
                    height={122}
                    className="h-10 w-auto object-contain"
                  />
                </span>
                <span className="rounded border border-white/15 bg-[#0F1F36] px-2.5 py-1 font-mono text-[0.68rem] text-[#CBD5E1]">
                  BOSESESC02
                </span>
              </div>
              <h3 className={cn(HEADING, "mt-5 text-[1.12rem] text-[#FFFFFF]")}>{accreditations.sia.name}</h3>
              <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#CBD5E1]">
                Independently audited screening, supervision and service governance verified on the Home Office
                register.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.86rem] font-semibold text-[#FFFFFF] underline decoration-white/35 underline-offset-4 group-hover:decoration-white">
                Verify on register <Icon name="arrowUpRight" size={14} />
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
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-14 items-center justify-center rounded bg-[#FFFFFF] px-3 py-1.5">
                  <Image
                    src={accreditations.nasdu.logo}
                    alt="NASDU Associate Company Member logo"
                    width={535}
                    height={210}
                    className="h-9 w-auto object-contain"
                  />
                </span>
                <span className="rounded border border-white/15 bg-[#0F1F36] px-2.5 py-1 font-mono text-[0.68rem] text-[#CBD5E1]">
                  {accreditations.nasdu.membership}
                </span>
              </div>
              <h3 className={cn(HEADING, "mt-5 text-[1.12rem] text-[#FFFFFF]")}>NASDU Associate Member</h3>
              <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#CBD5E1]">
                Valid until <span className="font-mono text-[#FFFFFF]">{accreditations.nasdu.validUntil}</span>. Dog
                handlers hold the {accreditations.nasdu.handlerAward}.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.86rem] font-semibold text-[#FFFFFF] underline decoration-white/35 underline-offset-4 group-hover:decoration-white">
                View certificate <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            <div className="flex flex-col rounded-lg border border-white/15 bg-[#162944] p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-14 items-center justify-center rounded bg-[#FFFFFF] px-3 py-1.5">
                  <Image
                    src={accreditations.ico.logo}
                    alt="Information Commissioner's Office logo"
                    width={400}
                    height={225}
                    className="h-8 w-auto object-contain"
                  />
                </span>
                <span className="rounded border border-white/15 bg-[#0F1F36] px-2.5 py-1 font-mono text-[0.68rem] text-[#CBD5E1]">
                  BS 7858 · UK GDPR
                </span>
              </div>
              <h3 className={cn(HEADING, "mt-5 text-[1.12rem] text-[#FFFFFF]")}>BS 7858 Vetted &amp; ICO Registered</h3>
              <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#CBD5E1]">
                Full 5-year career screening, SIA licence checks, Guard Dogs Act 1975 compliance and UK GDPR data
                handling.
              </p>
            </div>
          </div>

          {/* Assurance Detail (patrol-dogs) */}
          {s.assurance && (
            <div className="mt-10 grid gap-8 border-t border-white/15 pt-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className={EYEBROW_DARK}>Canine Assurance</p>
                <div className="mt-4 space-y-4 text-[0.96rem] leading-[1.7] text-[#CBD5E1]">
                  {s.assurance.paragraphs.map((p) => (
                    <p key={p.slice(0, 30)}>{p}</p>
                  ))}
                </div>
                <div className="mt-6">
                  <Link
                    href="/k9-security/"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md bg-[#FFFFFF] px-5 text-[0.9rem] font-semibold text-[#0F1F36] transition-colors hover:bg-[#E2E8F0]",
                      FOCUS_DARK,
                    )}
                  >
                    How our K9 units work <Icon name="arrowRight" size={15} />
                  </Link>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {s.assurance.items.map((item, i) => (
                  <div key={item.title} className="rounded-lg border border-white/15 bg-[#162944] p-5">
                    <span className="font-mono text-[0.7rem] text-[#CBD5E1]">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className={cn(HEADING, "mt-2 text-[1.04rem] text-[#FFFFFF]")}>{item.title}</h3>
                    <p className="mt-2 text-[0.88rem] leading-[1.62] text-[#CBD5E1]">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Working Dog Welfare inside Navy Centerpiece Band (patrol-dogs) */}
          {s.showWelfare && (
            <div className="mt-10 grid gap-8 overflow-hidden rounded-lg border border-white/15 bg-[#162944] p-7 lg:grid-cols-12 lg:items-center lg:p-10">
              <div className="lg:col-span-7">
                <p className={EYEBROW_DARK}>Working Dog Welfare · Fitted K9 Vehicles</p>
                <h3 className={cn(HEADING, "mt-2.5 text-[1.55rem] leading-tight text-[#FFFFFF]")}>
                  Working dogs, treated as professionals
                </h3>
                <p className="mt-3 text-[0.94rem] leading-[1.66] text-[#CBD5E1]">
                  Every Pristine FM deployment follows strict welfare and legal standards. Our dogs are cared for by
                  dedicated handlers and operate from purpose-fitted K9 vehicles across every shift.
                </p>
                <dl className="mt-6 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-2">
                  {welfarePoints.map((w) => (
                    <div key={w.title}>
                      <dt className="text-[0.94rem] font-semibold text-[#FFFFFF]">{w.title}</dt>
                      <dd className="mt-1 text-[0.86rem] leading-[1.6] text-[#CBD5E1]">{w.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/15 bg-[#0A1628] lg:aspect-[4/5]">
                  <Image
                    src={photos.kennels.src}
                    alt={photos.kennels.alt}
                    fill
                    sizes="(min-width:1024px) 36vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.kennels.focus }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* 24/7 Control Room & Shift Record inside Navy Centerpiece Band (waking-watch & fire-marshals) */}
          {s.showControlRoom && (
            <div className="mt-10 grid gap-8 border-t border-white/15 pt-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className={EYEBROW_DARK}>Round-the-Clock Fire &amp; Security Control</p>
                <h3 className={cn(HEADING, "mt-2.5 text-[1.6rem] leading-tight text-[#FFFFFF]")}>
                  Backed by a 24/7 control room
                </h3>
                <p className="mt-3.5 text-[0.95rem] leading-[1.68] text-[#CBD5E1]">
                  Every patrol and check is logged, and our control room is available around the clock if something goes
                  wrong at 2am. Officers can also keep the building secure while they patrol, so one team covers both
                  fire safety and security.
                </p>
                <div className="mt-7">
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center gap-2.5 rounded-md bg-[#FFFFFF] px-6 font-mono text-[0.94rem] font-semibold tabular text-[#0F1F36] transition-colors hover:bg-[#E2E8F0]",
                      FOCUS_DARK,
                    )}
                  >
                    <Icon name="phone" size={16} /> Call {contact.phone.display}
                  </a>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div
                  aria-label="How shift activity is recorded"
                  className="overflow-hidden rounded-lg border border-white/15 bg-[#162944]"
                >
                  <div className="flex items-center justify-between border-b border-white/15 px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#CBD5E1]">
                    <span>Shift record protocol</span>
                    <span className="flex items-center gap-2 text-[#FFFFFF]">
                      <span className="h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" /> 24/7 live desk
                    </span>
                  </div>
                  <ul className="divide-y divide-white/12 px-6">
                    {SHIFT_RECORD.map(([k, v]) => (
                      <li key={k} className="grid grid-cols-[96px_1fr] gap-4 py-4 text-[0.92rem]">
                        <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-[#FFFFFF]">
                          {k}
                        </span>
                        <span className="text-[#CBD5E1]">{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 13. K9 Support Upsell ── */}
      {s.showDogUpsell && (
        <section aria-labelledby="upsell-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="grid gap-10 overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-7 lg:grid-cols-12 lg:items-center lg:p-10">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#E8EDF3]">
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
              <div className="lg:col-span-7">
                <EyebrowBar label="Integrated K9 Support" />
                <h2
                  id="upsell-title"
                  className={cn(HEADING, "mt-3 text-[clamp(1.75rem,1.25rem+1.5vw,2.45rem)] leading-[1.12] text-[#0F1F36]")}
                >
                  Add a dog team
                </h2>
                <p className="mt-4 text-[0.96rem] leading-[1.68] text-[#334155]">
                  For large, isolated or high-risk sites, a K9 patrol unit can support intrusion detection and help
                  deter unauthorised access, especially overnight and at weekends. Dog teams can work on their own or
                  alongside your officers, under the same account manager and control room.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/k9-security/"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md bg-[#0F1F36] px-5 text-[0.9rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                      FOCUS_LIGHT,
                    )}
                  >
                    K9 security <Icon name="arrowRight" size={15} />
                  </Link>
                  <Link
                    href="/patrol-dogs/"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md border border-[#DCE3EC] bg-[#F4F6F9] px-5 text-[0.9rem] font-semibold text-[#0F1F36] transition-colors hover:border-[#0F1F36] hover:bg-[#FFFFFF]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Patrol dogs from {pricing.dog.from}/hr <Icon name="arrowRight" size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 14. Contractor Due Diligence HTML Table (patrol-dogs) ── */}
      {s.showCompare && (
        <section aria-labelledby="compare-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <EyebrowBar label="Procurement Due Diligence" />
                <h2
                  id="compare-title"
                  className={cn(
                    HEADING,
                    "mt-3.5 text-[clamp(1.8rem,1.25rem+1.6vw,2.6rem)] leading-[1.12] text-[#0F1F36]",
                  )}
                >
                  Compare before you procure
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.95rem] leading-[1.66] text-[#334155]">
                  Many security brokers win contracts on a headline rate and then cut corners on vetting, supervision
                  and kit. Compare how our standards protect your site and your audit trail.
                </p>
              </div>
            </div>

            <div className="mt-12 overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <caption className="sr-only">Contractor due diligence comparison table</caption>
                  <thead>
                    <tr className="border-b border-[#DCE3EC] bg-[#F4F6F9]">
                      <th
                        scope="col"
                        className="w-[24%] px-6 py-4 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#475569]"
                      >
                        Criteria
                      </th>
                      <th
                        scope="col"
                        className="w-[38%] border-l border-[#DCE3EC] border-t-2 border-t-[#0F1F36] bg-[#FFFFFF] px-6 py-4 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#0F1F36]"
                      >
                        Pristine FM Standard
                      </th>
                      <th
                        scope="col"
                        className="w-[38%] border-l border-[#DCE3EC] px-6 py-4 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#475569]"
                      >
                        Low-cost Agency or Broker
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE3EC]">
                    {compareRows.map((row) => (
                      <tr key={row.criterion}>
                        <th scope="row" className="bg-[#F4F6F9] px-6 py-5 align-top font-semibold text-[#0F1F36]">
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
                              <span className="block font-semibold text-[#0F1F36]">{row.ours.title}</span>
                              <span className="mt-1 block text-[0.9rem] leading-relaxed text-[#334155]">
                                {row.ours.body}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="border-l border-[#DCE3EC] px-6 py-5 align-top">
                          <div className="flex gap-3">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#C3CFE0] text-[#475569]">
                              <Icon name="close" size={11} strokeWidth={2.4} />
                            </span>
                            <div>
                              <span className="block font-semibold text-[#334155]">{row.theirs.title}</span>
                              <span className="mt-1 block text-[0.9rem] leading-relaxed text-[#475569]">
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
          </div>
        </section>
      )}

      {/* ── 15. Bordered Corporate FAQ Accordion ── */}
      <section aria-labelledby="faq-title" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24">
        <div className={cn(WRAP, "grid gap-10 lg:grid-cols-12 lg:items-start")}>
          <div className="lg:col-span-4">
            <EyebrowBar label="Buyer FAQs" />
            <h2
              id="faq-title"
              className={cn(HEADING, "mt-3.5 text-[clamp(1.75rem,1.25rem+1.5vw,2.4rem)] leading-[1.12] text-[#0F1F36]")}
            >
              {s.shortTitle} FAQs
            </h2>
            <p className="mt-3.5 text-[0.95rem] leading-[1.66] text-[#334155]">
              Practical operational answers for site managers, managing agents and commercial buyers.
            </p>

            <div className="mt-7 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-6">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#0F1F36]">
                  24/7 UK Control Room
                </span>
              </div>
              <p className="mt-2.5 text-[0.9rem] leading-[1.6] text-[#334155]">
                Need an immediate deployment or short-notice cover tonight? Call our operations desk directly.
              </p>
              <a
                href={contact.phone.href}
                className={cn(
                  "mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#DCE3EC] bg-[#F4F6F9] font-mono text-[0.94rem] font-semibold tabular text-[#0F1F36] transition-colors hover:border-[#0F1F36] hover:bg-[#FFFFFF]",
                  FOCUS_LIGHT,
                )}
              >
                <Icon name="phone" size={15} className="text-[#334155]" />
                {contact.phone.display}
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <CorporateFaqAccordion faqs={s.faqs} />
          </div>
        </div>
      </section>

      {/* ── 16. Related Guides (patrol-dogs) ── */}
      {isDogs && guides.length > 0 && (
        <section aria-labelledby="guides-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <EyebrowBar label="Practical Buyer Guides" />
                <h2
                  id="guides-title"
                  className={cn(HEADING, "mt-3 text-[clamp(1.75rem,1.25rem+1.5vw,2.4rem)] leading-[1.12] text-[#0F1F36]")}
                >
                  Related security guides
                </h2>
              </div>
              <Link
                href="/blogs/"
                className={cn(
                  "inline-flex items-center gap-2 text-[0.9rem] font-semibold text-[#0F1F36] underline decoration-[#C3CFE0] underline-offset-4 hover:decoration-[#0F1F36]",
                  FOCUS_LIGHT,
                )}
              >
                All Blog &amp; News <Icon name="arrowRight" size={15} />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {guides.map((g) => {
                const ph = photos[g.cover];
                return (
                  <Link
                    key={g.slug}
                    href={`/${g.slug}/`}
                    className={cn(
                      "group flex flex-col overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] transition-colors hover:border-[#0F1F36]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-[#DCE3EC] bg-[#F4F6F9]">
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
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#475569]">
                        {g.category}
                        {g.publishedLabel ? ` · ${g.publishedLabel}` : ""}
                        {g.readMinutes ? ` · ${g.readMinutes} min` : ""}
                      </p>
                      <h3 className={cn(HEADING, "mt-2.5 text-[1.14rem] leading-snug text-[#0F1F36]")}>{g.title}</h3>
                      {g.description && (
                        <p className="mt-2.5 line-clamp-3 text-[0.9rem] leading-[1.6] text-[#334155]">{g.description}</p>
                      )}
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.88rem] font-semibold text-[#0F1F36]">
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

      {/* ── 17. Related Services ── */}
      <section aria-labelledby="related-title" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <EyebrowBar label="Related Capabilities" />
              <h2
                id="related-title"
                className={cn(HEADING, "mt-3 text-[clamp(1.75rem,1.25rem+1.5vw,2.4rem)] leading-[1.12] text-[#0F1F36]")}
              >
                Related services
              </h2>
            </div>
            <Link
              href="/services/"
              className={cn(
                "inline-flex items-center gap-2 text-[0.9rem] font-semibold text-[#0F1F36] underline decoration-[#C3CFE0] underline-offset-4 hover:decoration-[#0F1F36]",
                FOCUS_LIGHT,
              )}
            >
              All services <Icon name="arrowRight" size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((card) => {
              const ph = photos[card.image];
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] transition-colors hover:border-[#0F1F36]",
                    FOCUS_LIGHT,
                  )}
                >
                  <div className="h-[2px] w-full bg-transparent transition-colors group-hover:bg-[#0F1F36]" aria-hidden="true" />
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[#DCE3EC] bg-[#E8EDF3]">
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
                    <h3 className={cn(HEADING, "text-[1.2rem] leading-snug text-[#0F1F36]")}>{card.title}</h3>
                    <p className="mt-2.5 text-[0.92rem] leading-[1.62] text-[#334155]">{card.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.88rem] font-semibold text-[#0F1F36]">
                      Find out more <Icon name="arrowRight" size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 18. Executive Consultation Strip ── */}
      <section id="quote" aria-labelledby="quote-title" className="scroll-mt-24 bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-7 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <EyebrowBar label="Free Site Risk Assessment" />
                <h2
                  id="quote-title"
                  className={cn(
                    HEADING,
                    "mt-3.5 text-[clamp(1.85rem,1.25rem+1.7vw,2.65rem)] leading-[1.1] text-balance text-[#0F1F36]",
                  )}
                >
                  Get a quote for your site
                </h2>
                <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.68] text-[#334155]">
                  Leave your name, number and site postcode. We will call you back, book your free site risk assessment
                  check and send a tailored quote within 48 hours.
                </p>

                <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                  {processSteps.map((step, i) => (
                    <li key={step.title} className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-4">
                      <span className="font-mono text-[0.7rem] font-semibold tabular text-[#475569]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-1.5 text-[0.94rem] font-semibold text-[#0F1F36]">{step.title}</p>
                      <p className="mt-1 text-[0.85rem] leading-relaxed text-[#334155]">{step.body}</p>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#DCE3EC] pt-6">
                  <a href={contact.phone.href} className={cn("group", FOCUS_LIGHT)}>
                    <span className={EYEBROW_LIGHT}>Need cover tonight? Call</span>
                    <span className={cn(HEADING, "mt-1 block font-mono text-[1.85rem] leading-none tabular text-[#0F1F36]")}>
                      {contact.phone.display}
                    </span>
                  </a>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-2 text-[0.9rem] font-semibold text-[#334155] transition-colors hover:text-[#0F1F36]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="whatsapp" size={17} className="text-[#15803d]" />
                    Message 24/7 control room on WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <div className="overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF]">
                  <div className="h-[3px] w-full bg-[#0F1F36]" aria-hidden="true" />
                  <div className="p-6 sm:p-8">
                    <p className={cn(HEADING, "text-[1.4rem] leading-tight text-[#0F1F36]")}>Request a site quote</p>
                    <p className="mt-1 text-[0.88rem] text-[#334155]">
                      Tailored written quote within 48 hours of your free site visit.
                    </p>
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
        </div>
      </section>
    </div>
  );
}
