"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSiteTheme } from "@/components/theme/ThemeProvider";
import { PageHero } from "@/components/sections/PageHero";
import { CoverageSection, NumberedGrid, ProcessSection, QuoteCta } from "@/components/sections/shared";
import { Credentials } from "@/components/sections/Credentials";
import { CoverageMap } from "@/components/sections/CoverageMap";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/media/ParallaxImage";
import { Icon, type IconName } from "@/components/ui/Icon";
import {
  accreditations,
  company,
  contact,
  coverageAreas,
  offices,
  processSteps,
  whatsappLink,
} from "@/content/site";
import { manchesterHub } from "@/content/manchester";
import { photos } from "@/content/media";
import { cn } from "@/lib/cn";

const principles: readonly { title: string; body: string; icon: IconName }[] = [
  { title: "We actually show up", body: "Consistent, dependable cover. Every shift, every site.", icon: "check" },
  { title: "24/7 support", body: "Need help at 2am on a Sunday? The control room is there round the clock.", icon: "clock" },
  { title: "Vetted, trained staff", body: "Background-checked, properly trained and regularly assessed.", icon: "users" },
  {
    title: "SIA Approved Contractor",
    body: "Independent proof that our governance and service delivery meet the standard.",
    icon: "shield",
  },
  { title: "One point of contact", body: "A dedicated account manager overseeing everything.", icon: "radio" },
];

const operationalStandards: readonly { code: string; title: string; body: string; icon: IconName }[] = [
  {
    code: "BS 7858",
    title: "BS 7858 vetted",
    body: "Officers and handlers are BS 7858 vetted, with SIA licence verification and right-to-work checks.",
    icon: "shield",
  },
  {
    code: "GDA 1975 · BS 8517-1",
    title: "Guard Dogs Act 1975",
    body: "Dogs stay under the handler’s direct control at all times, never roam free, and warning signs go up at site entrances.",
    icon: "paw",
  },
  {
    code: "K9 FLEET",
    title: "Purpose-fitted K9 vehicles",
    body: "Ventilated, temperature-managed kennelling, fresh water and first-aid equipment carried on every deployment.",
    icon: "van",
  },
];

const officeCodes: Record<string, string> = {
  London: "LON · HQ",
  Manchester: "MAN · HUB",
  Wetherby: "WET · NORTH",
};

/* ═══════════════════════════════════════════════════════════════════════════
   THEME 1 — CLASSIC (Refined Dark Obsidian + White Daylight Sections)
   ═══════════════════════════════════════════════════════════════════════════ */

function ClassicAbout() {
  return (
    <>
      <PageHero
        title="About Pristine FM"
        eyebrow="Who we are"
        intro="17 years of security that turns up, does the job properly and keeps clients coming back."
        image="handlerNightBond"
        crumbs={[{ name: "About", path: "/about-us/" }]}
        primaryCta={{ label: "Get a quote", href: "/get-a-quote/" }}
      />

      <Section tone="bone" aria-labelledby="who-title">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading id="who-title" tone="light" eyebrow="Our story" title="Who we are" />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-graphite-muted">
              <p className="font-display text-[clamp(1.4rem,1rem+1.2vw,2rem)] leading-snug tracking-[-0.015em] text-graphite">
                For {company.yearsProtecting} years, {company.name} has protected sites across Northern England, the
                Midlands, Scotland and Greater London.
              </p>
              <p>
                Today our teams also cover Bristol, Norwich and selected areas of the South. We are an SIA Approved
                Contractor, and K9 patrol dog units now lead what we do.
              </p>
              <p>
                We are not the biggest security company, and we are not trying to be. We are the partner businesses
                choose when they are tired of contractors who overpromise and underdeliver.
              </p>
              <p>
                Every officer and handler is vetted, licensed, trained and properly managed. Every client gets a
                dedicated account manager and a 24/7 control room, supported by our offices in London,{" "}
                <Link
                  href="/manchester/"
                  className="font-semibold text-graphite underline underline-offset-4 transition-colors hover:text-graphite-muted"
                >
                  Manchester ({manchesterHub.postcode})
                </Link>{" "}
                and Wetherby.
              </p>
            </Reveal>
            <Reveal delay={0.18} className="mt-8">
              <Link
                href="/manchester/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-graphite underline underline-offset-4 transition-colors hover:text-graphite-muted"
              >
                Explore our Greater Manchester operations hub
                <Icon name="arrowRight" size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <ParallaxImage
                photo={photos.handlerNight}
                alt="Licensed security dog handler in a K9 security vest"
                className="aspect-[4/5] rounded-2xl"
                sizes="(min-width:1024px) 40vw, 100vw"
              />
            </Reveal>
            <Reveal
              delay={0.15}
              className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-graphite/12 pt-4 text-sm text-graphite-muted"
            >
              <span className="font-semibold text-graphite">
                {company.yearsProtecting} years protecting UK commercial sites
              </span>
              <Link
                href="/manchester/"
                className="font-label text-graphite-muted transition-colors hover:text-graphite"
              >
                London · Manchester · Wetherby
              </Link>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="night" grid aria-labelledby="different-title">
        <div className="wrap">
          <SectionHeading id="different-title" eyebrow="The Pristine FM difference" title="What makes us different" />
          <div className="mt-14">
            <NumberedGrid
              items={principles}
              columns={3}
              icons={principles.map((p) => p.icon)}
            />
          </div>
        </div>
      </Section>

      <Credentials index="03" />
      <CoverageSection />
      <ProcessSection image="dogUnitDusk" />
      <QuoteCta title="Need a site covered tonight?" image="handlerStreet" />
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   THEME 2 — MINIMAL (Warm Alabaster Editorial Journal)
   ═══════════════════════════════════════════════════════════════════════════ */

function MinimalAbout() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
  const META = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#5C5C5C]";
  const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]";
  const portrait = photos.handlerNight;

  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
      {/* Serene Editorial Opening with Framed Handler Photograph */}
      <section aria-labelledby="minimal-about-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] pb-18 pt-12 lg:pb-24 lg:pt-16">
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#5C5C5C]">
            <Link href="/" className={cn("transition-colors hover:text-[#171717]", FOCUS)}>
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#171717]">About</span>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className={META}>Who we are · SIA Approved Contractor</p>
              <h1
                id="minimal-about-title"
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.6rem,1.6rem+3.4vw,4.5rem)] leading-[1.04] text-balance text-[#171717]",
                )}
              >
                About Pristine FM
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-[1.08rem] leading-[1.72] text-[#4A4A4A]">
                {company.yearsProtecting} years of security that turns up, does the job properly and keeps clients
                coming back — across Northern England, the Midlands, Scotland, Greater London, Bristol and Norwich.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/get-a-quote/"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#171717] px-6 text-[0.94rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                    FOCUS,
                  )}
                >
                  Get a quote
                  <Icon name="arrowRight" size={16} />
                </Link>
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-[#D6D3CB] bg-[#FFFFFF] px-6 text-[0.94rem] font-medium tabular text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F3F1EC]",
                    FOCUS,
                  )}
                >
                  <Icon name="phone" size={15} className="text-[#4A4A4A]" />
                  {contact.phone.display}
                </a>
              </div>

              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-[#E6E4DE] pt-7">
                <div>
                  <dt className={META}>Experience</dt>
                  <dd className={cn(SERIF, "mt-1.5 text-[1.8rem] tabular text-[#171717]")}>{company.yearsProtecting} years</dd>
                </div>
                <div>
                  <dt className={META}>UK Offices</dt>
                  <dd className={cn(SERIF, "mt-1.5 text-[1.8rem] tabular text-[#171717]")}>3 hubs</dd>
                </div>
                <div>
                  <dt className={META}>Control Room</dt>
                  <dd className={cn(SERIF, "mt-1.5 text-[1.8rem] tabular text-[#171717]")}>24 / 7</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <figure className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#F3F1EC]">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 38vw, 100vw"
                    className="object-cover [filter:saturate(0.86)_contrast(1.03)]"
                    style={{ objectPosition: portrait.focus }}
                  />
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 pb-1 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                  <span>{company.yearsProtecting} years protecting UK sites</span>
                  <span>London · Manchester · Wetherby</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Clean 2-Column Company Narrative */}
      <section aria-labelledby="minimal-story-title" className="border-b border-[#E6E4DE] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className={META}>01 · Our Story</p>
              <h2
                id="minimal-story-title"
                className={cn(
                  SERIF,
                  "mt-3.5 text-[clamp(2rem,1.3rem+2.1vw,3.1rem)] leading-[1.08] text-balance text-[#171717]",
                )}
              >
                {company.yearsProtecting} years protecting UK sites.
              </h2>
              <p className="mt-5 font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                {company.legalName} · Company No. {company.companyNumber}
              </p>
            </div>

            <div className="space-y-5 text-[1.04rem] leading-[1.76] text-[#4A4A4A] lg:col-span-7">
              <p className={cn(SERIF, "text-[1.45rem] leading-[1.36] text-[#171717]")}>
                For {company.yearsProtecting} years, {company.name} has protected sites across Northern England, the
                Midlands, Scotland and Greater London.
              </p>
              <p>
                Today our teams also cover Bristol, Norwich and selected areas of the South. We are an SIA Approved
                Contractor, and K9 patrol dog units now lead what we do.
              </p>
              <p>
                We are not the biggest security company, and we are not trying to be. We are the partner businesses
                choose when they are tired of contractors who overpromise and underdeliver.
              </p>
              <p>
                Every officer and handler is vetted, licensed, trained and properly managed. Every client gets a
                dedicated account manager and a 24/7 control room, supported by our offices in London,{" "}
                <Link
                  href="/manchester/"
                  className={cn(
                    "font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]",
                    FOCUS,
                  )}
                >
                  Manchester ({manchesterHub.postcode})
                </Link>{" "}
                and Wetherby.
              </p>
              <div className="pt-3">
                <Link
                  href="/manchester/"
                  className={cn(
                    "inline-flex items-center gap-2 text-[0.94rem] font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]",
                    FOCUS,
                  )}
                >
                  Explore our Greater Manchester operations hub
                  <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline 5-Point Principles List */}
      <section aria-labelledby="minimal-principles-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className={META}>02 · The Pristine FM Difference</p>
              <h2
                id="minimal-principles-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(1.95rem,1.25rem+1.9vw,2.85rem)] leading-[1.08] text-[#171717]")}
              >
                What makes us different.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-[1.7] text-[#4A4A4A]">
                Straightforward operations built on attendance, vetting and direct accountability.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ol className="border-t border-[#E6E4DE]">
                {principles.map((p, i) => (
                  <li
                    key={p.title}
                    className="grid gap-3 border-b border-[#E6E4DE] py-6 sm:grid-cols-[44px_1fr_1.2fr] sm:items-baseline sm:gap-6"
                  >
                    <span className="font-mono text-[0.74rem] tabular text-[#5C5C5C]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className={cn(SERIF, "text-[1.4rem] leading-snug text-[#171717]")}>{p.title}</h3>
                    <p className="text-[0.96rem] leading-[1.68] text-[#4A4A4A]">{p.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Framed White SIA / NASDU / ICO Verification Cards */}
      <section aria-labelledby="minimal-accreditations-title" className="border-b border-[#E6E4DE] bg-[#F3F1EC] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-2xl">
            <p className={META}>03 · Experience &amp; Accreditation</p>
            <h2
              id="minimal-accreditations-title"
              className={cn(SERIF, "mt-3.5 text-[clamp(1.95rem,1.25rem+1.9vw,2.9rem)] leading-[1.08] text-[#171717]")}
            >
              Approved, accredited and accountable.
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#4A4A4A]">
              Every accreditation below can be checked directly at source.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7 transition-colors hover:border-[#171717]",
                FOCUS,
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-16 items-center">
                  <Image
                    src={accreditations.sia.logo}
                    alt="SIA Approved Contractor logo"
                    width={101}
                    height={122}
                    className="h-14 w-auto object-contain"
                  />
                </span>
                <span className="rounded bg-[#F3F1EC] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#4A4A4A]">
                  Ref BOSESESC02
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-6 text-[1.45rem] leading-tight text-[#171717]")}>
                {accreditations.sia.name}
              </h3>
              <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#4A4A4A]">
                Independent proof that our governance and service delivery meet the Security Industry Authority standard.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.88rem] font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 group-hover:decoration-[#171717]">
                Verify on the Home Office register <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7 transition-colors hover:border-[#171717]",
                FOCUS,
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-16 items-center">
                  <Image
                    src={accreditations.nasdu.logo}
                    alt="NASDU Associate Company Member logo"
                    width={535}
                    height={210}
                    className="h-11 w-auto object-contain"
                  />
                </span>
                <span className="rounded bg-[#F3F1EC] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#4A4A4A]">
                  {accreditations.nasdu.membership}
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-6 text-[1.45rem] leading-tight text-[#171717]")}>
                {accreditations.nasdu.name}
              </h3>
              <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#4A4A4A]">
                Valid until {accreditations.nasdu.validUntil}. Our handlers hold the {accreditations.nasdu.handlerAward}.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.88rem] font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 group-hover:decoration-[#171717]">
                View membership certificate <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            <div className="flex flex-col rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7">
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-16 items-center">
                  <Image
                    src={accreditations.ico.logo}
                    alt="ICO registered logo"
                    width={400}
                    height={225}
                    className="h-9 w-auto object-contain"
                  />
                </span>
                <span className="rounded bg-[#F3F1EC] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#4A4A4A]">
                  UK GDPR
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-6 text-[1.45rem] leading-tight text-[#171717]")}>ICO Registered</h3>
              <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#4A4A4A]">
                Registered with the Information Commissioner&apos;s Office. Personal data is handled under the UK GDPR and
                the Data Protection Act 2018.
              </p>
            </div>
          </div>

          <ul className="mt-8 grid gap-6 border-t border-[#E6E4DE] pt-8 md:grid-cols-3">
            {operationalStandards.map((s) => (
              <li key={s.title} className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-6">
                <p className={META}>{s.code}</p>
                <h3 className="mt-2.5 text-[1.02rem] font-semibold text-[#171717]">{s.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-[1.65] text-[#4A4A4A]">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Flat Warm-Stone CoverageMap + 3 Regional Offices */}
      <section aria-labelledby="minimal-coverage-title" className="border-b border-[#E6E4DE] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className={META}>04 · UK Coverage</p>
              <h2
                id="minimal-coverage-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(1.95rem,1.25rem+1.9vw,2.9rem)] leading-[1.08] text-[#171717]")}
              >
                Local teams. National reach.
              </h2>
              <p className="mt-4 max-w-xl text-[0.97rem] leading-[1.7] text-[#4A4A4A]">
                Trained officers and handlers ready to deploy across England and Scotland — from Aberdeen to Bristol and
                Norwich — coordinated from our offices in London, Manchester and Wetherby.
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
                        className={cn(
                          "flex w-full items-center gap-2.5 border-b border-[#E6E4DE] py-3 text-left text-[0.92rem] transition-colors",
                          isActive ? "font-medium text-[#171717]" : "text-[#4A4A4A] hover:text-[#171717]",
                          FOCUS,
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 rounded-full",
                            isActive ? "bg-[#171717]" : "bg-[#C7C3B9]",
                          )}
                        />
                        {area}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <ul className="mt-9 grid gap-4 sm:grid-cols-3" aria-label="Regional offices">
                {offices.map((office) => (
                  <li key={office.city} className="flex flex-col rounded-lg border border-[#E6E4DE] bg-[#FAF9F6] p-5">
                    <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#171717]">
                      {office.city}
                    </p>
                    <address className="mt-2.5 text-[0.86rem] not-italic leading-relaxed text-[#4A4A4A]">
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
                          "mt-auto inline-flex items-center gap-1 pt-4 text-[0.84rem] font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]",
                          FOCUS,
                        )}
                      >
                        Manchester page <Icon name="arrowRight" size={13} />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="mx-auto w-full max-w-[450px] rounded-lg border border-[#E6E4DE] bg-[#F3F1EC] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-[#E6E4DE] pb-3">
                  <span className={META}>Operational Footprint</span>
                  <span className="font-mono text-[0.72rem] text-[#171717]">
                    {activeRegion ?? "England & Scotland"}
                  </span>
                </div>
                <div className="mt-5">
                  <CoverageMap active={activeRegion} onHover={setActiveRegion} tone="light" />
                </div>
                <div className="mt-4 flex items-center justify-center gap-6 border-t border-[#E6E4DE] pt-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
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
        </div>
      </section>

      {/* Horizontal 4-Step Process Bar */}
      <section aria-labelledby="minimal-about-process" className="border-b border-[#E6E4DE] bg-[#F3F1EC] py-16 lg:py-20">
        <div className={WRAP}>
          <p className={META}>05 · How It Works</p>
          <h2
            id="minimal-about-process"
            className={cn(SERIF, "mt-3 text-[clamp(1.85rem,1.2rem+1.8vw,2.65rem)] leading-[1.1] text-[#171717]")}
          >
            From first call to boots on site.
          </h2>
          <ol className="mt-10 grid gap-8 border-t border-[#E6E4DE] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title}>
                <span className="font-mono text-[0.74rem] tabular text-[#5C5C5C]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className={cn(SERIF, "mt-3 text-[1.35rem] leading-snug text-[#171717]")}>{step.title}</h3>
                <p className="mt-2 text-[0.93rem] leading-[1.66] text-[#4A4A4A]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quiet White Closing Consultation Card */}
      <section aria-labelledby="minimal-about-cta" className="bg-[#FAF9F6] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 sm:p-12 lg:p-14">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className={META}>Free site risk assessment check</p>
                <h2
                  id="minimal-about-cta"
                  className={cn(SERIF, "mt-3.5 text-[clamp(1.95rem,1.25rem+2.1vw,3rem)] leading-[1.08] text-[#171717]")}
                >
                  Need a site covered tonight?
                </h2>
                <p className="mt-4 max-w-xl text-[1rem] leading-[1.7] text-[#4A4A4A]">
                  Speak directly with our 24/7 UK control room or request a free site risk assessment and receive a
                  written quote within 48 hours.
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
                      "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#D6D3CB] px-5 text-[0.94rem] font-medium tabular text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F3F1EC]",
                      FOCUS,
                    )}
                  >
                    <Icon name="phone" size={15} className="text-[#4A4A4A]" />
                    {contact.phone.display}
                  </a>
                </div>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("inline-flex items-center gap-2 pt-1 text-[0.88rem] text-[#4A4A4A] hover:text-[#171717]", FOCUS)}
                >
                  <Icon name="whatsapp" size={16} className="text-[#4A4A4A]" />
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

/* ═══════════════════════════════════════════════════════════════════════════
   THEME 3 — CORPORATE (British Institutional Navy B2B Portal)
   ═══════════════════════════════════════════════════════════════════════════ */

function CorporateAbout() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const HEADING =
    "font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] font-bold tracking-[-0.025em]";
  const EYEBROW_LIGHT = "font-mono text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[#4B5C73]";
  const EYEBROW_DARK = "font-mono text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[#CBD5E1]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1F36]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";
  const portrait = photos.handlerNight;
  const otherOffices = offices.filter((o) => o.city !== "Manchester");

  return (
    <div className="bg-[#FFFFFF] text-[#0F1F36] antialiased selection:bg-[#0F1F36] selection:text-[#FFFFFF]">
      {/* Full-Width Deep British Navy Hero Banner */}
      <section
        data-surface="dark"
        aria-labelledby="corporate-about-title"
        className="bg-[#0F1F36] py-14 text-[#FFFFFF] lg:py-20"
      >
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#CBD5E1]">
            <Link href="/" className={cn("transition-colors hover:text-[#FFFFFF]", FOCUS_DARK)}>
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#FFFFFF]">About</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_DARK}>
                  Corporate Profile · {company.legalName} · Co. {company.companyNumber}
                </p>
              </div>
              <h1
                id="corporate-about-title"
                className={cn(
                  HEADING,
                  "mt-4 text-[clamp(2.35rem,1.4rem+3vw,3.9rem)] leading-[1.06] text-balance text-[#FFFFFF]",
                )}
              >
                About Pristine FM
              </h1>
              <p className="mt-5 max-w-2xl text-[1.04rem] leading-[1.68] text-[#CBD5E1]">
                {company.yearsProtecting} years of security that turns up, does the job properly and keeps commercial
                clients coming back. SIA Approved Contractor with K9 patrol dog units and manned guarding nationwide.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/get-a-quote/"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#FFFFFF] px-6 text-[0.94rem] font-semibold text-[#0F1F36] transition-colors hover:bg-[#E8EEF5]",
                    FOCUS_DARK,
                  )}
                >
                  Get a quote
                  <Icon name="arrowRight" size={16} strokeWidth={2} />
                </Link>
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/30 bg-[#162944] px-5 font-mono text-[0.9rem] font-semibold tabular text-[#FFFFFF] transition-colors hover:border-white hover:bg-[#1B3254]",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="phone" size={15} />
                  {contact.phone.display}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-white/15 bg-[#162944]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: portrait.focus }}
                  />
                </div>
                <div className="flex items-center justify-between border-t border-white/15 px-5 py-3.5 font-mono text-[0.7rem] uppercase tracking-[0.09em] text-[#CBD5E1]">
                  <span>SIA Licensed · NASDU Level 2</span>
                  <span className="text-[#FFFFFF]">London · Manchester · Wetherby</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Fact Bar */}
      <section aria-label="Key company metrics" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-8">
        <div className={WRAP}>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] px-5 py-4">
              <dt className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#4B5C73]">Track Record</dt>
              <dd className={cn(HEADING, "mt-1.5 text-[1.7rem] tabular text-[#0F1F36]")}>{company.yearsProtecting}+ Years</dd>
              <p className="mt-1 text-[0.82rem] text-[#3D4C61]">Protecting UK commercial sites</p>
            </div>
            <div className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] px-5 py-4">
              <dt className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#4B5C73]">Regional Hubs</dt>
              <dd className={cn(HEADING, "mt-1.5 text-[1.7rem] tabular text-[#0F1F36]")}>3 UK Offices</dd>
              <p className="mt-1 text-[0.82rem] text-[#3D4C61]">London, Manchester &amp; Wetherby</p>
            </div>
            <div className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] px-5 py-4">
              <dt className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#4B5C73]">Oversight</dt>
              <dd className={cn(HEADING, "mt-1.5 text-[1.7rem] tabular text-[#0F1F36]")}>24/7 Control Room</dd>
              <p className="mt-1 text-[0.82rem] text-[#3D4C61]">Round-the-clock UK dispatch</p>
            </div>
            <div className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] px-5 py-4">
              <dt className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#4B5C73]">Audit Status</dt>
              <dd className={cn(HEADING, "mt-1.5 text-[1.7rem] text-[#0F1F36]")}>SIA Approved</dd>
              <p className="mt-1 text-[0.82rem] text-[#3D4C61]">Ref BOSESESC02 · NASDU {accreditations.nasdu.membership}</p>
            </div>
          </dl>
        </div>
      </section>

      {/* Executive 2-Column Company Profile */}
      <section aria-labelledby="corporate-story-title" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_LIGHT}>01 · Company Profile</p>
              </div>
              <h2
                id="corporate-story-title"
                className={cn(HEADING, "mt-3.5 text-[clamp(1.8rem,1.25rem+1.6vw,2.6rem)] leading-[1.12] text-[#0F1F36]")}
              >
                Built for clients who expect reliability on every shift.
              </h2>

              <div className="mt-6 space-y-4 text-[1rem] leading-[1.72] text-[#3D4C61]">
                <p className="font-semibold text-[#0F1F36]">
                  For {company.yearsProtecting} years, {company.name} has protected sites across Northern England, the
                  Midlands, Scotland and Greater London.
                </p>
                <p>
                  Today our teams also cover Bristol, Norwich and selected areas of the South. We are an SIA Approved
                  Contractor, and K9 patrol dog units now lead what we do.
                </p>
                <p>
                  We are not the biggest security company, and we are not trying to be. We are the partner businesses
                  choose when they are tired of contractors who overpromise and underdeliver.
                </p>
                <p>
                  Every officer and handler is vetted, licensed, trained and properly managed. Every client gets a
                  dedicated account manager and a 24/7 control room, supported by our offices in London,{" "}
                  <Link
                    href="/manchester/"
                    className={cn("font-semibold text-[#0F1F36] underline decoration-[#B91C1C] underline-offset-4 hover:text-[#B91C1C]", FOCUS_LIGHT)}
                  >
                    Manchester ({manchesterHub.postcode})
                  </Link>{" "}
                  and Wetherby.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#DCE3EC] border-t-2 border-t-[#B91C1C] bg-[#FFFFFF] p-7">
                <p className={EYEBROW_LIGHT}>Registered Corporate Entity</p>
                <h3 className={cn(HEADING, "mt-2 text-[1.25rem] text-[#0F1F36]")}>{company.legalName}</h3>
                <dl className="mt-5 divide-y divide-[#DCE3EC] border-t border-[#DCE3EC] text-[0.9rem]">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#4B5C73]">Company Number</dt>
                    <dd className="font-mono font-semibold tabular text-[#0F1F36]">{company.companyNumber}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#4B5C73]">Jurisdiction</dt>
                    <dd className="font-semibold text-[#0F1F36]">{company.companyJurisdiction}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#4B5C73]">SIA ACS Reference</dt>
                    <dd className="font-mono font-semibold text-[#0F1F36]">BOSESESC02</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#4B5C73]">NASDU Membership</dt>
                    <dd className="font-mono font-semibold text-[#0F1F36]">{accreditations.nasdu.membership}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#4B5C73]">24/7 Control Room</dt>
                    <dd className="font-mono font-semibold tabular text-[#0F1F36]">{contact.phone.display}</dd>
                  </div>
                </dl>
                <Link
                  href="/manchester/"
                  className={cn(
                    "mt-6 inline-flex w-full items-center justify-between rounded-md bg-[#0F1F36] px-4 py-3 text-[0.88rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                    FOCUS_LIGHT,
                  )}
                >
                  <span>Explore Greater Manchester Hub ({manchesterHub.postcode})</span>
                  <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Card Governance / Reliability Matrix */}
      <section aria-labelledby="corporate-diff-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
              <p className={EYEBROW_LIGHT}>02 · Operational Reliability</p>
            </div>
            <h2
              id="corporate-diff-title"
              className={cn(HEADING, "mt-3.5 text-[clamp(1.8rem,1.25rem+1.6vw,2.55rem)] leading-[1.12] text-[#0F1F36]")}
            >
              What makes Pristine FM different
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <div
                key={p.title}
                className="flex flex-col rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.72rem] font-semibold tabular text-[#4B5C73]">
                    0{i + 1}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#DCE3EC] bg-[#FFFFFF] text-[#0F1F36]">
                    <Icon name={p.icon} size={18} />
                  </span>
                </div>
                <h3 className={cn(HEADING, "mt-5 text-[1.16rem] text-[#0F1F36]")}>{p.title}</h3>
                <p className="mt-2 text-[0.93rem] leading-[1.64] text-[#3D4C61]">{p.body}</p>
              </div>
            ))}

            <div
              data-surface="dark"
              className="flex flex-col justify-between rounded-lg border border-[#0F1F36] bg-[#0F1F36] p-6 text-[#FFFFFF]"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                  <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#CBD5E1]">
                    Direct Operations Desk
                  </span>
                </div>
                <h3 className={cn(HEADING, "mt-4 text-[1.16rem] text-[#FFFFFF]")}>Speak to a controller directly</h3>
                <p className="mt-2 text-[0.91rem] leading-[1.62] text-[#CBD5E1]">
                  No call centres or brokers. Call our 24/7 UK control room directly for site quotes or urgent cover.
                </p>
              </div>
              <a
                href={contact.phone.href}
                className={cn(
                  "mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#FFFFFF] px-4 font-mono text-[0.9rem] font-semibold tabular text-[#0F1F36] transition-colors hover:bg-[#E8EEF5]",
                  FOCUS_DARK,
                )}
              >
                <Icon name="phone" size={14} />
                {contact.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Deep British Navy Accreditations & Standards Band */}
      <section
        data-surface="dark"
        aria-labelledby="corporate-accreditations-title"
        className="bg-[#0F1F36] py-20 text-[#FFFFFF] lg:py-24"
      >
        <div className={WRAP}>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
              <p className={EYEBROW_DARK}>03 · Accreditations &amp; Governance</p>
            </div>
            <h2
              id="corporate-accreditations-title"
              className={cn(HEADING, "mt-3.5 text-[clamp(1.85rem,1.25rem+1.6vw,2.65rem)] leading-[1.12] text-[#FFFFFF]")}
            >
              Approved, accredited and independently verifiable.
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.68] text-[#CBD5E1]">
              Every accreditation and legal compliance claim we publish can be checked directly at source.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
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
              <h3 className={cn(HEADING, "mt-5 text-[1.18rem] text-[#FFFFFF]")}>{accreditations.sia.name}</h3>
              <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#CBD5E1]">
                Independently audited proof that our governance, screening and operational delivery meet the SIA
                standard.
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
              <h3 className={cn(HEADING, "mt-5 text-[1.18rem] text-[#FFFFFF]")}>NASDU Associate Member</h3>
              <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#CBD5E1]">
                Valid until {accreditations.nasdu.validUntil}. Handlers hold the {accreditations.nasdu.handlerAward}.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.86rem] font-semibold text-[#FFFFFF] underline decoration-white/35 underline-offset-4 group-hover:decoration-white">
                View membership certificate <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            <div className="flex flex-col rounded-lg border border-white/15 bg-[#162944] p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-16 items-center justify-center rounded bg-[#FFFFFF] px-3 py-2">
                  <Image
                    src={accreditations.ico.logo}
                    alt="Information Commissioner's Office logo"
                    width={400}
                    height={225}
                    className="h-9 w-auto object-contain"
                  />
                </span>
                <span className="rounded border border-white/20 bg-[#0F1F36] px-2.5 py-1 font-mono text-[0.7rem] text-[#CBD5E1]">
                  UK GDPR
                </span>
              </div>
              <h3 className={cn(HEADING, "mt-5 text-[1.18rem] text-[#FFFFFF]")}>ICO Registered</h3>
              <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#CBD5E1]">
                Registered with the Information Commissioner&apos;s Office. All site logs and personal data follow the
                Data Protection Act 2018.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {operationalStandards.map((s) => (
              <div key={s.title} className="rounded-lg border border-white/15 bg-[#162944]/80 p-5">
                <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#CBD5E1]">{s.code}</p>
                <h3 className={cn(HEADING, "mt-2 text-[1.04rem] text-[#FFFFFF]")}>{s.title}</h3>
                <p className="mt-2 text-[0.88rem] leading-[1.62] text-[#CBD5E1]">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate CoverageMap + Featured Manchester Hub Card */}
      <section aria-labelledby="corporate-coverage-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_LIGHT}>04 · Regional Coverage</p>
              </div>
              <h2
                id="corporate-coverage-title"
                className={cn(HEADING, "mt-3.5 text-[clamp(1.8rem,1.25rem+1.6vw,2.55rem)] leading-[1.12] text-[#0F1F36]")}
              >
                Local teams. National reach.
              </h2>
              <p className="mt-3.5 text-[0.96rem] leading-[1.68] text-[#3D4C61]">
                Trained officers and K9 handlers deploying across England and Scotland — coordinated through our London,
                Manchester and Wetherby regional offices.
              </p>

              <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3" aria-label="Coverage regions">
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
                          "flex w-full items-center gap-2 rounded-md border px-3 py-2 text-left text-[0.84rem] transition-colors",
                          isActive
                            ? "border-[#0F1F36] bg-[#0F1F36] font-semibold text-[#FFFFFF]"
                            : "border-[#DCE3EC] bg-[#FFFFFF] font-medium text-[#3D4C61] hover:border-[#0F1F36] hover:bg-[#F4F6F9] hover:text-[#0F1F36]",
                          FOCUS_LIGHT,
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn("h-1.5 w-1.5 shrink-0 rounded-full", isActive ? "bg-[#FFFFFF]" : "bg-[#B91C1C]")}
                        />
                        <span className="truncate">{area}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-7 space-y-4">
                <div className="rounded-lg border border-[#DCE3EC] border-t-2 border-t-[#B91C1C] bg-[#F4F6F9] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#0F1F36]">
                      Manchester · Featured Regional Hub
                    </span>
                    <span className="rounded border border-[#DCE3EC] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[0.72rem] font-semibold tabular text-[#0F1F36]">
                      {manchesterHub.postcode}
                    </span>
                  </div>
                  <address className="mt-2 text-[0.92rem] font-medium not-italic text-[#0F1F36]">
                    {manchesterHub.fullAddress}
                  </address>
                  <p className="mt-1.5 text-[0.87rem] leading-[1.6] text-[#3D4C61]">
                    Coordinating free site risk assessments, K9 patrols and SIA guarding across Greater Manchester and
                    the North West.
                  </p>
                  <Link
                    href="/manchester/"
                    className={cn(
                      "mt-4 inline-flex items-center gap-2 rounded-md bg-[#0F1F36] px-4 py-2 text-[0.86rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                      FOCUS_LIGHT,
                    )}
                  >
                    View Manchester page <Icon name="arrowRight" size={14} />
                  </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {otherOffices.map((office) => (
                    <div key={office.city} className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#0F1F36]">
                          {office.city}
                        </p>
                        <span className="font-mono text-[0.7rem] tabular text-[#4B5C73]">{office.postcode}</span>
                      </div>
                      <address className="mt-2 text-[0.86rem] not-italic leading-[1.58] text-[#3D4C61]">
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

            <div className="lg:col-span-6">
              <div className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-[#DCE3EC] pb-3.5">
                  <span className={EYEBROW_LIGHT}>Operational Footprint</span>
                  <span className="font-mono text-[0.76rem] font-semibold text-[#0F1F36]">
                    {activeRegion ?? "England & Scotland"}
                  </span>
                </div>
                <div className="mx-auto mt-5 w-full max-w-[420px]">
                  <CoverageMap active={activeRegion} onHover={setActiveRegion} tone="light" />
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
        </div>
      </section>

      {/* Executive Process Strip + Closing Consultation Bar */}
      <section aria-labelledby="corporate-about-cta" className="bg-[#FFFFFF] py-16 lg:py-20">
        <div className={WRAP}>
          <ol className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-5">
                <span className="font-mono text-[0.72rem] font-semibold tabular text-[#4B5C73]">
                  STEP 0{i + 1}
                </span>
                <h3 className={cn(HEADING, "mt-2 text-[1.04rem] text-[#0F1F36]")}>{step.title}</h3>
                <p className="mt-1.5 text-[0.88rem] leading-[1.6] text-[#3D4C61]">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-8 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                  <p className={EYEBROW_LIGHT}>Free Site Risk Assessment</p>
                </div>
                <h2
                  id="corporate-about-cta"
                  className={cn(HEADING, "mt-3 text-[clamp(1.75rem,1.25rem+1.6vw,2.5rem)] leading-[1.1] text-[#0F1F36]")}
                >
                  Need a site covered tonight?
                </h2>
                <p className="mt-3 max-w-xl text-[0.97rem] leading-[1.66] text-[#3D4C61]">
                  Share your site postcode and required hours. We visit free of charge and send a tailored written quote
                  within 48 hours.
                </p>
              </div>
              <div className="flex flex-col gap-3.5 lg:col-span-5 lg:items-end">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/get-a-quote/"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#0F1F36] px-6 text-[0.94rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Get a quote <Icon name="arrowRight" size={16} strokeWidth={2} />
                  </Link>
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#DCE3EC] bg-[#FFFFFF] px-5 font-mono text-[0.92rem] font-semibold tabular text-[#0F1F36] transition-colors hover:border-[#0F1F36]",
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
                  className={cn("inline-flex items-center gap-2 text-[0.88rem] font-medium text-[#3D4C61] hover:text-[#0F1F36]", FOCUS_LIGHT)}
                >
                  <Icon name="whatsapp" size={16} className="text-[#3D4C61]" />
                  <span>
                    Message 24/7 control room on WhatsApp (<span className="font-mono tabular">{contact.mobile.display}</span>)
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

/* ═══════════════════════════════════════════════════════════════════════════
   THEME 4 — SWISS (Stark Pure-White Collapsed-1px Architectural Grid)
   ═══════════════════════════════════════════════════════════════════════════ */

function SwissAbout() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const WRAP = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
  const MONO = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#525252]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";
  const portrait = photos.handlerNight;
  const deploymentCodes = ["01 / BRIEF", "02 / SITE CHECK", "03 / 48H QUOTE", "04 / DEPLOY"] as const;

  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      {/* Swiss Masthead + 2-Column Hairline-Split Monograph with FIG 01 Handler Photo */}
      <section aria-labelledby="swiss-about-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] pb-16 pt-8 lg:pb-20 lg:pt-12">
        <div className={WRAP}>
          <div className="grid grid-cols-1 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#3F3F3F] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 py-2.5 sm:pr-5">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              <span className="text-[#0A0A0A]">
                {company.legalName.toUpperCase()} · CO. {company.companyNumber}
              </span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-center sm:px-5">
              <span>{company.yearsProtecting} YEARS UK SITE PROTECTION</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-end sm:pl-5">
              <a
                href={contact.phone.href}
                className={cn("inline-flex items-center gap-2 tabular text-[#0A0A0A] hover:text-[#C81E1E]", FOCUS_LIGHT)}
              >
                <span>24/7 CONTROL · {contact.phone.display}</span>
              </a>
            </div>
          </div>

          <nav aria-label="Breadcrumb" className="mt-6 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.11em] text-[#525252]">
            <Link href="/" className={cn("hover:text-[#0A0A0A]", FOCUS_LIGHT)}>
              HOME
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#0A0A0A]">ABOUT</span>
          </nav>

          <div className="mt-8 border-b border-[#E2E2E2] pb-10">
            <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
              <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
              00 / COMPANY MONOGRAPH
            </p>
            <h1
              id="swiss-about-title"
              className="mt-4 text-[clamp(2.8rem,1.6rem+4.2vw,5.2rem)] font-bold leading-[0.96] tracking-[-0.04em] text-[#0A0A0A]"
            >
              About Pristine FM.
            </h1>
            <p className="mt-5 max-w-2xl text-[1.04rem] leading-[1.68] text-[#3F3F3F]">
              {company.yearsProtecting} years of security that turns up, does the job properly and keeps clients coming
              back.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/get-a-quote/"
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2.5 rounded-none bg-[#0A0A0A] px-6 text-[0.92rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#262626]",
                  FOCUS_LIGHT,
                )}
              >
                Get a quote <Icon name="arrowRight" size={15} strokeWidth={2} />
              </Link>
              <a
                href={contact.phone.href}
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2.5 rounded-none border border-[#0A0A0A] bg-[#FFFFFF] px-5 font-mono text-[0.88rem] font-medium tabular text-[#0A0A0A] transition-colors hover:bg-[#F7F7F7]",
                  FOCUS_LIGHT,
                )}
              >
                <Icon name="phone" size={14} strokeWidth={1.8} />
                {contact.phone.display}
              </a>
            </div>
          </div>

          {/* 2-Column Hairline-Split Company Monograph + FIG 01 Handler Photo */}
          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-[#FFFFFF] p-7 lg:col-span-7 lg:p-10">
              <div>
                <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  01 / WHO WE ARE
                </p>
                <h2 className="mt-4 text-[clamp(1.7rem,1.2rem+1.4vw,2.4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0A0A0A]">
                  For {company.yearsProtecting} years, Pristine FM has protected sites across Northern England, the
                  Midlands, Scotland and Greater London.
                </h2>
                <div className="mt-6 space-y-4 text-[0.98rem] leading-[1.7] text-[#3F3F3F]">
                  <p>
                    Today our teams also cover Bristol, Norwich and selected areas of the South. We are an SIA Approved
                    Contractor, and K9 patrol dog units now lead what we do.
                  </p>
                  <p>
                    We are not the biggest security company, and we are not trying to be. We are the partner businesses
                    choose when they are tired of contractors who overpromise and underdeliver.
                  </p>
                  <p>
                    Every officer and handler is vetted, licensed, trained and properly managed. Every client gets a
                    dedicated account manager and a 24/7 control room, supported by our offices in London,{" "}
                    <Link
                      href="/manchester/"
                      className={cn("font-semibold text-[#0A0A0A] underline decoration-[#C81E1E] underline-offset-4 hover:text-[#C81E1E]", FOCUS_LIGHT)}
                    >
                      Manchester ({manchesterHub.postcode})
                    </Link>{" "}
                    and Wetherby.
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-[#E2E2E2] pt-5">
                <Link
                  href="/manchester/"
                  className={cn(
                    "inline-flex items-center gap-2 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A] underline decoration-[#C81E1E] underline-offset-4 hover:text-[#C81E1E]",
                    FOCUS_LIGHT,
                  )}
                >
                  EXPLORE GREATER MANCHESTER OPERATIONS HUB ({manchesterHub.postcode})
                  <Icon name="arrowRight" size={14} strokeWidth={2} />
                </Link>
              </div>
            </div>

            <div className="flex flex-col bg-[#F7F7F7] p-6 lg:col-span-5 lg:p-8">
              <figure className="flex h-full flex-col">
                <div className="relative aspect-[4/5] w-full flex-1 overflow-hidden rounded-none border border-[#E2E2E2] bg-[#FFFFFF]">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 38vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: portrait.focus }}
                  />
                </div>
                <figcaption className="border-x border-b border-[#E2E2E2] bg-[#FFFFFF] px-3.5 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#525252]">
                  FIG 01 — SIA LICENSED K9 HANDLER · LONDON · MANCHESTER · WETHERBY
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Collapsed 1px 5-Cell Principles Matrix (+ Stark-Black 24/7 Dispatch Cell) */}
      <section aria-labelledby="swiss-principles-title" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                02 / OPERATING PRINCIPLES
              </p>
              <h2
                id="swiss-principles-title"
                className="mt-3 text-[clamp(2rem,1.3rem+2.1vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                What makes us different.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className={MONO}>FIVE VERIFIABLE STANDARDS · EVERY SITE · EVERY SHIFT</p>
            </div>
          </div>

          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <div key={p.title} className="flex flex-col bg-[#FFFFFF] p-7">
                <div className="flex items-center justify-between border-b border-[#E2E2E2] pb-3.5 font-mono text-[0.7rem] uppercase tracking-[0.1em]">
                  <span className="flex items-center gap-2 text-[#0A0A0A]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    0{i + 1} / PRINCIPLE
                  </span>
                  <Icon name={p.icon} size={17} className="text-[#525252]" />
                </div>
                <h3 className="mt-5 text-[1.22rem] font-bold tracking-[-0.02em] text-[#0A0A0A]">{p.title}</h3>
                <p className="mt-2.5 text-[0.93rem] leading-[1.64] text-[#3F3F3F]">{p.body}</p>
              </div>
            ))}

            <div data-surface="dark" className="flex flex-col justify-between bg-[#0A0A0A] p-7 text-[#FFFFFF]">
              <div>
                <div className="flex items-center justify-between border-b border-white/15 pb-3.5 font-mono text-[0.7rem] uppercase tracking-[0.1em]">
                  <span className="flex items-center gap-2 text-[#FFFFFF]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    06 / CONTROL DESK
                  </span>
                  <span className="tabular text-[#D4D4D4]">24/7</span>
                </div>
                <h3 className="mt-5 text-[1.22rem] font-bold tracking-[-0.02em] text-[#FFFFFF]">
                  Direct UK Control Room
                </h3>
                <p className="mt-2.5 text-[0.92rem] leading-[1.64] text-[#D4D4D4]">
                  Immediate escalation, welfare check-ins and short-notice site mobilisation round the clock.
                </p>
              </div>
              <a
                href={contact.phone.href}
                className={cn(
                  "mt-6 inline-flex h-11 items-center justify-between rounded-none bg-[#FFFFFF] px-4 font-mono text-[0.78rem] font-semibold tabular text-[#0A0A0A] hover:bg-[#E8E8E8]",
                  FOCUS_DARK,
                )}
              >
                <span>CALL {contact.phone.display}</span>
                <Icon name="phone" size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Verification Ledger (6-Item Collapsed-1px Matrix) */}
      <section aria-labelledby="swiss-ledger-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                03 / VERIFICATION LEDGER
              </p>
              <h2
                id="swiss-ledger-title"
                className="mt-3 text-[clamp(2rem,1.3rem+2.1vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Accreditations &amp; statutory standards.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.95rem] leading-[1.66] text-[#3F3F3F]">
                Every registration, certificate and legal protocol below is verifiable at source.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
            {/* SIA ACS */}
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col bg-[#FFFFFF] p-7 transition-colors hover:bg-[#F7F7F7] lg:col-span-4",
                FOCUS_LIGHT,
              )}
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#E2E2E2] pb-5">
                <Image
                  src={accreditations.sia.logo}
                  alt="SIA Approved Contractor logo"
                  width={101}
                  height={122}
                  className="h-12 w-auto object-contain"
                />
                <span className="border border-[#E2E2E2] bg-[#F7F7F7] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#0A0A0A]">
                  BOSESESC02
                </span>
              </div>
              <h3 className="mt-5 text-[1.24rem] font-bold tracking-[-0.02em] text-[#0A0A0A]">
                {accreditations.sia.name}
              </h3>
              <p className="mt-2 text-[0.91rem] leading-[1.64] text-[#3F3F3F]">
                Independent proof that our governance and service delivery meet Security Industry Authority standards.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A] underline decoration-[#C81E1E] underline-offset-4 group-hover:text-[#C81E1E]">
                Verify on Home Office register <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            {/* NASDU */}
            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col bg-[#FFFFFF] p-7 transition-colors hover:bg-[#F7F7F7] lg:col-span-4",
                FOCUS_LIGHT,
              )}
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#E2E2E2] pb-5">
                <Image
                  src={accreditations.nasdu.logo}
                  alt="NASDU Associate Company Member logo"
                  width={535}
                  height={210}
                  className="h-10 w-auto object-contain"
                />
                <span className="border border-[#E2E2E2] bg-[#F7F7F7] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#0A0A0A]">
                  {accreditations.nasdu.membership}
                </span>
              </div>
              <h3 className="mt-5 text-[1.24rem] font-bold tracking-[-0.02em] text-[#0A0A0A]">
                {accreditations.nasdu.name}
              </h3>
              <p className="mt-2 text-[0.91rem] leading-[1.64] text-[#3F3F3F]">
                Valid until {accreditations.nasdu.validUntil}. Handlers hold the {accreditations.nasdu.handlerAward}.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A] underline decoration-[#C81E1E] underline-offset-4 group-hover:text-[#C81E1E]">
                View membership certificate <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            {/* ICO */}
            <div className="flex flex-col bg-[#FFFFFF] p-7 lg:col-span-4">
              <div className="flex items-center justify-between gap-3 border-b border-[#E2E2E2] pb-5">
                <Image
                  src={accreditations.ico.logo}
                  alt="ICO registered logo"
                  width={400}
                  height={225}
                  className="h-9 w-auto object-contain"
                />
                <span className="border border-[#E2E2E2] bg-[#F7F7F7] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#0A0A0A]">
                  UK GDPR
                </span>
              </div>
              <h3 className="mt-5 text-[1.24rem] font-bold tracking-[-0.02em] text-[#0A0A0A]">ICO Registered</h3>
              <p className="mt-2 text-[0.91rem] leading-[1.64] text-[#3F3F3F]">
                Registered with the Information Commissioner&apos;s Office under UK GDPR and the Data Protection Act 2018.
              </p>
            </div>

            {/* BS 7858, Guard Dogs Act 1975, Purpose-fitted K9 Vehicles */}
            {operationalStandards.map((s) => (
              <div key={s.title} className="bg-[#F7F7F7] p-7 lg:col-span-4">
                <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-[#525252]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  {s.code}
                </p>
                <h3 className="mt-3 text-[1.12rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">{s.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-[1.64] text-[#3F3F3F]">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stark White CoverageMap + 3 Sharp Office Cells */}
      <section aria-labelledby="swiss-coverage-title" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                04 / UK COVERAGE &amp; OFFICES
              </p>
              <h2
                id="swiss-coverage-title"
                className="mt-3 text-[clamp(2rem,1.3rem+2.1vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Local teams. National reach.
              </h2>
              <p className="mt-4 max-w-xl text-[0.96rem] leading-[1.68] text-[#3F3F3F]">
                Deployed across England and Scotland from regional offices in London, Manchester and Wetherby.
              </p>

              <ul
                className="mt-8 grid grid-cols-2 gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-3"
                aria-label="Coverage regions"
              >
                {coverageAreas.map((area) => {
                  const isActive = activeRegion === area;
                  return (
                    <li key={area} className="bg-[#FFFFFF]">
                      <button
                        type="button"
                        onClick={() => setActiveRegion(isActive ? null : area)}
                        onMouseEnter={() => setActiveRegion(area)}
                        onMouseLeave={() => setActiveRegion(null)}
                        onFocus={() => setActiveRegion(area)}
                        onBlur={() => setActiveRegion(null)}
                        className={cn(
                          "flex h-full w-full items-center gap-2.5 rounded-none px-4 py-3.5 text-left text-[0.88rem] font-medium transition-colors",
                          isActive ? "bg-[#0A0A0A] text-[#FFFFFF]" : "bg-[#FFFFFF] text-[#0A0A0A] hover:bg-[#F7F7F7]",
                          FOCUS_LIGHT,
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn("h-1.5 w-1.5 shrink-0", isActive ? "bg-[#C81E1E]" : "bg-[#CCCCCC]")}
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
                      "flex h-full w-full flex-col justify-center px-4 py-3 font-mono text-[0.7rem] uppercase tracking-[0.09em] text-[#3F3F3F] transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <span className="text-current">24/7 DISPATCH</span>
                    <span className="mt-0.5 font-semibold tabular text-current">{contact.phone.display}</span>
                  </a>
                </li>
              </ul>

              <ul className="mt-6 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-3" aria-label="Regional offices">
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
                      <div className="flex items-center justify-between gap-2 font-mono text-[0.68rem] uppercase tracking-[0.1em]">
                        <span className="flex items-center gap-2 text-[#0A0A0A]">
                          {isManchester && <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />}
                          {officeCodes[office.city] ?? office.city.toUpperCase()}
                        </span>
                        <span className="tabular text-[#525252]">{office.postcode}</span>
                      </div>
                      <h3 className="mt-3 text-[1.06rem] font-bold tracking-[-0.015em] text-[#0A0A0A]">{office.city}</h3>
                      <address className="mt-2 text-[0.86rem] not-italic leading-[1.58] text-[#3F3F3F]">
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
                            "mt-auto inline-flex items-center gap-1.5 pt-4 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] underline decoration-[#C81E1E] underline-offset-4 hover:text-[#C81E1E]",
                            FOCUS_LIGHT,
                          )}
                        >
                          Manchester page <Icon name="arrowRight" size={13} strokeWidth={2} />
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#E2E2E2] bg-[#FFFFFF]">
                <div className="flex items-center justify-between gap-3 border-b border-[#E2E2E2] px-5 py-3.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em]">
                  <span className="text-[#525252]">UK DISPATCH MATRIX</span>
                  <span className="flex items-center gap-2 text-[#0A0A0A]">
                    <span className={cn("h-1.5 w-1.5", activeRegion ? "bg-[#C81E1E]" : "bg-[#0A0A0A]")} aria-hidden="true" />
                    {activeRegion ? activeRegion.toUpperCase() : "ENGLAND & SCOTLAND"}
                  </span>
                </div>
                <div className="mx-auto max-w-[400px] p-6 sm:p-8">
                  <CoverageMap active={activeRegion} onHover={setActiveRegion} tone="light" />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-[#E2E2E2] bg-[#F7F7F7] px-5 py-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#525252]">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-[#0A0A0A]" aria-hidden="true" /> COVERAGE PIN
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rotate-45 border border-[#0A0A0A]" aria-hidden="true" /> REGIONAL OFFICE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deployment Sequence + #0A0A0A Closing Slab */}
      <section aria-labelledby="swiss-about-cta" className="bg-[#FFFFFF] py-16 lg:py-20">
        <div className={WRAP}>
          <ol className="mb-14 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="bg-[#FFFFFF] p-6">
                <span className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-[#525252]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  {deploymentCodes[i]}
                </span>
                <h3 className="mt-4 text-[1.08rem] font-bold tracking-[-0.02em] text-[#0A0A0A]">{step.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-[1.62] text-[#3F3F3F]">{step.body}</p>
              </li>
            ))}
          </ol>

          <div data-surface="dark" className="border border-[#0A0A0A] bg-[#0A0A0A] p-8 text-[#FFFFFF] lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#D4D4D4]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  FREE SITE RISK ASSESSMENT · 48H WRITTEN QUOTE
                </p>
                <h2
                  id="swiss-about-cta"
                  className="mt-4 text-[clamp(1.95rem,1.25rem+2.1vw,3rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#FFFFFF]"
                >
                  Need a site covered tonight?
                </h2>
                <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.66] text-[#D4D4D4]">
                  Share your postcode, site layout and required cover hours. We inspect free of charge and send a clear
                  written quote within 48 hours.
                </p>
              </div>
              <div className="flex flex-col gap-3.5 lg:col-span-5 lg:items-end">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/get-a-quote/"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2.5 rounded-none bg-[#FFFFFF] px-6 text-[0.92rem] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#E8E8E8]",
                      FOCUS_DARK,
                    )}
                  >
                    Request a quote <Icon name="arrowRight" size={15} strokeWidth={2} />
                  </Link>
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2 rounded-none border border-white/35 bg-transparent px-5 font-mono text-[0.88rem] font-medium tabular text-[#FFFFFF] transition-colors hover:border-white hover:bg-white/10",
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
                    "inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#D4D4D4] hover:text-[#FFFFFF]",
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

/* ═══════════════════════════════════════════════════════════════════════════
   THEME 5 — HERITAGE (Deep British Pine, Warm Linen & Muted Brass)
   ═══════════════════════════════════════════════════════════════════════════ */

function HeritageAbout() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
  const EYEBROW_LIGHT = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#7C5F38]";
  const EYEBROW_DARK = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162420]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A87A]";
  const portrait = photos.handlerNight;

  return (
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
      {/* Two-Tone Deep British Pine Hero Banner */}
      <section
        data-surface="dark"
        aria-labelledby="heritage-about-title"
        className="bg-[#162420] py-14 text-[#FCFBFA] lg:py-20"
      >
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#D4DCD8]">
            <Link href="/" className={cn("transition-colors hover:text-[#FCFBFA]", FOCUS_DARK)}>
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#FCFBFA]">About</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]" />
                <p className={EYEBROW_DARK}>
                  Who we are · SIA Approved Contractor · {company.yearsProtecting} Years
                </p>
              </div>
              <h1
                id="heritage-about-title"
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.55rem,1.45rem+3.4vw,4.45rem)] leading-[1.06] text-balance text-[#FCFBFA]",
                )}
              >
                About Pristine FM
              </h1>
              <p className="mt-6 max-w-xl text-[1.05rem] leading-[1.72] text-[#D4DCD8]">
                {company.yearsProtecting} years of security that turns up, does the job properly and keeps clients
                coming back across England and Scotland.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/get-a-quote/"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#FCFBFA] px-6 text-[0.94rem] font-medium text-[#162420] transition-colors hover:bg-[#ECE9E0]",
                    FOCUS_DARK,
                  )}
                >
                  Arrange a site quote <Icon name="arrowRight" size={16} />
                </Link>
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#C5A87A]/45 bg-[#1D2F2A] px-5 text-[0.94rem] font-medium tabular text-[#FCFBFA] transition-colors hover:border-[#C5A87A] hover:bg-[#243A34]",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="phone" size={15} className="text-[#C5A87A]" />
                  {contact.phone.display}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <dl className="grid grid-cols-2 gap-4 rounded-lg border border-white/12 bg-[#1D2F2A] p-6 sm:p-7">
                <div className="border-b border-white/10 pb-4">
                  <dt className={EYEBROW_DARK}>Track Record</dt>
                  <dd className={cn(SERIF, "mt-1.5 text-[1.9rem] tabular text-[#FCFBFA]")}>{company.yearsProtecting} Years</dd>
                </div>
                <div className="border-b border-white/10 pb-4">
                  <dt className={EYEBROW_DARK}>UK Offices</dt>
                  <dd className={cn(SERIF, "mt-1.5 text-[1.9rem] tabular text-[#FCFBFA]")}>3 Hubs</dd>
                </div>
                <div className="pt-1">
                  <dt className={EYEBROW_DARK}>Control Room</dt>
                  <dd className={cn(SERIF, "mt-1.5 text-[1.6rem] tabular text-[#FCFBFA]")}>24 / 7 UK</dd>
                </div>
                <div className="pt-1">
                  <dt className={EYEBROW_DARK}>Company No.</dt>
                  <dd className="mt-2 font-mono text-[0.96rem] tabular text-[#FCFBFA]">{company.companyNumber}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Dignified Linen Company Story with Framed Handler Portrait (preload) */}
      <section aria-labelledby="heritage-story-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-5 bg-[#8C6D43]" />
                <p className={EYEBROW_LIGHT}>01 · Our Story</p>
              </div>
              <h2
                id="heritage-story-title"
                className={cn(
                  SERIF,
                  "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] leading-[1.08] text-balance text-[#1A1E1D]",
                )}
              >
                Who we are.
              </h2>

              <div className="mt-7 space-y-5 text-[1.02rem] leading-[1.76] text-[#4A524F]">
                <p className={cn(SERIF, "text-[1.45rem] leading-[1.36] text-[#1A1E1D]")}>
                  For {company.yearsProtecting} years, {company.name} has protected sites across Northern England, the
                  Midlands, Scotland and Greater London.
                </p>
                <p>
                  Today our teams also cover Bristol, Norwich and selected areas of the South. We are an SIA Approved
                  Contractor, and K9 patrol dog units now lead what we do.
                </p>
                <p>
                  We are not the biggest security company, and we are not trying to be. We are the partner businesses
                  choose when they are tired of contractors who overpromise and underdeliver.
                </p>
                <p>
                  Every officer and handler is vetted, licensed, trained and properly managed. Every client gets a
                  dedicated account manager and a 24/7 control room, supported by our offices in London,{" "}
                  <Link
                    href="/manchester/"
                    className={cn(
                      "font-medium text-[#162420] underline decoration-[#8C6D43] underline-offset-4 hover:text-[#7C5F38]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Manchester ({manchesterHub.postcode})
                  </Link>{" "}
                  and Wetherby.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/manchester/"
                  className={cn(
                    "inline-flex items-center gap-2 text-[0.94rem] font-medium text-[#162420] underline decoration-[#8C6D43] underline-offset-4 hover:text-[#7C5F38]",
                    FOCUS_LIGHT,
                  )}
                >
                  Explore our Greater Manchester operations hub
                  <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <figure className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-3.5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#ECE9E0]">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 38vw, 100vw"
                    className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                    style={{ objectPosition: portrait.focus }}
                  />
                </div>
                <figcaption className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E0DDD4] px-1 pt-3 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#5C6561]">
                  <span className="text-[#1A1E1D]">{company.yearsProtecting} years UK site security</span>
                  <span>London · Manchester · Wetherby</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Ivory Principles Ledger with Brass Numerals */}
      <section aria-labelledby="heritage-principles-title" className="border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-5 bg-[#8C6D43]" />
                <p className={EYEBROW_LIGHT}>02 · The Pristine FM Difference</p>
              </div>
              <h2
                id="heritage-principles-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(1.95rem,1.25rem+1.9vw,2.85rem)] leading-[1.08] text-[#1A1E1D]")}
              >
                What makes us different.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-[1.7] text-[#4A524F]">
                Dependable operations built on proper vetting, trained personnel and direct client accountability.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ol className="border-t border-[#E0DDD4]">
                {principles.map((p, i) => (
                  <li
                    key={p.title}
                    className="grid gap-3 border-b border-[#E0DDD4] py-6 sm:grid-cols-[52px_1fr_1.2fr] sm:items-baseline sm:gap-6"
                  >
                    <span className="flex items-center gap-2 font-mono text-[0.74rem] font-medium tabular text-[#7C5F38]">
                      <span aria-hidden="true" className="h-px w-3 bg-[#8C6D43]" />
                      0{i + 1}
                    </span>
                    <h3 className={cn(SERIF, "text-[1.42rem] leading-snug text-[#1A1E1D]")}>{p.title}</h3>
                    <p className="text-[0.96rem] leading-[1.68] text-[#4A524F]">{p.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Deep British Pine Accreditations & Governance Band */}
      <section
        data-surface="dark"
        aria-labelledby="heritage-accreditations-title"
        className="bg-[#162420] py-20 text-[#FCFBFA] lg:py-24"
      >
        <div className={WRAP}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]" />
                <p className={EYEBROW_DARK}>03 · Experience &amp; Accreditation</p>
              </div>
              <h2
                id="heritage-accreditations-title"
                className={cn(
                  SERIF,
                  "mt-3.5 text-[clamp(2rem,1.25rem+2.1vw,3.1rem)] leading-[1.1] text-balance text-[#FCFBFA]",
                )}
              >
                Approved, accredited and accountable.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.98rem] leading-[1.7] text-[#D4DCD8]">
                {company.legalName} (Company No. {company.companyNumber}). Every accreditation below can be checked at
                source.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-white/14 bg-[#1D2F2A] p-7 transition-colors hover:border-[#C5A87A]/60",
                FOCUS_DARK,
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-16 items-center justify-center rounded-md bg-[#FCFBFA] px-3 py-2">
                  <Image
                    src={accreditations.sia.logo}
                    alt="SIA Approved Contractor logo"
                    width={101}
                    height={122}
                    className="h-12 w-auto object-contain"
                  />
                </span>
                <span className="rounded border border-white/15 bg-[#162420] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#C5A87A]">
                  Ref BOSESESC02
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-6 text-[1.48rem] leading-tight text-[#FCFBFA]")}>
                {accreditations.sia.name}
              </h3>
              <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#D4DCD8]">
                Independent proof that our governance and service delivery meet Security Industry Authority standards.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.88rem] font-medium text-[#C5A87A] group-hover:text-[#FCFBFA]">
                Verify on Home Office register <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-white/14 bg-[#1D2F2A] p-7 transition-colors hover:border-[#C5A87A]/60",
                FOCUS_DARK,
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-16 items-center justify-center rounded-md bg-[#FCFBFA] px-3.5 py-2">
                  <Image
                    src={accreditations.nasdu.logo}
                    alt="NASDU Associate Company Member logo"
                    width={535}
                    height={210}
                    className="h-10 w-auto object-contain"
                  />
                </span>
                <span className="rounded border border-white/15 bg-[#162420] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#C5A87A]">
                  {accreditations.nasdu.membership}
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-6 text-[1.48rem] leading-tight text-[#FCFBFA]")}>
                {accreditations.nasdu.name}
              </h3>
              <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#D4DCD8]">
                Valid until {accreditations.nasdu.validUntil}. Our handlers hold the {accreditations.nasdu.handlerAward}.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.88rem] font-medium text-[#C5A87A] group-hover:text-[#FCFBFA]">
                View membership certificate <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            <div className="flex flex-col rounded-lg border border-white/14 bg-[#1D2F2A] p-7">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-16 items-center justify-center rounded-md bg-[#FCFBFA] px-3.5 py-2">
                  <Image
                    src={accreditations.ico.logo}
                    alt="Information Commissioner's Office logo"
                    width={400}
                    height={225}
                    className="h-9 w-auto object-contain"
                  />
                </span>
                <span className="rounded border border-white/15 bg-[#162420] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#C5A87A]">
                  UK GDPR
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-6 text-[1.48rem] leading-tight text-[#FCFBFA]")}>Registered with the ICO</h3>
              <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#D4DCD8]">
                Site logs, visitor sign-in sheets and client records handled strictly under UK GDPR and the Data
                Protection Act 2018.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {operationalStandards.map((s) => (
              <div key={s.title} className="rounded-lg border border-white/12 bg-[#1D2F2A] p-6">
                <p className={EYEBROW_DARK}>{s.code}</p>
                <h3 className="mt-2.5 text-[1.04rem] font-medium text-[#FCFBFA]">{s.title}</h3>
                <p className="mt-2 text-[0.91rem] leading-[1.65] text-[#D4DCD8]">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warm-Stone CoverageMap + 3 Regional Offices */}
      <section aria-labelledby="heritage-coverage-title" className="border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-5 bg-[#8C6D43]" />
                <p className={EYEBROW_LIGHT}>04 · UK Coverage</p>
              </div>
              <h2
                id="heritage-coverage-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.25rem+2.1vw,3rem)] leading-[1.1] text-[#1A1E1D]")}
              >
                Local offices. National reach.
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.7] text-[#4A524F]">
                SIA-licensed officers and NASDU Level 2 dog handlers ready to deploy across England and Scotland —
                coordinated from our regional offices in London, Manchester and Wetherby.
              </p>

              <ul className="mt-8 grid grid-cols-2 gap-x-6 sm:grid-cols-3" aria-label="Coverage regions">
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
                            "h-1.5 w-1.5 shrink-0 rounded-full",
                            isActive ? "bg-[#8C6D43]" : "bg-[#CBC6BA]",
                          )}
                        />
                        {area}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <ul className="mt-9 grid gap-4 sm:grid-cols-3" aria-label="Regional offices">
                {offices.map((office) => (
                  <li key={office.city} className="flex flex-col rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] p-5">
                    <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#162420]">
                      {office.city}
                    </p>
                    <address className="mt-2.5 text-[0.86rem] not-italic leading-relaxed text-[#4A524F]">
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
                          "mt-auto inline-flex items-center gap-1 pt-4 text-[0.84rem] font-medium text-[#162420] underline decoration-[#8C6D43] underline-offset-4 hover:text-[#7C5F38]",
                          FOCUS_LIGHT,
                        )}
                      >
                        Manchester page <Icon name="arrowRight" size={13} />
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
                <div className="mt-4 flex items-center justify-center gap-6 border-t border-[#E0DDD4] pt-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C6561]">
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
        </div>
      </section>

      {/* Process Cards + Composed Ivory Closing Card */}
      <section aria-labelledby="heritage-about-cta" className="bg-[#F5F3EE] py-20 lg:py-24">
        <div className={WRAP}>
          <ol className="mb-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-6">
                <span className="flex items-center gap-2">
                  <span className="h-px w-3.5 bg-[#8C6D43]" aria-hidden="true" />
                  <span className="font-mono text-[0.74rem] tabular text-[#7C5F38]">0{i + 1}</span>
                </span>
                <h3 className={cn(SERIF, "mt-3.5 text-[1.32rem] leading-snug text-[#1A1E1D]")}>{step.title}</h3>
                <p className="mt-2 text-[0.91rem] leading-[1.66] text-[#4A524F]">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#8C6D43] bg-[#FCFBFA] p-9 sm:p-12 lg:p-14">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className={EYEBROW_LIGHT}>Free Site Risk Assessment · 48-Hour Written Quote</p>
                <h2
                  id="heritage-about-cta"
                  className={cn(SERIF, "mt-3.5 text-[clamp(1.95rem,1.25rem+2.1vw,3rem)] leading-[1.08] text-[#1A1E1D]")}
                >
                  Need a site covered tonight?
                </h2>
                <p className="mt-4 max-w-xl text-[1rem] leading-[1.7] text-[#4A524F]">
                  Share your site postcode and cover hours — we inspect the site free of charge and send a clear written
                  quote within 48 hours.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/get-a-quote/"
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#162420] px-6 text-[0.94rem] font-medium text-[#FCFBFA] transition-colors hover:bg-[#213630]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Arrange a site quote <Icon name="arrowRight" size={16} />
                  </Link>
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#CCC7BA] bg-[#FCFBFA] px-5 text-[0.94rem] font-medium tabular text-[#1A1E1D] transition-colors hover:border-[#162420] hover:bg-[#F5F3EE]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="phone" size={15} className="text-[#7C5F38]" />
                    {contact.phone.display}
                  </a>
                </div>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("inline-flex items-center gap-2 pt-1 text-[0.88rem] text-[#4A524F] hover:text-[#162420]", FOCUS_LIGHT)}
                >
                  <Icon name="whatsapp" size={16} className="text-[#4A524F]" />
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

/* ═══════════════════════════════════════════════════════════════════════════
   ROUTER
   ═══════════════════════════════════════════════════════════════════════════ */

export function AboutView() {
  const { theme } = useSiteTheme();

  switch (theme) {
    case "2":
      return <MinimalAbout />;
    case "3":
      return <CorporateAbout />;
    case "4":
      return <SwissAbout />;
    case "5":
      return <HeritageAbout />;
    default:
      return <ClassicAbout />;
  }
}
