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
const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
const EYEBROW_LIGHT = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#7A5E36]";
const EYEBROW_DARK = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]";
const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162420]";
const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A87A]";

const SHIFT_RECORD = [
  ["Patrol", "Every area patrolled on an agreed route and timetable"],
  ["Check", "Escape routes, fire doors, extinguishers and call points"],
  ["Log", "Time-stamped records for your fire risk assessment and insurer"],
  ["Alarm", "Raise the alarm, call the fire service and help people out"],
  ["Support", "Control room on hand around the clock, every shift"],
] as const;

function HeritageServiceFaq({ faqs }: { faqs: readonly Faq[] }) {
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
                className={cn(
                  "flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-150 hover:text-[#162420]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-[0.72rem] font-medium tabular text-[#7A5E36]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.04rem] font-medium leading-snug text-[#1A1E1D] sm:text-[1.1rem]">
                    {faq.q}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[#525C58]"
                >
                  <Icon name={isOpen ? "minus" : "plus"} size={16} strokeWidth={1.6} />
                </span>
              </button>
            </h3>
            {isOpen && (
              <div id={panelId} role="region" aria-labelledby={btnId} className="pb-7 pl-9 pr-6 sm:pl-11">
                <p className="max-w-2xl text-[0.97rem] leading-[1.74] text-[#3F4744]">{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function HeritageServiceView({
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
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
      <JsonLd data={[faqJsonLd(s.faqs), breadcrumbJsonLd(allCrumbs)]} />

      {/* ── 1. Two-Tone Deep British Pine Executive Hero Banner ── */}
      <section
        data-surface="dark"
        aria-labelledby="heritage-svc-hero-title"
        className="bg-[#162420] py-12 text-[#FCFBFA] lg:py-16"
      >
        <div className={WRAP}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#D4DCD8]">
              {allCrumbs.map((crumb, i) => (
                <li key={crumb.path} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {i < allCrumbs.length - 1 ? (
                    <Link href={crumb.path} className={cn("transition-colors hover:text-[#FCFBFA]", FOCUS_DARK)}>
                      {crumb.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-[#C5A87A]">
                      {crumb.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left 7 cols: Newsreader H1, warm mist lead, brass markers & operational figure */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]" />
                <p className={EYEBROW_DARK}>{s.eyebrow}</p>
              </div>

              <h1
                id="heritage-svc-hero-title"
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.45rem,1.4rem+3.4vw,4.35rem)] leading-[1.06] text-balance text-[#FCFBFA]",
                )}
              >
                {s.title}
              </h1>

              <p className="mt-6 max-w-2xl text-pretty text-[1.05rem] leading-[1.72] text-[#D4DCD8] md:text-[1.08rem]">
                {s.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#quote"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#FCFBFA] px-6 text-[0.94rem] font-medium text-[#162420] transition-colors hover:bg-[#ECE9E0]",
                    FOCUS_DARK,
                  )}
                >
                  Get a quote <Icon name="arrowRight" size={16} strokeWidth={1.75} />
                </a>
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-white/25 bg-transparent px-5 text-[0.94rem] font-medium text-[#FCFBFA] transition-colors hover:border-[#C5A87A] hover:bg-white/[0.06]",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="phone" size={15} className="text-[#C5A87A]" />
                  <span className="tabular">{contact.phone.display}</span>
                </a>
              </div>

              <figure className="mt-9">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/15 bg-[#1D2F2A]">
                  <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 55vw, 100vw"
                    className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                    style={{ objectPosition: heroPhoto.focus }}
                  />
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.69rem] uppercase tracking-[0.09em] text-[#B2C0BA]">
                  <span>{s.shortTitle} · UK Commercial Operations</span>
                  <span>SIA Approved Contractor · NASDU {accreditations.nasdu.membership}</span>
                </figcaption>
              </figure>

              {s.deployChips && s.deployChips.length > 0 && (
                <div className="mt-7 border-t border-white/15 pt-5">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#C5A87A]">Sites we protect</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.deployChips.map((chip) => (
                      <li key={chip}>
                        <a
                          href="#where-we-deploy"
                          className={cn(
                            "inline-flex rounded-md border border-white/15 bg-[#1D2F2A] px-3 py-1.5 text-[0.84rem] text-[#FCFBFA] transition-colors hover:border-[#C5A87A]",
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

            {/* Right 5 cols: Crisp #FCFBFA Ivory Quick-Quote Card */}
            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#C5A87A] bg-[#FCFBFA] p-6 text-[#1A1E1D] sm:p-8">
                <div className="flex items-start justify-between gap-3 border-b border-[#E0DDD4] pb-5">
                  <div>
                    <h2 className={cn(SERIF, "text-[1.7rem] leading-tight text-[#1A1E1D]")}>Get a free quote</h2>
                    <p className="mt-1.5 text-[0.9rem] text-[#3F4744]">
                      Name, number and site postcode. We will call you back.
                    </p>
                  </div>
                  <span className="shrink-0 rounded border border-[#E0DDD4] bg-[#F5F3EE] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#525C58]">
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

      {/* ── 2. Quiet Credentials Strip with Muted Brass Hairlines ── */}
      <section aria-label="Verified accreditations" className="border-b border-[#E0DDD4] bg-[#FCFBFA]">
        <div className={WRAP}>
          <ul className="grid grid-cols-1 divide-y divide-[#E0DDD4] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <li className="py-6 sm:pr-6 lg:py-7">
              <span aria-hidden="true" className="mb-3 block h-[2px] w-7 bg-[#8C6D43]" />
              <a
                href={accreditations.sia.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn("group flex items-center gap-3.5", FOCUS_LIGHT)}
              >
                <span className="flex h-11 w-10 shrink-0 items-center justify-center rounded border border-[#E0DDD4] bg-[#F5F3EE] p-1">
                  <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-8 w-auto" />
                </span>
                <span>
                  <span className="block text-[0.92rem] font-medium text-[#1A1E1D] group-hover:underline">
                    SIA Approved Contractor
                  </span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#525C58]">
                    Home Office register ↗
                  </span>
                </span>
              </a>
            </li>
            <li className="py-6 sm:border-l sm:border-[#E0DDD4] sm:pl-6 lg:px-6 lg:py-7">
              <span aria-hidden="true" className="mb-3 block h-[2px] w-7 bg-[#8C6D43]" />
              <a
                href={accreditations.nasdu.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn("group flex items-center gap-3.5", FOCUS_LIGHT)}
              >
                <span className="flex h-11 w-14 shrink-0 items-center justify-center rounded border border-[#E0DDD4] bg-[#F5F3EE] px-1">
                  <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-auto w-full" />
                </span>
                <span>
                  <span className="block text-[0.92rem] font-medium text-[#1A1E1D] group-hover:underline">
                    NASDU {accreditations.nasdu.membership}
                  </span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#525C58]">
                    L2 Award handlers · cert ↗
                  </span>
                </span>
              </a>
            </li>
            <li className="py-6 sm:border-t sm:border-[#E0DDD4] sm:pr-6 lg:border-t-0 lg:px-6 lg:py-7">
              <span aria-hidden="true" className="mb-3 block h-[2px] w-7 bg-[#8C6D43]" />
              <Link href="/get-a-quote/" className={cn("group flex items-center gap-3.5", FOCUS_LIGHT)}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-[#E0DDD4] bg-[#F5F3EE] text-[#162420]">
                  <Icon name="doc" size={18} />
                </span>
                <span>
                  <span className="block text-[0.92rem] font-medium text-[#1A1E1D] group-hover:underline">
                    Free site risk assessment
                  </span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#525C58]">
                    Written quote in 48 hours
                  </span>
                </span>
              </Link>
            </li>
            <li className="py-6 sm:border-l sm:border-t sm:border-[#E0DDD4] sm:pl-6 lg:border-t-0 lg:py-7 lg:pl-6">
              <span aria-hidden="true" className="mb-3 block h-[2px] w-7 bg-[#8C6D43]" />
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-[#E0DDD4] bg-[#F5F3EE] text-[#162420]">
                  <Icon name="shield" size={18} />
                </span>
                <span>
                  <span className="block text-[0.92rem] font-medium text-[#1A1E1D]">BS 7858 vetted &amp; licensed</span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#525C58]">
                    24/7 UK control room
                  </span>
                </span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* ── 3. Quiet Christmas 2026 Brass-Accented Notice ── */}
      {showChristmasBanner && (
        <section aria-labelledby="heritage-xmas-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-14">
          <div className={WRAP}>
            <div className="rounded-lg border border-[#E0DDD4] border-l-2 border-l-[#8C6D43] bg-[#FCFBFA] p-7 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className={EYEBROW_LIGHT}>{christmas.eyebrow} · Shutdown Cover</p>
                  <h2
                    id="heritage-xmas-title"
                    className={cn(SERIF, "mt-2.5 text-[1.75rem] leading-tight text-[#1A1E1D]")}
                  >
                    {christmas.title}
                  </h2>
                  <p className="mt-2.5 max-w-2xl text-[0.95rem] leading-[1.68] text-[#3F4744]">{christmas.body}</p>
                  <ul className="mt-5 grid gap-4 border-t border-[#E0DDD4] pt-5 sm:grid-cols-3">
                    {christmas.dates.map((d) => (
                      <li key={d.title}>
                        <span className="block text-[0.87rem] font-medium text-[#1A1E1D]">{d.title}</span>
                        <span className="mt-0.5 block text-[0.83rem] leading-snug text-[#3F4744]">{d.body}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[0.82rem] text-[#525C58]">{christmas.footnote}</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                  <a
                    href="#quote"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#162420] px-6 text-[0.92rem] font-medium text-[#FCFBFA] transition-colors hover:bg-[#213630]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Book shutdown dates <Icon name="arrowRight" size={15} />
                  </a>
                  <Link
                    href="/christmas-security-dog-cover/"
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 hover:decoration-[#162420]",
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

      {/* ── 4. Dignified Asymmetric Editorial Split: How We Protect It ── */}
      <section aria-labelledby="protect-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-28">
        <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12 lg:gap-16")}>
          <div className="lg:col-span-7">
            <p className={EYEBROW_LIGHT}>{s.shortTitle} · Service Approach</p>
            <h2
              id="protect-title"
              className={cn(
                SERIF,
                "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] leading-[1.1] text-balance text-[#1A1E1D]",
              )}
            >
              {s.protect.heading}
            </h2>
            <div className="mt-7 max-w-2xl space-y-5 text-[1.03rem] leading-[1.76] text-[#3F4744]">
              {s.protect.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>

            {s.pricingBanner && (
              <div className="mt-9 rounded-lg border border-[#E0DDD4] border-l-2 border-l-[#8C6D43] bg-[#FCFBFA] p-7">
                <p className={cn(SERIF, "text-[1.55rem] leading-snug text-[#1A1E1D]")}>{s.pricingBanner.title}</p>
                <p className="mt-2.5 text-[0.95rem] leading-[1.68] text-[#3F4744]">
                  {s.pricingBanner.body} Need urgent cover tonight? Call our 24/7 control room on{" "}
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
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA]">
              <div className="relative aspect-[4/4] w-full overflow-hidden border-b border-[#E0DDD4] bg-[#EAE6DC]">
                <Image
                  src={altPhoto.src}
                  alt={altPhoto.alt}
                  fill
                  sizes="(min-width:1024px) 38vw, 100vw"
                  className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                  style={{ objectPosition: altPhoto.focus }}
                />
              </div>
              <div id={s.whereDetailed ? undefined : "where-we-deploy"} className="scroll-mt-28 p-6 sm:p-7">
                <p className={EYEBROW_LIGHT}>Where we deploy</p>
                <ul className="mt-4 divide-y divide-[#E0DDD4] border-t border-[#E0DDD4]">
                  {s.where.map((place, i) => (
                    <li key={place} className="flex items-baseline gap-3.5 py-3 text-[0.93rem] text-[#1A1E1D]">
                      <span className="font-mono text-[0.7rem] tabular text-[#7A5E36]">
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

      {/* ── 5. Where We Deploy Detailed ── */}
      {s.whereDetailed && (
        <section
          id="where-we-deploy"
          aria-labelledby="where-title"
          className="scroll-mt-24 border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-28"
        >
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className={EYEBROW_LIGHT}>Where We Deploy</p>
                <h2
                  id="where-title"
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-[#1A1E1D]",
                  )}
                >
                  {s.whereDetailed.heading}
                </h2>
              </div>
              {s.whereDetailed.intro && (
                <div className="lg:col-span-5">
                  <p className="text-[0.97rem] leading-[1.7] text-[#3F4744]">{s.whereDetailed.intro}</p>
                </div>
              )}
            </div>

            <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {s.whereDetailed.items.map((item, i) => (
                <li key={item.title} className="rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[0.72rem] font-medium tabular text-[#7A5E36]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-[#E0DDD4]" />
                  </div>
                  <h3 className={cn(SERIF, "mt-4 text-[1.4rem] leading-snug text-[#1A1E1D]")}>{item.title}</h3>
                  <p className="mt-2.5 text-[0.92rem] leading-[1.66] text-[#3F4744]">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── 6. Transparent Rates (Composed Ivory Cards) ── */}
      {s.pricing && (
        <section aria-labelledby="heritage-rates-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-28">
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className={EYEBROW_LIGHT}>Transparent Rates</p>
                <h2
                  id="heritage-rates-title"
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-[#1A1E1D]",
                  )}
                >
                  {isDogs ? "Patrol dog teams from £18.00 an hour" : "Hire a security guard from £17.90 an hour"}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.97rem] leading-[1.7] text-[#3F4744]">{pricing.note}</p>
              </div>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {pricingOrder.map((key, idx) => {
                const tier = pricing[key];
                return (
                  <div
                    key={key}
                    className={cn(
                      "flex flex-col rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-8 lg:p-10",
                      idx === 0 && "border-t-2 border-t-[#8C6D43]",
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className={EYEBROW_LIGHT}>{tier.subtitle}</p>
                        <h3 className={cn(SERIF, "mt-2 text-[1.75rem] leading-tight text-[#1A1E1D]")}>{tier.title}</h3>
                      </div>
                      <span className="rounded border border-[#E0DDD4] bg-[#F5F3EE] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#525C58]">
                        {key === "dog" ? "NASDU L2 K9" : "SIA licensed"}
                      </span>
                    </div>

                    <div className="mt-8 flex items-baseline gap-2">
                      <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#525C58]">From</span>
                      <span className={cn(SERIF, "tabular text-[2.95rem] leading-none text-[#1A1E1D]")}>
                        {tier.from}
                      </span>
                      <span className="font-mono text-[0.78rem] text-[#525C58]">/ hr</span>
                    </div>
                    <p className="mt-2 text-[0.9rem] text-[#3F4744]">{tier.range}</p>

                    <ul className="mt-7 space-y-3 border-t border-[#E0DDD4] pt-6 text-[0.94rem] text-[#3F4744]">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#8C6D43]" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                      <Link
                        href={tier.href}
                        className={cn(
                          "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 hover:decoration-[#162420]",
                          FOCUS_LIGHT,
                        )}
                      >
                        {tier.linkLabel} <Icon name="arrowRight" size={15} />
                      </Link>
                      <a
                        href="#quote"
                        className={cn(
                          "inline-flex h-10 items-center justify-center rounded-md border border-[#CCC7BA] px-4 text-[0.88rem] font-medium text-[#162420] transition-colors hover:border-[#162420] hover:bg-[#F5F3EE]",
                          FOCUS_LIGHT,
                        )}
                      >
                        Request quote
                      </a>
                    </div>
                  </div>
                );
              })}

              {pricingOrder.length === 1 && (
                <div className="flex flex-col rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-8 lg:p-10">
                  <p className={EYEBROW_LIGHT}>Free · No Obligation</p>
                  <h3 className={cn(SERIF, "mt-2 text-[1.75rem] leading-tight text-[#1A1E1D]")}>{freeCheck.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-[1.7] text-[#3F4744]">{freeCheck.body}</p>
                  <ol className="mt-6 space-y-4 border-t border-[#E0DDD4] pt-6">
                    {freeCheck.steps.map((step, i) => (
                      <li key={step.title} className="grid grid-cols-[28px_1fr] gap-3">
                        <span className="font-mono text-[0.72rem] tabular text-[#7A5E36]">0{i + 1}</span>
                        <span>
                          <span className="block font-medium text-[#1A1E1D]">{step.title}</span>
                          <span className="mt-0.5 block text-[0.9rem] text-[#3F4744]">{step.body}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-auto flex flex-wrap gap-3 pt-8">
                    <a
                      href="#quote"
                      data-surface="dark"
                      className={cn(
                        "inline-flex h-11 items-center gap-2 rounded-md bg-[#162420] px-5 text-[0.9rem] font-medium text-[#FCFBFA] hover:bg-[#213630]",
                        FOCUS_LIGHT,
                      )}
                    >
                      Book my free check <Icon name="arrowRight" size={15} />
                    </a>
                    <a
                      href={contact.phone.href}
                      className={cn(
                        "inline-flex h-11 items-center gap-2 rounded-md border border-[#CCC7BA] px-4 text-[0.9rem] font-medium tabular text-[#1A1E1D] hover:border-[#162420]",
                        FOCUS_LIGHT,
                      )}
                    >
                      <Icon name="phone" size={15} className="text-[#7A5E36]" /> {contact.phone.display}
                    </a>
                  </div>
                </div>
              )}
            </div>

            {pricingOrder.length === 2 && (
              <div className="mt-6 rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-8 lg:p-10">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className={EYEBROW_LIGHT}>Free · No Obligation</p>
                    <h3 className={cn(SERIF, "mt-2 text-[1.65rem] leading-tight text-[#1A1E1D]")}>{freeCheck.title}</h3>
                    <p className="mt-2 max-w-2xl text-[0.94rem] leading-relaxed text-[#3F4744]">{freeCheck.body}</p>
                  </div>
                  <a
                    href="#quote"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-11 shrink-0 items-center gap-2 rounded-md bg-[#162420] px-5 text-[0.9rem] font-medium text-[#FCFBFA] hover:bg-[#213630]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Book my free check <Icon name="arrowRight" size={15} />
                  </a>
                </div>
                <ol className="mt-8 grid gap-6 border-t border-[#E0DDD4] pt-7 sm:grid-cols-3">
                  {freeCheck.steps.map((step, i) => (
                    <li key={step.title}>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[0.72rem] tabular text-[#7A5E36]">0{i + 1}</span>
                        <span aria-hidden="true" className="h-px w-6 bg-[#E0DDD4]" />
                      </div>
                      <p className="mt-2.5 font-medium text-[#1A1E1D]">{step.title}</p>
                      <p className="mt-1 text-[0.9rem] leading-relaxed text-[#3F4744]">{step.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── 7. What's Included (Composed Ivory/Linen Split) ── */}
      <section aria-labelledby="included-title" className="border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="max-w-2xl">
            <p className={EYEBROW_LIGHT}>Scope of Service</p>
            <h2
              id="included-title"
              className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-[#1A1E1D]")}
            >
              What&apos;s included
            </h2>
          </div>

          <ol
            className={cn(
              "mt-14 grid gap-6",
              s.included.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3",
            )}
          >
            {s.included.map((item, i) => (
              <li key={item.title} className="rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] p-7">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.74rem] font-medium tabular text-[#7A5E36]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-[#E0DDD4]" />
                </div>
                <h3 className={cn(SERIF, "mt-4 text-[1.48rem] leading-snug text-[#1A1E1D]")}>{item.title}</h3>
                <p className="mt-2.5 text-[0.94rem] leading-[1.68] text-[#3F4744]">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 8. Extra Section (Retail Guarding — Asymmetric Editorial Split) ── */}
      {s.extra && (
        <section aria-labelledby="extra-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-28">
          <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12 lg:items-center")}>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#EAE6DC]">
                <Image
                  src={photos.handlerNight.src}
                  alt={photos.handlerNight.alt}
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                  style={{ objectPosition: photos.handlerNight.focus }}
                />
              </div>
            </div>
            <div className="lg:col-span-7 lg:pl-4">
              <p className={EYEBROW_LIGHT}>Shops, Shopping Centres &amp; Retail Parks</p>
              <h2
                id="extra-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-[#1A1E1D]")}
              >
                {s.extra.heading}
              </h2>
              <p className="mt-5 text-[1.05rem] leading-[1.7] text-[#1A1E1D]">{s.extra.intro}</p>
              <p className="mt-3.5 text-[0.97rem] leading-[1.72] text-[#3F4744]">{s.extra.body}</p>

              <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                {s.extra.items.map((item) => (
                  <li key={item.title} className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-5">
                    <span className="flex items-center gap-2.5 text-[0.98rem] font-medium text-[#1A1E1D]">
                      <Icon name="check" size={16} className="shrink-0 text-[#8C6D43]" />
                      {item.title}
                    </span>
                    <span className="mt-1.5 block text-[0.91rem] leading-[1.64] text-[#3F4744]">{item.body}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/get-a-quote/"
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-12 items-center gap-2.5 rounded-md bg-[#162420] px-6 text-[0.94rem] font-medium text-[#FCFBFA] transition-colors hover:bg-[#213630]",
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

      {/* ── 9. Why It Works ── */}
      {s.why && (
        <section aria-labelledby="why-title" className="border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-28">
          <div className={WRAP}>
            <div className="max-w-2xl">
              <p className={EYEBROW_LIGHT}>Why It Works</p>
              <h2
                id="why-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-[#1A1E1D]")}
              >
                {s.why.heading}
              </h2>
            </div>

            <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {s.why.items.map((item, i) => (
                <li
                  key={item.title}
                  className="rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#8C6D43] bg-[#F5F3EE] p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.72rem] font-medium tabular text-[#7A5E36]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon name={whyIcons[i] ?? "shield"} size={18} strokeWidth={1.6} className="text-[#162420]" />
                  </div>
                  <h3 className={cn(SERIF, "mt-4 text-[1.45rem] leading-snug text-[#1A1E1D]")}>{item.title}</h3>
                  <p className="mt-2.5 text-[0.94rem] leading-[1.68] text-[#3F4744]">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── 10. 4-Column Ivory Deployment Cards with Brass Numerals (01–04) ── */}
      {s.steps && (
        <section aria-labelledby="steps-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-28">
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className={EYEBROW_LIGHT}>Step by Step</p>
                <h2
                  id="steps-title"
                  className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-[#1A1E1D]")}
                >
                  {s.steps.heading}
                </h2>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <a
                  href="#quote"
                  className={cn(
                    "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 hover:decoration-[#162420]",
                    FOCUS_LIGHT,
                  )}
                >
                  Arrange a free site assessment <Icon name="arrowRight" size={15} />
                </a>
              </div>
            </div>

            <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {s.steps.items.map((step, i) => (
                <li
                  key={step.title}
                  className="flex flex-col rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#8C6D43] bg-[#FCFBFA] p-7 text-[#1A1E1D]"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[0.82rem] font-semibold tabular tracking-[0.1em] text-[#7A5E36]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-[#E0DDD4]" />
                  </div>
                  <h3 className={cn(SERIF, "mt-5 text-[1.45rem] leading-snug text-[#1A1E1D]")}>{step.title}</h3>
                  <p className="mt-3 text-[0.92rem] leading-[1.68] text-[#3F4744]">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── 11. When Clients Call (Asymmetric Editorial Split) ── */}
      {s.whenClientsCall && (
        <section aria-labelledby="when-title" className="border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-28">
          <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12")}>
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className={EYEBROW_LIGHT}>Common Requests</p>
                <h2
                  id="when-title"
                  className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3rem)] leading-[1.1] text-[#1A1E1D]")}
                >
                  When clients call us
                </h2>
                <p className="mt-4 text-[0.97rem] leading-[1.7] text-[#3F4744]">{s.whenClientsCall.intro}</p>
                <div className="mt-8 relative aspect-[4/3] overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#EAE6DC]">
                  <Image
                    src={photos[isDogs ? "dogUnitAudi" : "handlerStreet"].src}
                    alt={photos[isDogs ? "dogUnitAudi" : "handlerStreet"].alt}
                    fill
                    sizes="(min-width:1024px) 38vw, 100vw"
                    className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                    style={{ objectPosition: photos[isDogs ? "dogUnitAudi" : "handlerStreet"].focus }}
                  />
                </div>
                <div className="mt-7">
                  <a
                    href="#quote"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md bg-[#162420] px-5 text-[0.92rem] font-medium text-[#FCFBFA] hover:bg-[#213630]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Get a free quote <Icon name="arrowRight" size={15} />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="border-t border-[#E0DDD4]">
                {s.whenClientsCall.items.map((item, i) => (
                  <li key={item.title} className="grid gap-3 border-b border-[#E0DDD4] py-7 sm:grid-cols-[44px_1fr]">
                    <span className="font-mono text-[0.74rem] font-medium tabular text-[#7A5E36]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className={cn(SERIF, "text-[1.42rem] leading-snug text-[#1A1E1D]")}>{item.title}</h3>
                      <p className="mt-2 text-[0.95rem] leading-[1.68] text-[#3F4744]">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ── 12. SIGNATURE CENTERPIECE: Deep British Pine Governance, Assurance, Welfare & Control Room Band ── */}
      <section
        data-surface="dark"
        aria-labelledby="heritage-governance-title"
        className="bg-[#162420] py-20 text-[#FCFBFA] lg:py-28"
      >
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]" />
                <p className={EYEBROW_DARK}>Governance, Assurance &amp; Standards</p>
              </div>
              <h2
                id="heritage-governance-title"
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-balance text-[#FCFBFA]",
                )}
              >
                {s.assurance
                  ? s.assurance.heading
                  : s.showControlRoom
                    ? "Backed by a 24/7 UK control room and audited standards."
                    : "Audited accreditations, vetted personnel and calm command."}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.97rem] leading-[1.7] text-[#D4DCD8]">
                For {company.yearsProtecting} years, {company.name} ({company.legalName}, company no.{" "}
                {company.companyNumber}) has delivered verified, audited site protection across England and Scotland.
              </p>
            </div>
          </div>

          {/* Verified Accreditation Cards */}
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-white/15 bg-[#1D2F2A] p-7 transition-colors hover:border-[#C5A87A]",
                FOCUS_DARK,
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-14 items-center justify-center rounded-md bg-[#FCFBFA] px-3 py-1.5">
                  <Image
                    src={accreditations.sia.logo}
                    alt="SIA Approved Contractor logo"
                    width={101}
                    height={122}
                    className="h-10 w-auto object-contain"
                  />
                </span>
                <span className="rounded border border-white/15 bg-[#162420] px-2.5 py-1 font-mono text-[0.68rem] text-[#C5A87A]">
                  BOSESESC02
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-5 text-[1.45rem] leading-tight text-[#FCFBFA]")}>
                {accreditations.sia.name}
              </h3>
              <p className="mt-2.5 text-[0.92rem] leading-[1.66] text-[#D4DCD8]">
                Independently audited status confirming our screening, supervision and operational governance meet SIA
                standards.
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
                "group flex flex-col rounded-lg border border-white/15 bg-[#1D2F2A] p-7 transition-colors hover:border-[#C5A87A]",
                FOCUS_DARK,
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-14 items-center justify-center rounded-md bg-[#FCFBFA] px-3 py-1.5">
                  <Image
                    src={accreditations.nasdu.logo}
                    alt="NASDU Associate Company Member logo"
                    width={535}
                    height={210}
                    className="h-9 w-auto object-contain"
                  />
                </span>
                <span className="rounded border border-white/15 bg-[#162420] px-2.5 py-1 font-mono text-[0.68rem] text-[#C5A87A]">
                  {accreditations.nasdu.membership}
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-5 text-[1.45rem] leading-tight text-[#FCFBFA]")}>
                {accreditations.nasdu.name}
              </h3>
              <p className="mt-2.5 text-[0.92rem] leading-[1.66] text-[#D4DCD8]">
                Valid until {accreditations.nasdu.validUntil}. Handlers hold the {accreditations.nasdu.handlerAward}.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.88rem] font-medium text-[#C5A87A] group-hover:text-[#FCFBFA]">
                View membership certificate <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            <div className="flex flex-col rounded-lg border border-white/15 bg-[#1D2F2A] p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-14 items-center justify-center rounded-md bg-[#FCFBFA] px-3 py-1.5">
                  <Image
                    src={accreditations.ico.logo}
                    alt={accreditations.ico.name}
                    width={400}
                    height={225}
                    className="h-8 w-auto object-contain"
                  />
                </span>
                <span className="rounded border border-white/15 bg-[#162420] px-2.5 py-1 font-mono text-[0.68rem] text-[#C5A87A]">
                  BS 7858 · ICO
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-5 text-[1.45rem] leading-tight text-[#FCFBFA]")}>
                BS 7858 Vetted &amp; UK GDPR
              </h3>
              <p className="mt-2.5 text-[0.92rem] leading-[1.66] text-[#D4DCD8]">
                Every officer completes BS 7858 screening, Guard Dogs Act 1975 compliance where applicable, and ICO
                governed logging.
              </p>
            </div>
          </div>

          {/* Assurance Block (patrol-dogs) */}
          {s.assurance && (
            <div className="mt-10 grid gap-8 border-t border-white/15 pt-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className={EYEBROW_DARK}>Handler &amp; Canine Assurance</p>
                <div className="mt-4 space-y-4 text-[0.97rem] leading-[1.72] text-[#D4DCD8]">
                  {s.assurance.paragraphs.map((p) => (
                    <p key={p.slice(0, 30)}>{p}</p>
                  ))}
                </div>
                <div className="mt-7">
                  <Link
                    href="/k9-security/"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md bg-[#FCFBFA] px-5 text-[0.92rem] font-medium text-[#162420] transition-colors hover:bg-[#ECE9E0]",
                      FOCUS_DARK,
                    )}
                  >
                    How our K9 units work <Icon name="arrowRight" size={15} />
                  </Link>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {s.assurance.items.map((item) => (
                  <div key={item.title} className="rounded-lg border border-white/15 bg-[#1D2F2A] p-6">
                    <div className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A87A]" />
                      <h3 className="text-[1.02rem] font-medium text-[#FCFBFA]">{item.title}</h3>
                    </div>
                    <p className="mt-2.5 text-[0.9rem] leading-[1.64] text-[#D4DCD8]">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Working Dog Welfare inside Deep British Pine Centerpiece Band (patrol-dogs) */}
          {s.showWelfare && (
            <div className="mt-10 grid gap-10 rounded-lg border border-white/15 bg-[#1D2F2A] p-8 lg:grid-cols-12 lg:items-center lg:p-10">
              <div className="lg:col-span-7">
                <p className={EYEBROW_DARK}>Working Dog Welfare</p>
                <h3 className={cn(SERIF, "mt-3 text-[clamp(1.7rem,1.2rem+1.4vw,2.35rem)] leading-[1.14] text-[#FCFBFA]")}>
                  Working dogs, treated as professionals.
                </h3>
                <p className="mt-3 max-w-xl text-[0.96rem] leading-[1.7] text-[#D4DCD8]">
                  Every Pristine FM deployment follows strict welfare and legal standards. Our dogs are cared for by
                  dedicated handlers and operate from purpose-fitted K9 vehicles across every shift.
                </p>
                <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-white/15 pt-7 sm:grid-cols-2">
                  {welfarePoints.map((w) => (
                    <div key={w.title}>
                      <dt className="flex items-center gap-2 text-[0.98rem] font-medium text-[#FCFBFA]">
                        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A87A]" />
                        {w.title}
                      </dt>
                      <dd className="mt-1.5 text-[0.9rem] leading-[1.64] text-[#D4DCD8]">{w.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-5">
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/15 bg-[#162420] lg:aspect-[4/5]">
                    <Image
                      src={photos.kennels.src}
                      alt={photos.kennels.alt}
                      fill
                      sizes="(min-width:1024px) 36vw, 100vw"
                      className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                      style={{ objectPosition: photos.kennels.focus }}
                    />
                  </div>
                  <figcaption className="mt-2.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#B2C0BA]">
                    Purpose-fitted K9 vehicle · Ventilated kennels, fresh water &amp; first aid
                  </figcaption>
                </figure>
              </div>
            </div>
          )}

          {/* 24/7 Control Room & Shift Record inside Pine Centerpiece Band (waking-watch & fire-marshals) */}
          {s.showControlRoom && (
            <div className="mt-10 grid gap-10 border-t border-white/15 pt-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className={EYEBROW_DARK}>Round-the-Clock Oversight</p>
                <h3 className={cn(SERIF, "mt-3 text-[clamp(1.7rem,1.2rem+1.4vw,2.4rem)] leading-[1.12] text-[#FCFBFA]")}>
                  Backed by a 24/7 control room
                </h3>
                <p className="mt-4 text-[0.96rem] leading-[1.7] text-[#D4DCD8]">
                  Every patrol and check is logged, and our control room is available around the clock if something goes
                  wrong at 2am. Officers can also keep the building secure while they patrol, so one team covers both
                  fire safety and security.
                </p>
                <div className="mt-7">
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center gap-2.5 rounded-md bg-[#FCFBFA] px-6 text-[0.94rem] font-medium tabular text-[#162420] transition-colors hover:bg-[#ECE9E0]",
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
                  className="rounded-lg border border-white/15 bg-[#1D2F2A] p-7 sm:p-8"
                >
                  <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-[0.72rem] uppercase tracking-[0.1em]">
                    <span className="text-[#B2C0BA]">Shift record</span>
                    <span className="flex items-center gap-2 text-[#C5A87A]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C5A87A]" aria-hidden="true" /> 24/7 active
                    </span>
                  </div>
                  <ul className="divide-y divide-white/12">
                    {SHIFT_RECORD.map(([k, v]) => (
                      <li key={k} className="grid grid-cols-[96px_1fr] gap-4 py-4 text-[0.93rem]">
                        <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-[#C5A87A]">
                          {k}
                        </span>
                        <span className="text-[#D4DCD8]">{v}</span>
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
        <section aria-labelledby="upsell-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="grid gap-10 rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-7 lg:grid-cols-12 lg:items-center lg:p-10">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#EAE6DC]">
                  <Image
                    src={photos.handlerStreet.src}
                    alt={photos.handlerStreet.alt}
                    fill
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                    style={{ objectPosition: photos.handlerStreet.focus }}
                  />
                </div>
              </div>
              <div className="lg:col-span-7">
                <p className={EYEBROW_LIGHT}>K9 Support</p>
                <h2
                  id="upsell-title"
                  className={cn(SERIF, "mt-3 text-[clamp(1.85rem,1.25rem+1.8vw,2.75rem)] leading-[1.1] text-[#1A1E1D]")}
                >
                  Add a dog team
                </h2>
                <p className="mt-4 max-w-xl text-[0.97rem] leading-[1.7] text-[#3F4744]">
                  For large, isolated or high-risk sites, a K9 patrol unit can support intrusion detection and help
                  deter unauthorised access, especially overnight and at weekends. Dog teams can work on their own or
                  alongside your officers, under the same account manager and control room.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/k9-security/"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md bg-[#162420] px-5 text-[0.92rem] font-medium text-[#FCFBFA] hover:bg-[#213630]",
                      FOCUS_LIGHT,
                    )}
                  >
                    K9 security <Icon name="arrowRight" size={15} />
                  </Link>
                  <Link
                    href="/patrol-dogs/"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md border border-[#CCC7BA] bg-[#F5F3EE] px-5 text-[0.92rem] font-medium text-[#162420] hover:border-[#162420]",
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

      {/* ── 14. Compare Before You Procure (patrol-dogs) ── */}
      {s.showCompare && (
        <section aria-labelledby="compare-title" className="border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-28">
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className={EYEBROW_LIGHT}>Procurement Due Diligence</p>
                <h2
                  id="compare-title"
                  className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.1] text-[#1A1E1D]")}
                >
                  Compare before you procure
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.96rem] leading-[1.7] text-[#3F4744]">
                  Many security brokers win contracts on a headline rate and then cut corners on vetting, supervision
                  and kit. Compare how our standards protect your site and your audit trail.
                </p>
              </div>
            </div>

            <div className="mt-12 overflow-hidden rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#8C6D43] bg-[#F5F3EE]">
              <div className="hidden grid-cols-[1fr_1.4fr_1.4fr] border-b border-[#E0DDD4] bg-[#ECE9E0] px-7 py-4 font-mono text-[0.72rem] uppercase tracking-[0.1em] md:grid">
                <div className="text-[#525C58]">Criteria</div>
                <div className="pl-8 text-[#162420]">Pristine FM standard</div>
                <div className="pl-8 text-[#525C58]">Low-cost agency or broker</div>
              </div>
              <div className="divide-y divide-[#E0DDD4] bg-[#FCFBFA]">
                {compareRows.map((row) => (
                  <div
                    key={row.criterion}
                    className="grid px-7 md:grid-cols-[1fr_1.4fr_1.4fr] md:divide-x md:divide-[#E0DDD4]"
                  >
                    <div className={cn(SERIF, "pb-2 pt-7 text-[1.35rem] leading-snug text-[#1A1E1D] md:py-7 md:pr-6")}>
                      {row.criterion}
                    </div>
                    <div className="flex gap-3.5 py-4 md:px-8 md:py-7">
                      <span
                        data-surface="dark"
                        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#162420] text-[#FCFBFA]"
                      >
                        <Icon name="check" size={13} strokeWidth={2.5} />
                      </span>
                      <span>
                        <span className="block font-medium text-[#1A1E1D]">{row.ours.title}</span>
                        <span className="mt-1 block text-[0.92rem] leading-relaxed text-[#3F4744]">
                          {row.ours.body}
                        </span>
                      </span>
                    </div>
                    <div className="flex gap-3.5 pb-7 pt-2 md:py-7 md:pl-8">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[#CCC7BA] text-[#525C58]">
                        <Icon name="close" size={12} strokeWidth={2.2} />
                      </span>
                      <span>
                        <span className="block font-medium text-[#3F4744]">{row.theirs.title}</span>
                        <span className="mt-1 block text-[0.92rem] leading-relaxed text-[#525C58]">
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

      {/* ── 15. Hairline Brass-Accented FAQ Accordion ── */}
      <section aria-labelledby="faq-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-28">
        <div className={cn(WRAP, "grid gap-12 lg:grid-cols-12")}>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className={EYEBROW_LIGHT}>Common Questions</p>
              <h2
                id="faq-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(1.9rem,1.25rem+2vw,2.75rem)] leading-[1.12] text-[#1A1E1D]")}
              >
                {s.shortTitle} FAQs
              </h2>
              <p className="mt-4 text-[0.96rem] leading-[1.7] text-[#3F4744]">
                Need an immediate answer or short-notice cover? Call our 24/7 UK control room on{" "}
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
            <HeritageServiceFaq faqs={s.faqs} />
          </div>
        </div>
      </section>

      {/* ── 16. Related Guides (patrol-dogs) ── */}
      {isDogs && guides.length > 0 && (
        <section aria-labelledby="guides-title" className="border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-24">
          <div className={WRAP}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className={EYEBROW_LIGHT}>Practical Buyer Guides</p>
                <h2
                  id="guides-title"
                  className={cn(SERIF, "mt-3 text-[clamp(1.85rem,1.25rem+1.8vw,2.65rem)] leading-[1.12] text-[#1A1E1D]")}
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

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {guides.map((g) => {
                const ph = photos[g.cover];
                return (
                  <Link
                    key={g.slug}
                    href={`/${g.slug}/`}
                    className={cn(
                      "group flex flex-col overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] transition-colors hover:border-[#8C6D43]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E0DDD4] bg-[#EAE6DC]">
                      <Image
                        src={ph.src}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 31vw, 100vw"
                        className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                        style={{ objectPosition: ph.focus }}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#525C58]">
                        {g.category}
                        {g.publishedLabel ? ` · ${g.publishedLabel}` : ""}
                        {g.readMinutes ? ` · ${g.readMinutes} min` : ""}
                      </p>
                      <h3 className={cn(SERIF, "mt-3 text-[1.42rem] leading-snug text-[#1A1E1D]")}>{g.title}</h3>
                      {g.description && (
                        <p className="mt-2.5 line-clamp-3 text-[0.92rem] leading-[1.64] text-[#3F4744]">
                          {g.description}
                        </p>
                      )}
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.88rem] font-medium text-[#162420]">
                        Read guide <Icon name="arrowRight" size={14} className="text-[#8C6D43]" />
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
      <section
        aria-labelledby="related-title"
        className={cn(
          "border-b border-[#E0DDD4] py-20 lg:py-24",
          isDogs && guides.length > 0 ? "bg-[#F5F3EE]" : "bg-[#FCFBFA]",
        )}
      >
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={EYEBROW_LIGHT}>Explore</p>
              <h2
                id="related-title"
                className={cn(SERIF, "mt-3 text-[clamp(1.85rem,1.25rem+1.8vw,2.65rem)] leading-[1.12] text-[#1A1E1D]")}
              >
                Related services
              </h2>
            </div>
            <Link
              href="/services/"
              className={cn(
                "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 hover:decoration-[#162420]",
                FOCUS_LIGHT,
              )}
            >
              All services <Icon name="arrowRight" size={15} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {related.map((card) => {
              const ph = photos[card.image];
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] transition-colors hover:border-[#8C6D43]",
                    FOCUS_LIGHT,
                  )}
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E0DDD4] bg-[#EAE6DC]">
                    <Image
                      src={ph.src}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 31vw, 100vw"
                      className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                      style={{ objectPosition: ph.focus }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className={cn(SERIF, "text-[1.48rem] leading-snug text-[#1A1E1D]")}>{card.title}</h3>
                    <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#3F4744]">{card.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.88rem] font-medium text-[#162420]">
                      Find out more <Icon name="arrowRight" size={14} className="text-[#8C6D43]" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 18. Composed Ivory Closing Consultation Block ── */}
      <section id="quote" aria-labelledby="quote-title" className="scroll-mt-24 bg-[#F5F3EE] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#8C6D43] bg-[#FCFBFA] p-7 sm:p-10 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className={EYEBROW_LIGHT}>Free Site Risk Assessment · 48-Hour Written Quote</p>
                <h2
                  id="quote-title"
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(2rem,1.3rem+2.2vw,3.1rem)] leading-[1.08] text-balance text-[#1A1E1D]",
                  )}
                >
                  Get a quote for your site
                </h2>
                <p className="mt-4 max-w-xl text-[1rem] leading-[1.7] text-[#3F4744]">
                  Leave your name, number and site postcode. We will call you back, book your free site risk assessment
                  check and send a tailored quote within 48 hours.
                </p>

                <ol className="mt-9 grid gap-4 sm:grid-cols-2">
                  {processSteps.map((step, i) => (
                    <li key={step.title} className="rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] p-5">
                      <span className="font-mono text-[0.7rem] font-medium tabular text-[#7A5E36]">0{i + 1}</span>
                      <p className="mt-1.5 text-[0.95rem] font-medium text-[#1A1E1D]">{step.title}</p>
                      <p className="mt-1 text-[0.87rem] leading-relaxed text-[#3F4744]">{step.body}</p>
                    </li>
                  ))}
                </ol>

                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#E0DDD4] pt-7">
                  <a href={contact.phone.href} className={cn("group", FOCUS_LIGHT)}>
                    <span className={EYEBROW_LIGHT}>Need cover tonight? Call</span>
                    <span className={cn(SERIF, "mt-1 block text-[2.1rem] leading-none tabular text-[#162420]")}>
                      {contact.phone.display}
                    </span>
                  </a>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-2 text-[0.9rem] font-medium text-[#3F4744] transition-colors hover:text-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="whatsapp" size={17} className="text-[#15803d]" />
                    Or message the control room on WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <div className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-6 sm:p-8">
                  <div className="border-b border-[#E0DDD4] pb-4">
                    <p className={cn(SERIF, "text-[1.6rem] leading-tight text-[#1A1E1D]")}>Arrange a site quote</p>
                    <p className="mt-1 text-[0.88rem] text-[#3F4744]">
                      Tailored written quote within 48 hours of your free assessment.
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
