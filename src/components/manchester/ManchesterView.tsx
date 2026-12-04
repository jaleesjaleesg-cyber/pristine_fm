"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { useSiteTheme } from "@/components/theme/ThemeProvider";
import { PageHero } from "@/components/sections/PageHero";
import {
  ChristmasBanner,
  FaqSection,
  NumberedGrid,
  PricingSection,
  QuoteCta,
  TrustBadges,
} from "@/components/sections/shared";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { photos } from "@/content/media";
import {
  accreditations,
  christmas,
  company,
  contact,
  pricing,
  processSteps,
  welfarePoints,
  whatsappLink,
} from "@/content/site";
import {
  manchesterBoroughs,
  manchesterCorridors,
  manchesterFaqs,
  manchesterHub,
  manchesterPostcodes,
  manchesterServices,
  manchesterStandards,
  manchesterZones,
} from "@/content/manchester";
import type { Faq } from "@/content/services";

const heroChips = [
  "Trafford Park (M17)",
  "City Centre & Salford Quays",
  "Airport City (M22)",
  "Heywood & Stakehill (M62)",
  "Logistics North (BL5)",
  "Bredbury (SK6)",
] as const;

const manchesterWhatsapp = whatsappLink(
  "Hello Pristine FM, I would like to enquire about K9 patrol dogs or security guarding in Greater Manchester.",
);

const hubAppointmentNote =
  "Commercial operations hub — site visits and client meetings by appointment. 24/7 operational dispatch is handled directly through our UK control room.";

const manchesterRateComparison = [
  {
    spec: "Hourly rate guide",
    guard: "£17.90 – £22.30 / hr per SIA officer",
    dog: "£18.00 – £22.40 / hr per K9 dog team",
  },
  {
    spec: "Qualification",
    guard: "SIA-licensed officer, BS 7858 vetted",
    dog: "SIA-licensed handler holding NASDU Level 2 Award (BS 8517-1)",
  },
  {
    spec: "Best fit in Manchester",
    guard: "Gatehouses, city-centre builds, receptions & retail sites",
    dog: "Trafford Park yards, multi-acre compounds & void warehouses",
  },
  {
    spec: "Compliance & kit",
    guard: "Written assignment instructions & time-stamped logs",
    dog: "Guard Dogs Act 1975 signage, fitted K9 van & logged patrols",
  },
  {
    spec: "Supervision",
    guard: "24/7 UK control room check-ins & single account manager",
    dog: "24/7 UK control room oversight, welfare rotas & escalation",
  },
] as const;

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic Dark Obsidian & White Daylight
   ────────────────────────────────────────────────────────────────────────── */

function ManchesterClassic() {
  return (
    <>
      <PageHero
        title="K9 Security & Guarding in Manchester"
        eyebrow="Greater Manchester · M2 1DH hub"
        intro={
          <>
            Coordinated from our central Manchester hub at {manchesterHub.fullAddress}, we deploy commercial B2B patrol
            dog units (from £18.00/hr, SIA-licensed handlers holding the NASDU Level 2 Award) and static security guards
            (from £17.90/hr) across all ten Greater Manchester boroughs and Warrington — with a free site risk
            assessment and written quote within 48 hours.
          </>
        }
        image="dogUnitDusk"
        crumbs={[{ name: "Manchester", path: "/manchester/" }]}
        form
        formService="K9 security"
        showShutdownDates
        chips={[...heroChips]}
        chipsHref="#manchester-zones"
        primaryCta={{ label: "Get a quote", href: "#quote" }}
      />

      <div className="relative z-10 -mt-4 pb-4">
        <div className="wrap">
          <TrustBadges />
        </div>
      </div>

      {/* Local Commercial & Industrial Zones */}
      <Section tone="night" id="manchester-zones" aria-labelledby="manchester-zones-title" className="scroll-mt-24">
        <div className="wrap">
          <SectionHeading
            id="manchester-zones-title"
            eyebrow="Local commercial & industrial zones"
            title="Key estates we protect across Greater Manchester"
            lede="Dedicated out-of-hours patrol dog teams and SIA-licensed static officers protecting construction compounds, distribution hubs, industrial yards and empty commercial buildings."
          />

          <Stagger as="ol" className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {manchesterZones.map((zone, i) => (
              <StaggerItem
                as="li"
                key={zone.name}
                className="group flex flex-col rounded-xl border border-line bg-ink/85 p-7 transition-colors hover:border-line-strong"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-label tabular text-[#a8a8a8]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="border border-line-strong bg-night-2 px-2.5 py-1 font-mono text-[0.72rem] tracking-[0.04em] text-[#e0e0e0]">
                    {zone.postcodes}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold leading-snug text-white">{zone.name}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-[#b8b8b8]">{zone.summary}</p>

                <div className="mt-auto border-t border-line pt-5">
                  <p className="font-label text-[0.65rem] text-[#a8a8a8]">Night-time risks deterred</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#e0e0e0]">{zone.risks}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* Greater Manchester Coverage, Boroughs & Motorway Corridors */}
      <Section tone="ink" aria-labelledby="manchester-coverage-title">
        <div className="wrap">
          <SectionHeading
            id="manchester-coverage-title"
            eyebrow="Regional hub · M2 1DH"
            title="Greater Manchester coverage & corridors"
            lede="Local operational coordination backed by our 24/7 UK control room across all ten Greater Manchester boroughs and Warrington."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col rounded-xl border border-line-strong bg-night p-7 md:p-8">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 font-label text-white">
                    <Icon name="pin" size={16} className="text-signal" />
                    {manchesterHub.officeName}
                  </p>
                  <span className="border border-line-strong bg-night-2 px-2.5 py-0.5 font-mono text-[0.72rem] text-[#e0e0e0]">
                    {manchesterHub.postcode}
                  </span>
                </div>

                <address className="mt-5 font-display text-2xl not-italic leading-snug text-white">
                  {manchesterHub.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>

                <p className="mt-4 text-[0.95rem] leading-relaxed text-[#b8b8b8]">{manchesterHub.note}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#a8a8a8]">{hubAppointmentNote}</p>

                <div className="mt-7 space-y-3 border-t border-line pt-6">
                  <a
                    href={contact.phone.href}
                    className="flex items-center justify-between gap-4 rounded-lg bg-cta px-5 py-4 text-white transition-colors hover:bg-cta-hover"
                  >
                    <span>
                      <span className="block font-label text-[0.65rem] text-white/85">24/7 control room</span>
                      <span className="mt-1 block font-display text-2xl tabular leading-none text-white">
                        {contact.phone.display}
                      </span>
                    </span>
                    <Icon name="phone" size={20} className="shrink-0 text-white" />
                  </a>

                  <a
                    href={manchesterWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 rounded-lg border border-whatsapp/45 bg-ink/50 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-whatsapp/80 hover:bg-whatsapp/10"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon name="whatsapp" size={18} className="text-whatsapp" />
                      WhatsApp Manchester enquiries
                    </span>
                    <Icon name="arrowUpRight" size={16} className="text-[#b8b8b8]" />
                  </a>
                </div>

                <div className="mt-7 border-t border-line pt-6">
                  <p className="font-label text-[0.68rem] text-[#a8a8a8]">Regular postcode coverage</p>
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label="Greater Manchester postcode areas covered">
                    {manchesterPostcodes.map((code) => (
                      <li
                        key={code}
                        className="border border-line-strong bg-night-2 px-2.5 py-1 font-mono text-xs text-[#e0e0e0]"
                      >
                        {code}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col gap-6 lg:col-span-7">
              <Reveal delay={0.08} className="rounded-xl border border-line bg-night p-7 md:p-8">
                <p className="font-label text-[0.68rem] text-[#a8a8a8]">Borough coverage</p>
                <h3 className="mt-2 font-display text-2xl text-white">
                  All 10 Greater Manchester boroughs &amp; Warrington
                </h3>
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
                  {manchesterBoroughs.map((borough) => (
                    <li
                      key={borough}
                      className="flex items-center gap-2.5 border-b border-line py-2.5 text-[0.95rem] font-medium text-white"
                    >
                      <Icon name="check" size={15} className="shrink-0 text-signal" />
                      {borough}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.14} className="rounded-xl border border-line bg-night p-7 md:p-8">
                <p className="font-label text-[0.68rem] text-[#a8a8a8]">Rapid corridor access</p>
                <h3 className="mt-2 font-display text-2xl text-white">Key motorway corridors</h3>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {manchesterCorridors.map((corridor) => (
                    <li key={corridor.code} className="rounded-lg border border-line bg-night-2/70 p-5">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center bg-white px-2.5 py-1 font-mono text-xs font-bold tracking-[0.06em] text-ink">
                          {corridor.code}
                        </span>
                        <span className="text-sm font-semibold text-white">{corridor.label}</span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#b8b8b8]">{corridor.detail}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      {/* Services Deployed Across Manchester */}
      <Section tone="night" aria-labelledby="manchester-services-title">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              id="manchester-services-title"
              eyebrow="Commercial B2B security"
              title="Services deployed across Manchester"
              lede="Commercial patrol dog units, SIA-licensed static guarding and fire safety cover across Greater Manchester — managed by one account manager and one 24/7 UK control room."
              className="lg:col-span-8"
            />
            <Reveal className="lg:col-span-4">
              <div className="rounded-lg border border-line-strong bg-night-2 p-5 text-sm leading-relaxed text-[#b8b8b8]">
                <span className="font-semibold text-white">Commercial patrol dogs only.</span> All K9 units work to BS
                8517-1 and the Guard Dogs Act 1975 for commercial B2B sites. We do not offer domestic protection dogs,
                search dogs or drug detection dogs.
              </div>
            </Reveal>
          </div>

          <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {manchesterServices.map((svc, i) => {
              const ph = photos[svc.image];
              return (
                <StaggerItem key={svc.href}>
                  <Link
                    href={svc.href}
                    className="group flex h-full flex-col overflow-hidden border border-line bg-night-2 transition-colors hover:border-line-strong"
                  >
                    <span className="relative block aspect-[16/10] overflow-hidden">
                      <Image
                        src={ph.src}
                        alt={ph.alt}
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                        className="photo-grade photo-grade-hover object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        style={{ objectPosition: ph.focus }}
                      />
                      <span className="absolute left-4 top-4 bg-ink/85 px-2 py-1 font-label tabular text-white">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {svc.rate && (
                        <span className="absolute right-4 top-4 bg-ink/90 px-2.5 py-1 font-mono text-[0.72rem] font-semibold text-white">
                          {svc.rate}
                        </span>
                      )}
                    </span>

                    <span className="flex flex-1 flex-col p-6 md:p-7">
                      <span className="block font-display text-[1.75rem] leading-snug text-white">{svc.title}</span>
                      <span className="mt-3 block text-[0.94rem] leading-relaxed text-[#b8b8b8]">{svc.body}</span>
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-white">
                        Explore service
                        <Icon
                          name="arrowRight"
                          size={16}
                          className="text-signal transition-transform duration-500 group-hover:translate-x-1"
                        />
                      </span>
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Section>

      <PricingSection which="both" title="Transparent rates for Manchester sites" quoteHref="#quote" />

      {/* Standards & Compliance in Manchester */}
      <Section tone="night" aria-labelledby="manchester-standards-title">
        <div className="wrap">
          <SectionHeading
            id="manchester-standards-title"
            eyebrow="Audited standards & compliance"
            title="Standards & compliance in Manchester"
            lede="Every Greater Manchester officer and dog handler works under audited SIA Approved Contractor procedures, NASDU Associate Company Membership (C/0921), BS 7858 screening, Guard Dogs Act 1975 compliance and ICO data protection registration."
          />

          <div className="mt-14">
            <NumberedGrid items={manchesterStandards} columns={2} icons={["shield", "paw", "check", "radio"]} />
          </div>

          <Reveal delay={0.12} className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border border-line bg-ink/80 px-6 py-5 text-sm text-[#b8b8b8]">
              <span>
                Verify our accreditations directly: SIA Approved Contractor (register ref{" "}
                <span className="font-mono text-white">BOSESESC02</span>), NASDU{" "}
                <span className="font-mono text-white">{accreditations.nasdu.membership}</span>, BS 7858 vetting &amp;
                ICO registered.
              </span>
              <span className="flex flex-wrap items-center gap-4">
                <a
                  href={accreditations.sia.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-4 hover:text-signal-hover"
                >
                  SIA register <Icon name="arrowUpRight" size={14} />
                </a>
                <a
                  href={accreditations.nasdu.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-4 hover:text-signal-hover"
                >
                  NASDU certificate <Icon name="arrowUpRight" size={14} />
                </a>
              </span>
            </div>
          </Reveal>
        </div>
      </Section>

      <ChristmasBanner />
      <FaqSection faqs={manchesterFaqs} title="Manchester security FAQs" />
      <QuoteCta
        title="Arrange a free site check in Manchester"
        service="K9 security"
        showShutdownDates
        image="handlerMalinoisSite"
      />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 2: Minimal — Warm Alabaster Literary Editorial
   ────────────────────────────────────────────────────────────────────────── */

function MinimalManchesterFaq({ faqs }: { faqs: readonly Faq[] }) {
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

function ManchesterMinimal() {
  const showChristmas = new Date() <= new Date(christmas.showUntil);
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
  const LABEL = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#5C5C5C]";
  const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]";

  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
      {/* 1. Calm Alabaster Serif Masthead + Crisp White Quick-Quote Card */}
      <section aria-labelledby="mcr-min-hero-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-12 lg:py-20">
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#5C5C5C]">
              <li>
                <Link href="/" className={cn("transition-colors hover:text-[#171717]", FOCUS)}>
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#171717]">
                Manchester
              </li>
            </ol>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className={LABEL}>Greater Manchester · Central Operations Hub ({manchesterHub.postcode})</p>
              <h1
                id="mcr-min-hero-title"
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.5rem,1.45rem+3.3vw,4.25rem)] leading-[1.06] text-balance text-[#171717]",
                )}
              >
                K9 Security &amp; Guarding in Manchester.
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-[1.05rem] leading-[1.72] text-[#4A4A4A]">
                Coordinated from our central Manchester operations hub at {manchesterHub.fullAddress}, we deploy
                commercial B2B patrol dog units (from £18.00/hr, SIA-licensed handlers holding the NASDU Level 2 Award)
                and static security guards (from £17.90/hr) across all ten Greater Manchester boroughs and Warrington —
                with a free site risk assessment and written quote within 48 hours.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#quote"
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-12 items-center gap-2.5 rounded-md bg-[#171717] px-6 text-[0.94rem] font-medium text-[#FFFFFF] hover:bg-[#2E2E2E]",
                    FOCUS,
                  )}
                >
                  Request a Manchester quote <Icon name="arrowRight" size={16} />
                </a>
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-12 items-center gap-2.5 rounded-md border border-[#D8D5CD] bg-[#FFFFFF] px-5 text-[0.94rem] font-medium tabular text-[#171717] hover:border-[#171717] hover:bg-[#F3F1EC]",
                    FOCUS,
                  )}
                >
                  <Icon name="phone" size={15} className="text-[#4A4A4A]" />
                  {contact.phone.display}
                </a>
              </div>

              <div className="mt-10 border-t border-[#E6E4DE] pt-6">
                <p className={LABEL}>Commercial estates we patrol</p>
                <ul className="mt-3.5 flex flex-wrap gap-2">
                  {heroChips.map((chip) => (
                    <li key={chip}>
                      <a
                        href="#manchester-zones"
                        className={cn(
                          "inline-flex rounded-md border border-[#E6E4DE] bg-[#FFFFFF] px-3 py-1.5 text-[0.86rem] text-[#4A4A4A] transition-colors hover:border-[#171717] hover:text-[#171717]",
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

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-7 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E6E4DE] pb-5">
                  <div>
                    <h2 className={cn(SERIF, "text-[1.75rem] leading-tight text-[#171717]")}>
                      Free Manchester site check
                    </h2>
                    <p className="mt-1.5 text-[0.9rem] text-[#4A4A4A]">
                      Name, telephone and site postcode. Tailored written quote in 48 hours.
                    </p>
                  </div>
                  <span className="rounded border border-[#E6E4DE] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[0.68rem] uppercase text-[#5C5C5C]">
                    {manchesterHub.postcode} Hub
                  </span>
                </div>
                <EnquiryForm
                  variant="quick"
                  service="K9 security"
                  showShutdownDates
                  className="mt-6"
                  id="mcr-min-hero-form"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Hairline Accreditation & Local Proof Bar */}
      <section aria-label="Manchester accreditations" className="border-b border-[#E6E4DE] bg-[#FFFFFF]">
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
              <span className="mt-0.5 block font-mono text-[0.68rem] uppercase text-[#5C5C5C]">Ref BOSESESC02 ↗</span>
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
              <span className="mt-0.5 block font-mono text-[0.68rem] uppercase text-[#5C5C5C]">
                Valid to {accreditations.nasdu.validUntil} ↗
              </span>
            </span>
          </a>
          <div className="flex items-center gap-4 border-b border-[#E6E4DE] py-6 sm:border-b-0 lg:px-6">
            <Icon name="pin" size={20} className="shrink-0 text-[#171717]" />
            <span>
              <span className="block text-[0.92rem] font-medium text-[#171717]">Central Hub · {manchesterHub.postcode}</span>
              <span className="mt-0.5 block font-mono text-[0.68rem] uppercase text-[#5C5C5C]">
                CORE, 30 Brown Street
              </span>
            </span>
          </div>
          <div className="flex items-center gap-4 py-6 sm:pl-6 lg:pl-6">
            <Icon name="shield" size={20} className="shrink-0 text-[#171717]" />
            <span>
              <span className="block text-[0.92rem] font-medium text-[#171717]">All 10 Boroughs + Warrington</span>
              <span className="mt-0.5 block font-mono text-[0.68rem] uppercase text-[#5C5C5C]">
                24/7 UK Control Room
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* 3. Greater Manchester Commercial Zones — Editorial Hairline Ledger */}
      <section
        id="manchester-zones"
        aria-labelledby="mcr-min-zones-title"
        className="scroll-mt-24 border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-28"
      >
        <div className={WRAP}>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className={LABEL}>01 · Local Commercial &amp; Industrial Zones</p>
                <h2
                  id="mcr-min-zones-title"
                  className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3.1rem)] leading-[1.08] text-[#171717]")}
                >
                  Key estates we protect across Greater Manchester.
                </h2>
                <p className="mt-5 text-[0.98rem] leading-[1.72] text-[#4A4A4A]">
                  Out-of-hours patrol dog teams and SIA-licensed static officers protecting construction compounds,
                  distribution sheds, industrial yards and empty commercial buildings.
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
                  <figcaption className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                    Marked K9 patrol unit · Greater Manchester industrial deployment
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="border-t border-[#E6E4DE]">
                {manchesterZones.map((zone, i) => (
                  <li key={zone.name} className="border-b border-[#E6E4DE] py-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className={cn(SERIF, "text-[1.52rem] leading-snug text-[#171717]")}>{zone.name}</h3>
                      </div>
                      <span className="rounded border border-[#E6E4DE] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[0.72rem] text-[#4A4A4A]">
                        {zone.postcodes}
                      </span>
                    </div>
                    <p className="mt-3 pl-8 text-[0.95rem] leading-[1.68] text-[#4A4A4A]">{zone.summary}</p>
                    <p className="mt-3 pl-8 text-[0.89rem] leading-[1.6] text-[#5C5C5C]">
                      <span className="font-medium text-[#171717]">Night-time risks deterred: </span>
                      {zone.risks}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Clean Hairline Manchester Postcode, Corridor & Hub Index */}
      <section aria-labelledby="mcr-min-corridors-title" className="border-b border-[#E6E4DE] bg-[#FFFFFF] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Operations Hub Column */}
            <div className="lg:col-span-5">
              <p className={LABEL}>02 · Regional Operations Hub</p>
              <h2
                id="mcr-min-corridors-title"
                className={cn(SERIF, "mt-4 text-[clamp(1.95rem,1.25rem+2vw,2.85rem)] leading-[1.1] text-[#171717]")}
              >
                Central coordination from Brown Street, M2.
              </h2>

              <div className="mt-8 rounded-lg border border-[#E6E4DE] bg-[#FAF9F6] p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#171717]">
                    {manchesterHub.officeName}
                  </span>
                  <span className="font-mono text-[0.72rem] text-[#5C5C5C]">{manchesterHub.postcode}</span>
                </div>
                <address className={cn(SERIF, "mt-4 text-[1.6rem] not-italic leading-snug text-[#171717]")}>
                  {manchesterHub.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <p className="mt-4 text-[0.94rem] leading-[1.68] text-[#4A4A4A]">{manchesterHub.note}</p>
                <p className="mt-3 border-t border-[#E6E4DE] pt-3 text-[0.83rem] leading-[1.6] text-[#5C5C5C]">
                  {hubAppointmentNote}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={contact.phone.href}
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md bg-[#171717] px-4 text-[0.9rem] font-medium tabular text-[#FFFFFF] hover:bg-[#2E2E2E]",
                      FOCUS,
                    )}
                  >
                    <Icon name="phone" size={14} /> {contact.phone.display}
                  </a>
                  <a
                    href={manchesterWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md border border-[#D8D5CD] bg-[#FFFFFF] px-4 text-[0.9rem] font-medium text-[#171717] hover:border-[#171717]",
                      FOCUS,
                    )}
                  >
                    <Icon name="whatsapp" size={15} className="text-[#15803d]" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Clean Hairline Postcode / Borough / Corridor Index */}
            <div className="lg:col-span-7">
              <div>
                <p className={LABEL}>Motorway corridors covered</p>
                <ul className="mt-4 border-t border-[#E6E4DE]">
                  {manchesterCorridors.map((corridor) => (
                    <li
                      key={corridor.code}
                      className="grid gap-2 border-b border-[#E6E4DE] py-4 sm:grid-cols-[72px_210px_1fr] sm:items-baseline"
                    >
                      <span className="font-mono text-[0.82rem] font-semibold text-[#171717]">{corridor.code}</span>
                      <span className="text-[0.95rem] font-medium text-[#171717]">{corridor.label}</span>
                      <span className="text-[0.92rem] text-[#4A4A4A]">{corridor.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <p className={LABEL}>All 10 Greater Manchester boroughs &amp; Warrington</p>
                <ul className="mt-4 grid grid-cols-2 border-t border-[#E6E4DE] sm:grid-cols-3">
                  {manchesterBoroughs.map((borough) => (
                    <li
                      key={borough}
                      className="flex items-center gap-2 border-b border-[#E6E4DE] py-3 text-[0.94rem] text-[#171717]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#171717]" aria-hidden="true" />
                      {borough}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <p className={LABEL}>Regular postcode index</p>
                <ul className="mt-3.5 flex flex-wrap gap-2">
                  {manchesterPostcodes.map((code) => (
                    <li
                      key={code}
                      className="rounded border border-[#E6E4DE] bg-[#FAF9F6] px-3 py-1 font-mono text-[0.78rem] text-[#171717]"
                    >
                      {code}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Manchester Commercial Services Hairline Ledger */}
      <section aria-labelledby="mcr-min-services-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={LABEL}>03 · Commercial B2B Services</p>
              <h2
                id="mcr-min-services-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3.1rem)] leading-[1.08] text-[#171717]")}
              >
                Services deployed across Greater Manchester.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-4 text-[0.9rem] leading-[1.64] text-[#4A4A4A]">
                <span className="font-medium text-[#171717]">Commercial patrol dogs only.</span> All K9 units work to BS
                8517-1 and the Guard Dogs Act 1975 for commercial B2B sites. We do not offer domestic protection dogs,
                search dogs or drug detection dogs.
              </p>
            </div>
          </div>

          <ul className="mt-12 border-t border-[#E6E4DE]">
            {manchesterServices.map((svc, i) => (
              <li key={svc.href} className="border-b border-[#E6E4DE]">
                <Link
                  href={svc.href}
                  className={cn(
                    "group -mx-3 grid grid-cols-1 items-baseline gap-3 rounded-md px-3 py-6 transition-colors hover:bg-[#F3F1EC] md:grid-cols-[48px_240px_1fr_auto] md:gap-8",
                    FOCUS,
                  )}
                >
                  <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={cn(SERIF, "text-[1.4rem] leading-snug text-[#171717]")}>{svc.title}</span>
                  <span className="text-[0.94rem] leading-[1.64] text-[#4A4A4A]">{svc.body}</span>
                  <span className="flex items-center justify-between gap-4 md:justify-end">
                    <span className="rounded bg-[#FFFFFF] px-2.5 py-1 font-mono text-[0.7rem] text-[#171717]">
                      {svc.rate ?? "Site quoted"}
                    </span>
                    <Icon
                      name="arrowRight"
                      size={16}
                      className="text-[#5C5C5C] transition-transform group-hover:translate-x-0.5 group-hover:text-[#171717]"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Flat White Side-by-Side Pricing Sheets on Stone */}
      <section aria-labelledby="mcr-min-rates-title" className="border-b border-[#E6E4DE] bg-[#F3F1EC] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={LABEL}>04 · Transparent Manchester Rates</p>
              <h2
                id="mcr-min-rates-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3.1rem)] leading-[1.08] text-[#171717]")}
              >
                Clear hourly rates, confirmed in writing.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.96rem] leading-[1.7] text-[#4A4A4A]">{pricing.note}</p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {(["dog", "guard"] as const).map((key) => {
              const tier = pricing[key];
              return (
                <div key={key} className="flex flex-col rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 lg:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={LABEL}>{tier.subtitle}</p>
                      <h3 className={cn(SERIF, "mt-2 text-[1.75rem] text-[#171717]")}>{tier.title}</h3>
                    </div>
                    <span className="rounded bg-[#F3F1EC] px-2.5 py-1 font-mono text-[0.68rem] uppercase text-[#171717]">
                      {key === "dog" ? "NASDU L2 K9" : "SIA Licensed"}
                    </span>
                  </div>
                  <div className="mt-8 flex items-baseline gap-2">
                    <span className="font-mono text-[0.72rem] uppercase text-[#5C5C5C]">From</span>
                    <span className={cn(SERIF, "tabular text-[2.95rem] leading-none text-[#171717]")}>{tier.from}</span>
                    <span className="font-mono text-[0.78rem] text-[#5C5C5C]">/ hr</span>
                  </div>
                  <p className="mt-2 text-[0.9rem] text-[#4A4A4A]">{tier.range}</p>
                  <ul className="mt-7 space-y-3 border-t border-[#E6E4DE] pt-6 text-[0.94rem] text-[#4A4A4A]">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#171717]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <a
                      href="#quote"
                      className={cn(
                        "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                        FOCUS,
                      )}
                    >
                      Arrange a free Manchester site visit <Icon name="arrowRight" size={15} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Hairline Standards & Welfare Narrative */}
      <section aria-labelledby="mcr-min-standards-title" className="border-b border-[#E6E4DE] bg-[#FFFFFF] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className={LABEL}>05 · Governance &amp; Welfare</p>
              <h2
                id="mcr-min-standards-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.25rem+2.1vw,2.95rem)] leading-[1.1] text-[#171717]")}
              >
                Standards &amp; compliance in Manchester.
              </h2>
              <p className="mt-4 text-[0.97rem] leading-[1.7] text-[#4A4A4A]">
                Every Greater Manchester officer and dog handler works under SIA Approved Contractor governance
                (BOSESESC02), NASDU Associate Membership (C/0921, valid until {accreditations.nasdu.validUntil}), BS
                7858 vetting, Guard Dogs Act 1975 compliance and ICO registration.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a
                  href={accreditations.sia.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                    FOCUS,
                  )}
                >
                  SIA register <Icon name="arrowUpRight" size={14} />
                </a>
                <a
                  href={accreditations.nasdu.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                    FOCUS,
                  )}
                >
                  NASDU certificate <Icon name="arrowUpRight" size={14} />
                </a>
                <Image src={accreditations.ico.logo} alt="ICO registered" width={400} height={225} className="h-5 w-auto" />
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="border-t border-[#E6E4DE]">
                {manchesterStandards.map((std, i) => (
                  <li key={std.title} className="grid gap-2 border-b border-[#E6E4DE] py-5 sm:grid-cols-[44px_1fr]">
                    <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[1.04rem] font-medium text-[#171717]">{std.title}</h3>
                      <p className="mt-1.5 text-[0.94rem] leading-[1.66] text-[#4A4A4A]">{std.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              {showChristmas && (
                <div className="mt-10 rounded-lg border border-[#E6E4DE] bg-[#FAF9F6] p-6">
                  <p className={LABEL}>{christmas.eyebrow} · Manchester Shutdown Cover</p>
                  <p className="mt-2 text-[0.95rem] leading-[1.66] text-[#4A4A4A]">{christmas.body}</p>
                  <a
                    href="#quote"
                    className={cn(
                      "mt-4 inline-flex items-center gap-2 text-[0.9rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                      FOCUS,
                    )}
                  >
                    Book Manchester shutdown cover <Icon name="arrowRight" size={14} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Pure Boxless + / - FAQ Accordion */}
      <section aria-labelledby="mcr-min-faq-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className={LABEL}>06 · Questions</p>
              <h2
                id="mcr-min-faq-title"
                className={cn(SERIF, "mt-4 text-[clamp(1.9rem,1.25rem+2vw,2.75rem)] leading-[1.12] text-[#171717]")}
              >
                Manchester security FAQs.
              </h2>
              <p className="mt-4 text-[0.95rem] leading-[1.68] text-[#4A4A4A]">
                Urgent cover needed tonight across Greater Manchester? Call{" "}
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
              <MinimalManchesterFaq faqs={manchesterFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Quiet White Closing Consultation Block */}
      <section id="quote" aria-labelledby="mcr-min-quote-title" className="scroll-mt-24 bg-[#FAF9F6] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-12 rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 sm:p-10 lg:grid-cols-12 lg:items-start lg:p-14">
            <div className="lg:col-span-6">
              <p className={LABEL}>Manchester Operations Hub · {manchesterHub.postcode}</p>
              <h2
                id="mcr-min-quote-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3rem)] leading-[1.08] text-[#171717]")}
              >
                Arrange a free site check in Manchester.
              </h2>
              <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#4A4A4A]">
                Share your Greater Manchester postcode and required hours. We visit the site free of charge and send a
                tailored written quote within 48 hours.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E6E4DE] pt-6">
                <a href={contact.phone.href} className={FOCUS}>
                  <span className="block font-mono text-[0.68rem] uppercase text-[#5C5C5C]">24/7 UK Control Room</span>
                  <span className={cn(SERIF, "mt-1 block text-[2rem] leading-none tabular text-[#171717]")}>
                    {contact.phone.display}
                  </span>
                </a>
                <a
                  href={manchesterWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-2 text-[0.9rem] font-medium text-[#171717] underline decoration-[#D8D5CD] underline-offset-4 hover:decoration-[#171717]",
                    FOCUS,
                  )}
                >
                  <Icon name="whatsapp" size={16} className="text-[#15803d]" /> WhatsApp Manchester
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-lg border border-[#E6E4DE] bg-[#FAF9F6] p-6 sm:p-8">
                <h3 className={cn(SERIF, "text-[1.6rem] text-[#171717]")}>Request your written quote</h3>
                <EnquiryForm
                  variant="quick"
                  service="K9 security"
                  showShutdownDates
                  className="mt-6"
                  id="mcr-min-closing-form"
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

function CorporateManchesterFaq({ faqs }: { faqs: readonly Faq[] }) {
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
                className="flex w-full items-start justify-between gap-5 px-6 py-5 text-left transition-colors hover:bg-[#F4F6F9]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1F36] sm:px-7"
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

function ManchesterCorporate() {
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
      {/* 1. Full-Width Deep British Navy #0F1F36 Hero Banner + White B2B Quote Card */}
      <section
        data-surface="dark"
        aria-labelledby="mcr-corp-hero-title"
        className="bg-[#0F1F36] py-12 text-[#FFFFFF] lg:py-18"
      >
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#CBD5E1]">
              <li>
                <Link href="/" className={cn("hover:text-[#FFFFFF]", FOCUS_DARK)}>
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#FFFFFF]">
                Manchester
              </li>
            </ol>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_DARK}>
                  Greater Manchester · Regional Hub {manchesterHub.postcode}
                </p>
              </div>
              <h1
                id="mcr-corp-hero-title"
                className={cn(
                  HEADING,
                  "mt-5 text-[clamp(2.25rem,1.4rem+2.7vw,3.55rem)] leading-[1.08] text-balance text-[#FFFFFF]",
                )}
              >
                K9 Security &amp; SIA Guarding in Manchester.
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-[1.02rem] leading-[1.68] text-[#CBD5E1]">
                Coordinated from our central Manchester operations hub at {manchesterHub.fullAddress}, we deploy
                commercial patrol dog teams (from £18.00/hr, SIA-licensed NASDU Level 2 handlers) and static guards
                (from £17.90/hr) across all ten Greater Manchester boroughs and Warrington.
              </p>

              <ul className="mt-7 grid gap-2.5 text-[0.9rem] font-medium text-[#FFFFFF] sm:grid-cols-2">
                <li className="flex items-center gap-2.5">
                  <Icon name="check" size={16} strokeWidth={2.2} className="shrink-0 text-[#CBD5E1]" />
                  K9 Patrol Dogs from £18.00/hr
                </li>
                <li className="flex items-center gap-2.5">
                  <Icon name="check" size={16} strokeWidth={2.2} className="shrink-0 text-[#CBD5E1]" />
                  Static SIA Guards from £17.90/hr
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
                    "inline-flex h-12 items-center gap-2.5 rounded-md bg-[#FFFFFF] px-6 font-mono text-[0.94rem] font-semibold tabular text-[#0F1F36] hover:bg-[#F4F6F9]",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="phone" size={16} /> {contact.phone.display}
                </a>
                <a
                  href={manchesterWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex h-12 items-center gap-2 rounded-md border border-white/30 bg-[#162944] px-5 text-[0.92rem] font-semibold text-[#FFFFFF] hover:border-white/60",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="whatsapp" size={16} className="text-[#4ade80]" /> WhatsApp Manchester
                </a>
              </div>

              <div className="mt-9 border-t border-white/15 pt-5">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#B8C7D9]">
                  Primary Manchester deployment zones
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {heroChips.map((chip) => (
                    <li key={chip}>
                      <a
                        href="#manchester-zones"
                        className={cn(
                          "inline-flex rounded border border-white/20 bg-[#162944] px-3 py-1 text-[0.82rem] font-medium text-[#FFFFFF] hover:border-white/50",
                          FOCUS_DARK,
                        )}
                      >
                        {chip}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-6 text-[#0F1F36] shadow-xl sm:p-8">
                <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#B91C1C]">
                  Greater Manchester Operations
                </p>
                <h2 className={cn(HEADING, "mt-1 text-[1.45rem] text-[#0F1F36]")}>Request a Manchester quote</h2>
                <p className="mt-1 text-[0.88rem] text-[#3D4C61]">
                  Free site assessment &amp; written quotation within 48 hours.
                </p>
                <EnquiryForm
                  variant="quick"
                  service="K9 security"
                  showShutdownDates
                  className="mt-5"
                  id="mcr-corp-hero-form"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Operations Hub & Rates Executive Summary Bar */}
      <section aria-label="Manchester operations summary" className="border-b border-[#DCE3EC] bg-[#FFFFFF]">
        <div className={cn(WRAP, "grid grid-cols-2 divide-y divide-[#DCE3EC] lg:grid-cols-4 lg:divide-x lg:divide-y-0")}>
          <div className="py-6 pr-4 lg:pr-6">
            <p className={EYEBROW_LIGHT}>Operations Hub</p>
            <p className={cn(HEADING, "mt-1.5 text-[1.15rem] text-[#0F1F36]")}>30 Brown St, M2 1DH</p>
            <p className="mt-1 text-[0.83rem] text-[#3D4C61]">By appointment · 24/7 dispatch</p>
          </div>
          <div className="border-l border-[#DCE3EC] py-6 pl-4 lg:border-l-0 lg:px-6">
            <p className={EYEBROW_LIGHT}>Patrol Dog Team</p>
            <p className={cn(HEADING, "mt-1.5 font-mono text-[1.3rem] tabular text-[#0F1F36]")}>£18.00 – £22.40/hr</p>
            <p className="mt-1 text-[0.83rem] text-[#3D4C61]">NASDU L2 handler · BS 8517-1</p>
          </div>
          <div className="py-6 pr-4 lg:px-6">
            <p className={EYEBROW_LIGHT}>Static Security Guard</p>
            <p className={cn(HEADING, "mt-1.5 font-mono text-[1.3rem] tabular text-[#0F1F36]")}>£17.90 – £22.30/hr</p>
            <p className="mt-1 text-[0.83rem] text-[#3D4C61]">SIA-licensed · BS 7858 vetted</p>
          </div>
          <div className="border-l border-[#DCE3EC] py-6 pl-4 lg:border-l-0 lg:pl-6">
            <p className={EYEBROW_LIGHT}>Coverage Footprint</p>
            <p className={cn(HEADING, "mt-1.5 text-[1.15rem] text-[#0F1F36]")}>10 Boroughs + Warrington</p>
            <p className="mt-1 text-[0.83rem] text-[#3D4C61]">M60 · M62 · M56 · M61 corridors</p>
          </div>
        </div>
      </section>

      {/* 3. Scannable B2B Zone Deployment Matrix + Corridor & Borough Directory */}
      <section
        id="manchester-zones"
        aria-labelledby="mcr-corp-zones-title"
        className="scroll-mt-24 border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24"
      >
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_LIGHT}>01 · Zone Deployment Matrix &amp; Corridors</p>
              </div>
              <h2
                id="mcr-corp-zones-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.8rem,1.25rem+1.8vw,2.65rem)] leading-[1.12] text-[#0F1F36]",
                )}
              >
                Greater Manchester industrial &amp; commercial zones.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.95rem] leading-[1.66] text-[#3D4C61]">
                Mapped by postcode cluster, estate profile and primary after-hours risk exposure for facilities,
                construction and property directors.
              </p>
            </div>
          </div>

          {/* Zone Deployment Matrix Table */}
          <div className="mt-10 overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-left">
                <caption className="sr-only">Greater Manchester industrial and commercial security zones</caption>
                <thead>
                  <tr className="border-b border-[#DCE3EC] bg-[#F4F6F9] font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#4B5B70]">
                    <th scope="col" className="w-[24%] px-6 py-4">
                      Estate / Commercial Zone
                    </th>
                    <th scope="col" className="w-[15%] border-l border-[#DCE3EC] px-5 py-4">
                      Postcodes
                    </th>
                    <th scope="col" className="w-[33%] border-l border-[#DCE3EC] px-6 py-4">
                      Site Profile
                    </th>
                    <th scope="col" className="w-[28%] border-l border-[#DCE3EC] px-6 py-4 text-[#0F1F36]">
                      Night-Time Risks Deterred
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE3EC] text-[0.91rem]">
                  {manchesterZones.map((zone) => (
                    <tr key={zone.name}>
                      <th scope="row" className="bg-[#F4F6F9]/45 px-6 py-5 align-top font-semibold text-[#0F1F36]">
                        {zone.name}
                      </th>
                      <td className="border-l border-[#DCE3EC] px-5 py-5 align-top font-mono text-[0.8rem] font-semibold text-[#0F1F36]">
                        {zone.postcodes}
                      </td>
                      <td className="border-l border-[#DCE3EC] px-6 py-5 align-top text-[#3D4C61]">{zone.summary}</td>
                      <td className="border-l border-[#DCE3EC] px-6 py-5 align-top text-[#0F1F36]">{zone.risks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Motorway Corridors + Hub + Boroughs/Postcodes Directory */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="rounded-lg border border-[#DCE3EC] border-t-2 border-t-[#B91C1C] bg-[#FFFFFF] p-7 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <p className={EYEBROW_LIGHT}>{manchesterHub.officeName}</p>
                <span className="rounded border border-[#DCE3EC] bg-[#F4F6F9] px-2.5 py-0.5 font-mono text-[0.74rem] font-semibold text-[#0F1F36]">
                  {manchesterHub.postcode}
                </span>
              </div>
              <address className={cn(HEADING, "mt-4 text-[1.45rem] not-italic leading-snug text-[#0F1F36]")}>
                {manchesterHub.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-3 text-[0.92rem] leading-[1.64] text-[#3D4C61]">{manchesterHub.note}</p>
              <p className="mt-3 border-t border-[#DCE3EC] pt-3 text-[0.82rem] leading-[1.58] text-[#4B5B70]">
                {hubAppointmentNote}
              </p>

              <div className="mt-6 border-t border-[#DCE3EC] pt-5">
                <p className={EYEBROW_LIGHT}>Regular Postcode Directory</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {manchesterPostcodes.map((code) => (
                    <li
                      key={code}
                      className="rounded border border-[#DCE3EC] bg-[#F4F6F9] px-2.5 py-1 font-mono text-[0.76rem] font-medium text-[#0F1F36]"
                    >
                      {code}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-7">
                <p className={EYEBROW_LIGHT}>Motorway Corridor Matrix</p>
                <h3 className={cn(HEADING, "mt-1.5 text-[1.3rem] text-[#0F1F36]")}>
                  Rapid regional access across the M60 orbital
                </h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {manchesterCorridors.map((c) => (
                    <div key={c.code} className="rounded-md border border-[#DCE3EC] bg-[#F4F6F9] p-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          data-surface="dark"
                          className="rounded bg-[#0F1F36] px-2.5 py-0.5 font-mono text-[0.76rem] font-bold text-[#FFFFFF]"
                        >
                          {c.code}
                        </span>
                        <span className="text-[0.9rem] font-semibold text-[#0F1F36]">{c.label}</span>
                      </div>
                      <p className="mt-2 text-[0.86rem] leading-[1.58] text-[#3D4C61]">{c.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-7">
                <p className={EYEBROW_LIGHT}>Borough Directory</p>
                <h3 className={cn(HEADING, "mt-1.5 text-[1.3rem] text-[#0F1F36]")}>
                  All 10 Greater Manchester boroughs &amp; Warrington
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
                  {manchesterBoroughs.map((borough) => (
                    <li
                      key={borough}
                      className="flex items-center gap-2 border-b border-[#DCE3EC] py-2 text-[0.92rem] font-medium text-[#0F1F36]"
                    >
                      <Icon name="check" size={14} strokeWidth={2.2} className="shrink-0 text-[#0F1F36]" />
                      {borough}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Deployed Across Manchester */}
      <section aria-labelledby="mcr-corp-services-title" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_LIGHT}>02 · Commercial B2B Capabilities</p>
              </div>
              <h2
                id="mcr-corp-services-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.8rem,1.25rem+1.8vw,2.65rem)] leading-[1.12] text-[#0F1F36]",
                )}
              >
                Services deployed across Manchester.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#DCE3EC] border-l-2 border-l-[#0F1F36] bg-[#F4F6F9] p-4 text-[0.88rem] leading-[1.6] text-[#3D4C61]">
                <span className="font-semibold text-[#0F1F36]">Commercial patrol dogs only.</span> All K9 units work to
                BS 8517-1 and the Guard Dogs Act 1975. We do not offer domestic protection, search or drug detection
                dogs.
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {manchesterServices.map((svc, idx) => {
              const ph = photos[svc.image];
              return (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] transition-colors hover:border-[#0F1F36]/45",
                    FOCUS_LIGHT,
                  )}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#DCE3EC] bg-[#F4F6F9]">
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      preload={idx === 0}
                      sizes="(min-width:1024px) 31vw, (min-width:768px) 48vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: ph.focus }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.72rem] tabular text-[#4B5B70]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded border border-[#DCE3EC] bg-[#F4F6F9] px-2.5 py-0.5 font-mono text-[0.72rem] font-semibold text-[#0F1F36]">
                        {svc.rate ?? "Site quoted"}
                      </span>
                    </div>
                    <h3 className={cn(HEADING, "mt-3.5 text-[1.18rem] leading-snug text-[#0F1F36]")}>{svc.title}</h3>
                    <p className="mt-2 text-[0.91rem] leading-[1.62] text-[#3D4C61]">{svc.body}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.88rem] font-semibold text-[#0F1F36]">
                      Explore service <Icon name="arrowRight" size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. B2B Manchester Rates Specification Table */}
      <section aria-labelledby="mcr-corp-rates-title" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_LIGHT}>03 · Transparent Manchester Rates</p>
              </div>
              <h2
                id="mcr-corp-rates-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.8rem,1.25rem+1.8vw,2.65rem)] leading-[1.12] text-[#0F1F36]",
                )}
              >
                Rate specification &amp; mobilisation schedule.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.95rem] leading-[1.66] text-[#3D4C61]">{pricing.note}</p>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">Manchester static security guard and patrol dog team hourly rates</caption>
                <thead>
                  <tr className="border-b border-[#DCE3EC] bg-[#F4F6F9] font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#4B5B70]">
                    <th scope="col" className="w-[24%] px-6 py-4">
                      Specification
                    </th>
                    <th scope="col" className="w-[38%] border-l border-[#DCE3EC] px-6 py-4 text-[#0F1F36]">
                      Static Security Guard (From £17.90/hr)
                    </th>
                    <th
                      scope="col"
                      className="w-[38%] border-l border-[#DCE3EC] border-t-2 border-t-[#0F1F36] bg-[#FFFFFF] px-6 py-4 text-[#0F1F36]"
                    >
                      Patrol Dog &amp; Handler (From £18.00/hr)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE3EC] text-[0.92rem]">
                  {manchesterRateComparison.map((row) => (
                    <tr key={row.spec}>
                      <th scope="row" className="bg-[#F4F6F9]/55 px-6 py-4 font-semibold text-[#0F1F36]">
                        {row.spec}
                      </th>
                      <td className="border-l border-[#DCE3EC] px-6 py-4 text-[#3D4C61]">{row.guard}</td>
                      <td className="border-l border-[#DCE3EC] px-6 py-4 font-medium text-[#0F1F36]">{row.dog}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {showChristmas && (
            <div className="mt-8 rounded-lg border border-[#DCE3EC] border-l-2 border-l-[#B91C1C] bg-[#FFFFFF] p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#B91C1C]">
                    {christmas.eyebrow} · Manchester Shutdown Cover
                  </p>
                  <h3 className={cn(HEADING, "mt-1.5 text-[1.4rem] text-[#0F1F36]")}>{christmas.title}</h3>
                  <p className="mt-1.5 text-[0.93rem] text-[#3D4C61]">{christmas.body}</p>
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
                    Book shutdown dates <Icon name="arrowRight" size={15} />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. Centerpiece Deep British Navy #0F1F36 Compliance & Dog Welfare Band */}
      <section
        data-surface="dark"
        aria-labelledby="mcr-corp-standards-title"
        className="bg-[#0F1F36] py-20 text-[#FFFFFF] lg:py-24"
      >
        <div className={WRAP}>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
              <p className={EYEBROW_DARK}>04 · Audited Standards &amp; Dog Welfare</p>
            </div>
            <h2
              id="mcr-corp-standards-title"
              className={cn(
                HEADING,
                "mt-3.5 text-[clamp(1.8rem,1.25rem+1.8vw,2.65rem)] leading-[1.12] text-[#FFFFFF]",
              )}
            >
              Standards, compliance &amp; canine welfare in Manchester.
            </h2>
            <p className="mt-4 text-[0.97rem] leading-[1.68] text-[#CBD5E1]">
              Every Greater Manchester officer and dog handler works under audited SIA Approved Contractor procedures
              (BOSESESC02), NASDU Associate Company Membership (C/0921), BS 7858 vetting, Guard Dogs Act 1975
              compliance and ICO registration.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <a
                  href={accreditations.sia.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group flex flex-col rounded-lg border border-white/15 bg-[#162944] p-6 hover:border-white/40",
                    FOCUS_DARK,
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-16 items-center justify-center rounded bg-[#FFFFFF] px-3 py-2">
                      <Image src={accreditations.sia.logo} alt="SIA ACS logo" width={101} height={122} className="h-12 w-auto" />
                    </span>
                    <span className="rounded border border-white/20 bg-[#0F1F36] px-2.5 py-1 font-mono text-[0.7rem] text-[#CBD5E1]">
                      BOSESESC02
                    </span>
                  </div>
                  <h3 className={cn(HEADING, "mt-5 text-[1.12rem] text-[#FFFFFF]")}>{accreditations.sia.name}</h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.86rem] font-semibold text-[#FFFFFF] underline decoration-white/35 underline-offset-4">
                    Verify SIA register <Icon name="arrowUpRight" size={14} />
                  </span>
                </a>

                <a
                  href={accreditations.nasdu.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group flex flex-col rounded-lg border border-white/15 bg-[#162944] p-6 hover:border-white/40",
                    FOCUS_DARK,
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-16 items-center justify-center rounded bg-[#FFFFFF] px-3 py-2">
                      <Image src={accreditations.nasdu.logo} alt="NASDU logo" width={535} height={210} className="h-10 w-auto" />
                    </span>
                    <span className="rounded border border-white/20 bg-[#0F1F36] px-2.5 py-1 font-mono text-[0.7rem] text-[#CBD5E1]">
                      {accreditations.nasdu.membership}
                    </span>
                  </div>
                  <h3 className={cn(HEADING, "mt-5 text-[1.12rem] text-[#FFFFFF]")}>NASDU Associate Member</h3>
                  <p className="mt-1.5 text-[0.84rem] text-[#CBD5E1]">Valid until {accreditations.nasdu.validUntil}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[0.86rem] font-semibold text-[#FFFFFF] underline decoration-white/35 underline-offset-4">
                    View certificate <Icon name="arrowUpRight" size={14} />
                  </span>
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {manchesterStandards.map((std) => (
                  <div key={std.title} className="rounded-lg border border-white/15 bg-[#162944] p-5">
                    <h3 className={cn(HEADING, "text-[1rem] text-[#FFFFFF]")}>{std.title}</h3>
                    <p className="mt-1.5 text-[0.86rem] leading-[1.6] text-[#CBD5E1]">{std.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-white/15 bg-[#162944] lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/15">
                <Image
                  src={photos.kennelsSite.src}
                  alt={photos.kennelsSite.alt}
                  fill
                  sizes="(min-width:1024px) 38vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: photos.kennelsSite.focus }}
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <p className={EYEBROW_DARK}>Working Dog Welfare &amp; ICO</p>
                  <span className="inline-flex rounded bg-[#FFFFFF] px-2 py-1">
                    <Image src={accreditations.ico.logo} alt="ICO registered" width={400} height={225} className="h-4 w-auto" />
                  </span>
                </div>
                <dl className="mt-4 grid gap-4 border-t border-white/15 pt-4 sm:grid-cols-2">
                  {welfarePoints.map((w) => (
                    <div key={w.title}>
                      <dt className="text-[0.89rem] font-semibold text-[#FFFFFF]">{w.title}</dt>
                      <dd className="mt-1 text-[0.82rem] leading-[1.56] text-[#CBD5E1]">{w.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bordered Corporate FAQ Accordion */}
      <section aria-labelledby="mcr-corp-faq-title" className="border-b border-[#DCE3EC] bg-[#F4F6F9] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_LIGHT}>05 · Manchester Buyer FAQs</p>
              </div>
              <h2
                id="mcr-corp-faq-title"
                className={cn(
                  HEADING,
                  "mt-3.5 text-[clamp(1.75rem,1.25rem+1.6vw,2.45rem)] leading-[1.12] text-[#0F1F36]",
                )}
              >
                Manchester security FAQs.
              </h2>
              <div className="mt-7 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-6">
                <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#0F1F36]">
                  24/7 UK Control Room
                </p>
                <p className="mt-2 text-[0.88rem] text-[#3D4C61]">
                  Urgent deployment needed in Trafford Park, Salford or across Greater Manchester?
                </p>
                <a
                  href={contact.phone.href}
                  className={cn(
                    "mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#DCE3EC] bg-[#F4F6F9] font-mono text-[0.94rem] font-semibold tabular text-[#0F1F36] hover:border-[#0F1F36] hover:bg-[#FFFFFF]",
                    FOCUS_LIGHT,
                  )}
                >
                  <Icon name="phone" size={15} /> {contact.phone.display}
                </a>
              </div>
            </div>
            <div className="lg:col-span-8">
              <CorporateManchesterFaq faqs={manchesterFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Crisp Executive Closing Bar */}
      <section id="quote" aria-labelledby="mcr-corp-quote-title" className="scroll-mt-24 bg-[#FFFFFF] py-16 lg:py-22">
        <div className={WRAP}>
          <div className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-8 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                  <p className={EYEBROW_LIGHT}>Free Manchester Site Assessment · 48h Quote</p>
                </div>
                <h2
                  id="mcr-corp-quote-title"
                  className={cn(HEADING, "mt-3.5 text-[clamp(1.8rem,1.25rem+1.8vw,2.6rem)] leading-[1.1] text-[#0F1F36]")}
                >
                  Arrange a free site check in Manchester.
                </h2>
                <p className="mt-3.5 text-[0.96rem] leading-[1.68] text-[#3D4C61]">
                  Coordinated from {manchesterHub.fullAddress}. Share your postcode and cover hours for a free on-site
                  risk assessment and written quote within 48 hours.
                </p>
                <ol className="mt-7 grid gap-4 sm:grid-cols-2">
                  {processSteps.map((step, i) => (
                    <li key={step.title} className="rounded-md border border-[#DCE3EC] bg-[#FFFFFF] p-4">
                      <span className="font-mono text-[0.7rem] font-semibold tabular text-[#4B5B70]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-1 text-[0.92rem] font-semibold text-[#0F1F36]">{step.title}</p>
                      <p className="mt-1 text-[0.84rem] text-[#3D4C61]">{step.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-6 sm:p-8">
                  <h3 className={cn(HEADING, "text-[1.35rem] text-[#0F1F36]")}>Request Manchester quotation</h3>
                  <EnquiryForm
                    variant="quick"
                    service="K9 security"
                    showShutdownDates
                    className="mt-5"
                    id="mcr-corp-closing-form"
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

function SwissSectionTag({ code, label }: { code: string; label: string }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#525252]">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
      <span className="tabular text-[#0A0A0A]">{code}</span>
      <span aria-hidden="true">/</span>
      <span>{label}</span>
    </p>
  );
}

function SwissManchesterFaq({ faqs }: { faqs: readonly Faq[] }) {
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
                className="group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:bg-[#F7F7F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] sm:px-3"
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

function ManchesterSwiss() {
  const showChristmas = new Date() <= new Date(christmas.showUntil);
  const WRAP = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";

  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      {/* 1. Full-Width 3-Cell Hairline Masthead + Split Brief & Sharp Square Quote Form */}
      <section aria-labelledby="mcr-swiss-hero-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] pt-8 lg:pt-10">
        <div className={WRAP}>
          <div className="grid grid-cols-1 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] font-mono text-[0.69rem] font-medium uppercase tracking-[0.11em] text-[#3F3F3F] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 py-2.5 sm:pr-4">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              <span className="text-[#0A0A0A]">MCR / {manchesterHub.postcode} HUB</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-center sm:px-4">
              <span>SIA ACS BOSESESC02 · NASDU {accreditations.nasdu.membership}</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-end sm:pl-4">
              <a
                href={contact.phone.href}
                className={cn("inline-flex items-center gap-2 tabular text-[#0A0A0A] hover:text-[#C81E1E]", FOCUS_LIGHT)}
              >
                <span className="text-[#525252]">24/7 DISPATCH ·</span>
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
                  MANCHESTER
                </li>
              </ol>
            </nav>
            <h1
              id="mcr-swiss-hero-title"
              className="text-[clamp(2.55rem,1.45rem+3.8vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#0A0A0A]"
            >
              K9 Security &amp; Guarding in Manchester.
            </h1>
          </div>

          <div className="grid border-t border-[#E2E2E2] lg:grid-cols-12">
            <div className="flex flex-col justify-between py-8 lg:col-span-7 lg:border-r lg:border-[#E2E2E2] lg:py-10 lg:pr-10">
              <div>
                <p className="max-w-2xl text-[1.01rem] leading-[1.66] text-[#3F3F3F]">
                  Coordinated from our central Manchester operations hub at {manchesterHub.fullAddress}, deploying
                  commercial B2B patrol dog units (from £18.00/hr, SIA-licensed NASDU Level 2 handlers) and static
                  security guards (from £17.90/hr) across all ten Greater Manchester boroughs and Warrington.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#manchester-zones"
                    data-surface="dark"
                    className={cn(
                      "inline-flex h-12 items-center gap-2.5 rounded-none bg-[#0A0A0A] px-6 text-[0.9rem] font-semibold text-[#FFFFFF] hover:bg-[#262626]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Zone matrix <Icon name="arrowRight" size={15} />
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

                <dl className="mt-9 grid grid-cols-3 gap-px border border-[#E2E2E2] bg-[#E2E2E2]">
                  <div className="bg-[#FFFFFF] p-4">
                    <dd className="text-[1.2rem] font-bold leading-none tabular text-[#0A0A0A] sm:text-[1.4rem]">
                      {pricing.dog.from}/HR
                    </dd>
                    <dt className="mt-1.5 font-mono text-[0.65rem] uppercase text-[#525252]">K9 Patrols From</dt>
                  </div>
                  <div className="bg-[#FFFFFF] p-4">
                    <dd className="text-[1.2rem] font-bold leading-none tabular text-[#0A0A0A] sm:text-[1.4rem]">
                      {pricing.guard.from}/HR
                    </dd>
                    <dt className="mt-1.5 font-mono text-[0.65rem] uppercase text-[#525252]">SIA Guards From</dt>
                  </div>
                  <div className="bg-[#FFFFFF] p-4">
                    <dd className="text-[1.2rem] font-bold leading-none tabular text-[#0A0A0A] sm:text-[1.4rem]">
                      {manchesterHub.postcode}
                    </dd>
                    <dt className="mt-1.5 font-mono text-[0.65rem] uppercase text-[#525252]">Central Hub</dt>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-[#E2E2E2] pt-5">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#525252]">
                  ACTIVE MANCHESTER ZONES
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-3">
                  {heroChips.map((chip) => (
                    <li key={chip} className="bg-[#F7F7F7]">
                      <a
                        href="#manchester-zones"
                        className={cn(
                          "block px-3 py-2 text-[0.81rem] font-medium text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                          FOCUS_LIGHT,
                        )}
                      >
                        {chip}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-[#E2E2E2] py-8 lg:col-span-5 lg:border-t-0 lg:py-10 lg:pl-10">
              <div className="rounded-none border border-[#E2E2E2] bg-[#F7F7F7] p-6 sm:p-7">
                <p className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#525252]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  MANCHESTER QUOTE · 48H RESPONSE
                </p>
                <h2 className="mt-1.5 text-[1.4rem] font-bold tracking-[-0.025em] text-[#0A0A0A]">
                  Book a free site check
                </h2>
                <EnquiryForm
                  variant="quick"
                  service="K9 security"
                  showShutdownDates
                  className="mt-5"
                  id="mcr-swiss-hero-form"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 01 / COLLAPSED 1PX MANCHESTER ZONES MATRIX */}
      <section
        id="manchester-zones"
        aria-labelledby="mcr-swiss-zones-title"
        className="scroll-mt-24 border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24"
      >
        <div className={WRAP}>
          <div className="border-b border-[#E2E2E2] pb-8">
            <SwissSectionTag code="01" label="MANCHESTER ZONES MATRIX" />
            <h2
              id="mcr-swiss-zones-title"
              className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
            >
              Commercial &amp; industrial estates protected.
            </h2>
          </div>

          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-2 lg:grid-cols-3">
            {manchesterZones.map((zone, i) => (
              <div key={zone.name} className="flex flex-col bg-[#FFFFFF] p-6 lg:p-7">
                <div className="flex items-center justify-between gap-2 border-b border-[#E2E2E2] pb-3.5 font-mono text-[0.68rem] uppercase">
                  <span className="flex items-center gap-2 font-semibold text-[#0A0A0A]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    Z-0{i + 1}
                  </span>
                  <span className="border border-[#E2E2E2] bg-[#F7F7F7] px-2 py-0.5 text-[#0A0A0A]">
                    {zone.postcodes}
                  </span>
                </div>
                <h3 className="mt-4 text-[1.16rem] font-bold leading-snug tracking-[-0.02em] text-[#0A0A0A]">
                  {zone.name}
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-[1.6] text-[#3F3F3F]">{zone.summary}</p>
                <div className="mt-auto pt-5">
                  <p className="border-t border-[#E2E2E2] pt-3.5 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-[#525252]">
                    NIGHT-TIME RISKS DETERRED
                  </p>
                  <p className="mt-1.5 text-[0.87rem] leading-[1.56] text-[#0A0A0A]">{zone.risks}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 02 / HUB, BOROUGHS, CORRIDORS & POSTCODES ARCHITECTURAL MATRIX */}
      <section aria-labelledby="mcr-swiss-hub-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="border-b border-[#E2E2E2] pb-8">
            <SwissSectionTag code="02" label="REGIONAL HUB & CORRIDORS" />
            <h2
              id="mcr-swiss-hub-title"
              className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
            >
              MCR / M2 1DH hub, 10 boroughs &amp; 4 corridors.
            </h2>
          </div>

          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] lg:grid-cols-12">
            {/* Hub Cell */}
            <div className="flex flex-col border-t-2 border-t-[#C81E1E] bg-[#FFFFFF] p-7 lg:col-span-5">
              <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase">
                <span className="flex items-center gap-2 font-semibold text-[#0A0A0A]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  MCR · OPERATIONS HUB
                </span>
                <span className="tabular text-[#525252]">{manchesterHub.postcode}</span>
              </div>
              <address className="mt-4 text-[1.5rem] font-bold not-italic leading-tight tracking-[-0.025em] text-[#0A0A0A]">
                {manchesterHub.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-3.5 text-[0.92rem] leading-[1.64] text-[#3F3F3F]">{manchesterHub.note}</p>
              <p className="mt-3 border-t border-[#E2E2E2] pt-3 font-mono text-[0.72rem] leading-[1.6] text-[#525252]">
                {hubAppointmentNote}
              </p>

              <div className="mt-auto grid grid-cols-2 gap-px border border-[#E2E2E2] bg-[#E2E2E2] pt-0 sm:mt-6">
                <a
                  href={contact.phone.href}
                  data-surface="dark"
                  className={cn("bg-[#0A0A0A] p-3.5 font-mono text-[0.78rem] font-semibold text-[#FFFFFF] hover:bg-[#262626]", FOCUS_DARK)}
                >
                  <span className="block text-[0.64rem] text-[#B5B5B5]">24/7 PHONE</span>
                  {contact.phone.display}
                </a>
                <a
                  href={manchesterWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("bg-[#FFFFFF] p-3.5 font-mono text-[0.78rem] font-semibold text-[#0A0A0A] hover:bg-[#F7F7F7]", FOCUS_LIGHT)}
                >
                  <span className="block text-[0.64rem] text-[#525252]">WHATSAPP</span>
                  MANCHESTER ↗
                </a>
              </div>
            </div>

            {/* Boroughs & Corridors */}
            <div className="bg-[#FFFFFF] lg:col-span-7">
              <div className="border-b border-[#E2E2E2] bg-[#F7F7F7] px-5 py-3 font-mono text-[0.69rem] uppercase tracking-[0.11em] text-[#525252]">
                10 GREATER MANCHESTER BOROUGHS + WARRINGTON
              </div>
              <ul className="grid grid-cols-2 gap-px bg-[#E2E2E2] sm:grid-cols-3">
                {manchesterBoroughs.map((borough, i) => (
                  <li key={borough} className="flex items-center justify-between bg-[#FFFFFF] px-4 py-3 text-[0.9rem] font-semibold text-[#0A0A0A]">
                    <span>{borough}</span>
                    <span className="font-mono text-[0.66rem] tabular text-[#525252]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
                <li className="flex items-center justify-between bg-[#F7F7F7] px-4 py-3 font-mono text-[0.7rem] font-semibold uppercase text-[#0A0A0A]">
                  <span>24/7 DISPATCH</span>
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                </li>
              </ul>

              <div className="border-y border-[#E2E2E2] bg-[#F7F7F7] px-5 py-3 font-mono text-[0.69rem] uppercase tracking-[0.11em] text-[#525252]">
                MOTORWAY CORRIDOR ACCESS
              </div>
              <div className="grid gap-px bg-[#E2E2E2] sm:grid-cols-2">
                {manchesterCorridors.map((corridor) => (
                  <div key={corridor.code} className="bg-[#FFFFFF] p-5">
                    <div className="flex items-center gap-2.5">
                      <span
                        data-surface="dark"
                        className="bg-[#0A0A0A] px-2 py-0.5 font-mono text-[0.74rem] font-bold text-[#FFFFFF]"
                      >
                        {corridor.code}
                      </span>
                      <span className="text-[0.92rem] font-bold text-[#0A0A0A]">{corridor.label}</span>
                    </div>
                    <p className="mt-2 text-[0.86rem] text-[#3F3F3F]">{corridor.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 10-Cell Postcode Strip */}
          <div className="mt-px grid grid-cols-2 gap-px border-x border-b border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-5 lg:grid-cols-10">
            {manchesterPostcodes.map((code) => (
              <div
                key={code}
                className="bg-[#F7F7F7] px-3 py-2.5 text-center font-mono text-[0.74rem] font-semibold text-[#0A0A0A]"
              >
                {code}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 03 / SERVICES COLLAPSED 1PX MATRIX */}
      <section aria-labelledby="mcr-swiss-services-title" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E2E2E2] pb-8 lg:flex-row lg:items-end">
            <div>
              <SwissSectionTag code="03" label="MANCHESTER SERVICES" />
              <h2
                id="mcr-swiss-services-title"
                className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Commercial B2B security deployed locally.
              </h2>
            </div>
            <p className="max-w-md border border-[#E2E2E2] bg-[#FFFFFF] p-4 font-mono text-[0.73rem] leading-[1.6] text-[#3F3F3F]">
              SCOPE NOTICE: COMMERCIAL PATROL DOGS ONLY (BS 8517-1 / GDA 1975). NO DOMESTIC PROTECTION, SEARCH OR DRUG
              DETECTION DOGS.
            </p>
          </div>

          <div className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-2 lg:grid-cols-3">
            {manchesterServices.map((svc, idx) => {
              const ph = photos[svc.image];
              return (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className={cn("group flex flex-col bg-[#FFFFFF] transition-colors hover:bg-[#F7F7F7]", FOCUS_LIGHT)}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none border-b border-[#E2E2E2]">
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      preload={idx === 0}
                      sizes="(min-width:1024px) 32vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: ph.focus }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between font-mono text-[0.68rem] uppercase">
                      <span className="tabular text-[#525252]">SVC-0{idx + 1}</span>
                      <span className="border border-[#E2E2E2] bg-[#F7F7F7] px-2 py-0.5 font-semibold text-[#0A0A0A]">
                        {svc.rate ?? "SITE QUOTED"}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[1.15rem] font-bold tracking-[-0.02em] text-[#0A0A0A]">{svc.title}</h3>
                    <p className="mt-2 text-[0.89rem] leading-[1.6] text-[#3F3F3F]">{svc.body}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A]">
                      Explore service <Icon name="arrowRight" size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 04 / RATES, STANDARDS & WELFARE MATRIX */}
      <section aria-labelledby="mcr-swiss-rates-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="border-b border-[#E2E2E2] pb-8">
            <SwissSectionTag code="04" label="RATES & VERIFICATION" />
            <h2
              id="mcr-swiss-rates-title"
              className="mt-3 text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
            >
              Manchester rates, standards &amp; dog welfare.
            </h2>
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
                  <div className="flex items-center justify-between border-b border-[#E2E2E2] pb-4 font-mono text-[0.7rem] uppercase">
                    <span className="font-semibold text-[#0A0A0A]">
                      {isDog ? "PATROL DOG & HANDLER" : "STATIC SECURITY GUARD"}
                    </span>
                    <span className="text-[#525252]">{isDog ? "NASDU L2 · BS 8517-1" : "SIA · BS 7858"}</span>
                  </div>
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="font-mono text-[0.72rem] text-[#525252]">FROM</span>
                    <span className="text-[clamp(2.4rem,1.8rem+2vw,3.3rem)] font-bold leading-none tabular text-[#0A0A0A]">
                      {tier.from}
                    </span>
                    <span className="font-mono text-[0.8rem] text-[#525252]">/ HR</span>
                  </p>
                  <p className="mt-3 border-y border-[#E2E2E2] bg-[#F7F7F7] px-3.5 py-2 font-mono text-[0.73rem] tabular text-[#3F3F3F]">
                    {tier.range.toUpperCase()}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-[0.92rem] text-[#3F3F3F]">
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

          {/* Audited Standards + SIA / NASDU / ICO Cells */}
          <div className="mt-8 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-2 lg:grid-cols-4">
            {manchesterStandards.map((std, i) => (
              <div key={std.title} className="bg-[#FFFFFF] p-6">
                <span className="font-mono text-[0.68rem] tabular text-[#525252]">STD-0{i + 1}</span>
                <h3 className="mt-3 text-[1.04rem] font-bold text-[#0A0A0A]">{std.title}</h3>
                <p className="mt-2 text-[0.88rem] leading-[1.6] text-[#3F3F3F]">{std.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-px flex flex-wrap items-center justify-between gap-4 border-x border-b border-[#E2E2E2] bg-[#F7F7F7] px-6 py-4 font-mono text-[0.74rem] text-[#3F3F3F]">
            <span>
              VERIFIED: SIA ACS BOSESESC02 · NASDU {accreditations.nasdu.membership} (TO{" "}
              {accreditations.nasdu.validUntil.toUpperCase()}) · BS 7858 · ICO REGISTERED
            </span>
            <span className="flex items-center gap-5">
              <a
                href={accreditations.sia.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn("font-semibold text-[#0A0A0A] underline", FOCUS_LIGHT)}
              >
                SIA REGISTER ↗
              </a>
              <a
                href={accreditations.nasdu.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn("font-semibold text-[#0A0A0A] underline", FOCUS_LIGHT)}
              >
                NASDU CERT ↗
              </a>
            </span>
          </div>

          {showChristmas && (
            <div className="mt-8 border border-[#E2E2E2] bg-[#F7F7F7] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.11em] text-[#0A0A0A]">
                    <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                    {christmas.eyebrow.toUpperCase()} · MANCHESTER SHUTDOWN COVER
                  </p>
                  <p className="mt-1.5 text-[0.94rem] text-[#3F3F3F]">{christmas.body}</p>
                </div>
                <a
                  href="#quote"
                  data-surface="dark"
                  className={cn(
                    "inline-flex h-11 shrink-0 items-center gap-2 rounded-none bg-[#0A0A0A] px-5 text-[0.88rem] font-semibold text-[#FFFFFF] hover:bg-[#262626]",
                    FOCUS_LIGHT,
                  )}
                >
                  Book dates <Icon name="arrowRight" size={14} />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. 05 / FAQ INDEX & STARK #0A0A0A CLOSING SLAB */}
      <section aria-labelledby="mcr-swiss-faq-title" className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SwissSectionTag code="05" label="MANCHESTER FAQ" />
              <h2
                id="mcr-swiss-faq-title"
                className="mt-3 text-[clamp(1.9rem,1.25rem+2vw,2.75rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A]"
              >
                Manchester security FAQs.
              </h2>
              <p className="mt-4 text-[0.93rem] leading-[1.66] text-[#3F3F3F]">
                Need cover tonight across Greater Manchester? Call{" "}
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
              <SwissManchesterFaq faqs={manchesterFaqs} />
            </div>
          </div>

          <div
            id="quote"
            data-surface="dark"
            className="mt-16 scroll-mt-24 border border-[#0A0A0A] bg-[#0A0A0A] p-8 text-[#FFFFFF] lg:p-12"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className="flex items-center gap-2.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#B5B5B5]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  MCR / {manchesterHub.postcode} · FREE SITE CHECK
                </p>
                <h2 className="mt-4 text-[clamp(1.95rem,1.25rem+2.2vw,3rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#FFFFFF]">
                  Arrange a free site check in Manchester.
                </h2>
                <p className="mt-4 text-[0.98rem] leading-[1.68] text-[#D4D4D4]">
                  Share your Greater Manchester postcode and required hours. We complete a free site risk assessment and
                  deliver a clear written quote within 48 hours.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={contact.phone.href}
                    className={cn(
                      "inline-flex h-12 items-center gap-2 rounded-none bg-[#FFFFFF] px-5 font-mono text-[0.9rem] font-semibold tabular text-[#0A0A0A] hover:bg-[#E8E8E8]",
                      FOCUS_DARK,
                    )}
                  >
                    <Icon name="phone" size={15} /> {contact.phone.display}
                  </a>
                  <a
                    href={manchesterWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex h-12 items-center gap-2 rounded-none border border-white/30 px-5 font-mono text-[0.76rem] uppercase text-[#FFFFFF] hover:border-white",
                      FOCUS_DARK,
                    )}
                  >
                    <Icon name="whatsapp" size={15} /> WhatsApp MCR
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <div className="rounded-none border border-[#E2E2E2] bg-[#FFFFFF] p-6 text-[#0A0A0A] sm:p-7">
                  <h3 className="text-[1.3rem] font-bold text-[#0A0A0A]">Request Manchester quotation</h3>
                  <EnquiryForm
                    variant="quick"
                    service="K9 security"
                    showShutdownDates
                    className="mt-5"
                    id="mcr-swiss-closing-form"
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

function HeritageManchesterFaq({ faqs }: { faqs: readonly Faq[] }) {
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

function ManchesterHeritage() {
  const showChristmas = new Date() <= new Date(christmas.showUntil);
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
  const EYEBROW_LIGHT = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#755930]";
  const EYEBROW_DARK = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162420]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A87A]";

  const [featuredServiceA, featuredServiceB, ...otherServices] = manchesterServices;

  return (
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
      {/* 1. Deep British Pine #162420 Hero Banner + Warm Ivory Quick-Quote Card */}
      <section
        data-surface="dark"
        aria-labelledby="mcr-her-hero-title"
        className="bg-[#162420] py-12 text-[#FCFBFA] lg:py-20"
      >
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#D4DCD8]">
              <li>
                <Link href="/" className={cn("hover:text-[#FCFBFA]", FOCUS_DARK)}>
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#C5A87A]">
                Manchester
              </li>
            </ol>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]" />
                <p className={EYEBROW_DARK}>
                  Greater Manchester · Operations Hub {manchesterHub.postcode}
                </p>
              </div>
              <h1
                id="mcr-her-hero-title"
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.55rem,1.45rem+3.3vw,4.25rem)] leading-[1.06] text-balance text-[#FCFBFA]",
                )}
              >
                Composed K9 Security &amp; Guarding in Manchester.
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-[1.05rem] leading-[1.72] text-[#D4DCD8]">
                Coordinated from {manchesterHub.fullAddress}, our SIA-licensed NASDU Level 2 dog handlers (from
                £18.00/hr) and BS 7858 vetted static officers (from £17.90/hr) protect commercial, construction and
                vacant sites across all ten Greater Manchester boroughs and Warrington.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-12 items-center gap-2.5 rounded-md bg-[#FCFBFA] px-6 text-[0.94rem] font-medium tabular text-[#162420] hover:bg-[#ECE9E0]",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="phone" size={15} /> Call {contact.phone.display}
                </a>
                <a
                  href={manchesterWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex h-12 items-center gap-2 rounded-md border border-white/25 bg-[#1D2F2A] px-5 text-[0.92rem] font-medium text-[#FCFBFA] hover:border-[#C5A87A]",
                    FOCUS_DARK,
                  )}
                >
                  <Icon name="whatsapp" size={16} className="text-[#C5A87A]" /> WhatsApp Manchester
                </a>
              </div>

              <div className="mt-10 border-t border-white/15 pt-5">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#C5A87A]">
                  Greater Manchester zones covered
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {heroChips.map((chip) => (
                    <li key={chip}>
                      <a
                        href="#manchester-zones"
                        className={cn(
                          "inline-flex rounded border border-white/20 bg-[#1D2F2A] px-3 py-1 text-[0.83rem] text-[#FCFBFA] hover:border-[#C5A87A]",
                          FOCUS_DARK,
                        )}
                      >
                        {chip}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#C5A87A] bg-[#FCFBFA] p-6 text-[#1A1E1D] sm:p-8">
                <p className={EYEBROW_LIGHT}>Free Site Risk Assessment</p>
                <h2 className={cn(SERIF, "mt-1.5 text-[1.7rem] text-[#1A1E1D]")}>Arrange a Manchester quote</h2>
                <p className="mt-1 text-[0.89rem] text-[#444C49]">
                  Free site visit across Greater Manchester &amp; written quotation in 48 hours.
                </p>
                <EnquiryForm
                  variant="quick"
                  service="K9 security"
                  showShutdownDates
                  className="mt-5"
                  id="mcr-her-hero-form"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Warm Ivory Key Credentials Strip */}
      <section aria-label="Manchester key figures" className="border-b border-[#E0DDD4] bg-[#FCFBFA]">
        <div className={cn(WRAP, "grid grid-cols-2 lg:grid-cols-4")}>
          {[
            { value: manchesterHub.postcode, label: "Central hub at CORE, 30 Brown Street" },
            { value: `${pricing.dog.from} / hr`, label: "Commercial patrol dog teams, from" },
            { value: `${pricing.guard.from} / hr`, label: "SIA-licensed static guards, from" },
            { value: "48 hours", label: "Written quote after free site check" },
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
              <p className="mt-2 text-[0.87rem] text-[#444C49]">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Asymmetric Editorial Showcase of Manchester Hub & Zones */}
      <section
        id="manchester-zones"
        aria-labelledby="mcr-her-zones-title"
        className="scroll-mt-24 border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-28"
      >
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={EYEBROW_LIGHT}>01 · Local Hub &amp; Commercial Zones</p>
              <h2
                id="mcr-her-zones-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3.1rem)] leading-[1.08] text-[#1A1E1D]")}
              >
                Key estates we protect across Greater Manchester.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.97rem] leading-[1.7] text-[#444C49]">
                Coordinated locally from {manchesterHub.fullAddress} across Trafford Park, Salford Quays, Airport City,
                the northern M62 estates and East Greater Manchester.
              </p>
            </div>
          </div>

          {/* Asymmetric Top Pair: Hub Dossier (5 cols) + Photo Feature (7 cols) */}
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#8C6D43] bg-[#FCFBFA] p-7 sm:p-8 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <p className={EYEBROW_LIGHT}>{manchesterHub.officeName}</p>
                <span className="rounded border border-[#E0DDD4] bg-[#F5F3EE] px-2.5 py-0.5 font-mono text-[0.72rem] text-[#1A1E1D]">
                  {manchesterHub.postcode}
                </span>
              </div>
              <address className={cn(SERIF, "mt-4 text-[1.65rem] not-italic leading-snug text-[#1A1E1D]")}>
                {manchesterHub.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-4 text-[0.94rem] leading-[1.68] text-[#444C49]">{manchesterHub.note}</p>
              <p className="mt-3 border-t border-[#E0DDD4] pt-3 text-[0.83rem] leading-[1.6] text-[#4E5754]">
                {hubAppointmentNote}
              </p>
              <div className="mt-6 border-t border-[#E0DDD4] pt-5">
                <p className={EYEBROW_LIGHT}>Postcode coverage</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {manchesterPostcodes.map((code) => (
                    <li
                      key={code}
                      className="rounded border border-[#E0DDD4] bg-[#F5F3EE] px-2.5 py-1 font-mono text-[0.75rem] text-[#1A1E1D]"
                    >
                      {code}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] lg:col-span-7">
              <div className="relative h-[260px] w-full overflow-hidden border-b border-[#E0DDD4] sm:h-[320px]">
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
              <div className="grid divide-y divide-[#E0DDD4] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {manchesterZones.slice(0, 2).map((zone) => (
                  <div key={zone.name} className="p-6">
                    <span className="font-mono text-[0.7rem] text-[#755930]">{zone.postcodes}</span>
                    <h3 className={cn(SERIF, "mt-2 text-[1.35rem] leading-snug text-[#1A1E1D]")}>{zone.name}</h3>
                    <p className="mt-2 text-[0.89rem] leading-[1.62] text-[#444C49]">{zone.summary}</p>
                    <p className="mt-3 text-[0.84rem] text-[#4E5754]">
                      <span className="font-medium text-[#1A1E1D]">Risks deterred: </span>
                      {zone.risks}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Remaining 4 Zones in Refined Ivory Grid */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {manchesterZones.slice(2).map((zone, i) => (
              <div key={zone.name} className="flex flex-col rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.72rem] tabular text-[#755930]">
                    {String(i + 3).padStart(2, "0")}
                  </span>
                  <span className="rounded border border-[#E0DDD4] bg-[#F5F3EE] px-2.5 py-0.5 font-mono text-[0.72rem] text-[#1A1E1D]">
                    {zone.postcodes}
                  </span>
                </div>
                <h3 className={cn(SERIF, "mt-3.5 text-[1.48rem] leading-snug text-[#1A1E1D]")}>{zone.name}</h3>
                <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#444C49]">{zone.summary}</p>
                <p className="mt-auto border-t border-[#E0DDD4] pt-4 text-[0.88rem] text-[#4E5754]">
                  <span className="font-medium text-[#1A1E1D]">Night-time risks deterred: </span>
                  {zone.risks}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Boroughs & Motorway Corridors Editorial Band (Warm Ivory) */}
      <section aria-labelledby="mcr-her-corridors-title" className="border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className={EYEBROW_LIGHT}>02 · Regional Reach</p>
              <h2
                id="mcr-her-corridors-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(1.9rem,1.25rem+2vw,2.75rem)] leading-[1.1] text-[#1A1E1D]")}
              >
                All 10 Greater Manchester boroughs &amp; Warrington.
              </h2>
              <ul className="mt-7 grid grid-cols-2 gap-x-6 border-t border-[#E0DDD4]">
                {manchesterBoroughs.map((borough) => (
                  <li
                    key={borough}
                    className="flex items-center gap-2.5 border-b border-[#E0DDD4] py-3 text-[0.94rem] text-[#1A1E1D]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8C6D43]" aria-hidden="true" />
                    {borough}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <p className={EYEBROW_LIGHT}>Key Motorway Corridors</p>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                {manchesterCorridors.map((c) => (
                  <div
                    key={c.code}
                    className="rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#8C6D43] bg-[#F5F3EE] p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        data-surface="dark"
                        className="rounded bg-[#162420] px-2.5 py-1 font-mono text-[0.76rem] font-semibold text-[#FCFBFA]"
                      >
                        {c.code}
                      </span>
                      <span className="text-[0.95rem] font-medium text-[#1A1E1D]">{c.label}</span>
                    </div>
                    <p className="mt-3 text-[0.9rem] leading-[1.64] text-[#444C49]">{c.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Asymmetric Showcase of Manchester Services (Warm Linen) */}
      <section aria-labelledby="mcr-her-services-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={EYEBROW_LIGHT}>03 · Commercial B2B Services</p>
              <h2
                id="mcr-her-services-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3.1rem)] leading-[1.08] text-[#1A1E1D]")}
              >
                Services deployed across Manchester.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-4 text-[0.9rem] leading-[1.64] text-[#444C49]">
                <span className="font-medium text-[#1A1E1D]">Commercial patrol dogs only.</span> BS 8517-1 &amp; Guard
                Dogs Act 1975 commercial patrols. No domestic protection, search or drug detection dogs.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {[
              { svc: featuredServiceA, span: "lg:col-span-7" },
              { svc: featuredServiceB, span: "lg:col-span-5" },
            ].map(({ svc, span }) => {
              const ph = photos[svc.image];
              return (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] transition-colors hover:border-[#8C6D43]",
                    span,
                    FOCUS_LIGHT,
                  )}
                >
                  <div className="relative h-[240px] w-full overflow-hidden border-b border-[#E0DDD4]">
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      sizes="(min-width:1024px) 50vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: ph.focus }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center justify-between gap-2">
                      <span className={EYEBROW_LIGHT}>Core Manchester Capability</span>
                      {svc.rate && <span className="font-mono text-[0.74rem] text-[#4E5754]">{svc.rate}</span>}
                    </div>
                    <h3 className={cn(SERIF, "mt-2.5 text-[1.7rem] text-[#1A1E1D]")}>{svc.title}</h3>
                    <p className="mt-2.5 text-[0.94rem] leading-[1.68] text-[#444C49]">{svc.body}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.9rem] font-medium text-[#162420]">
                      Explore service <Icon name="arrowRight" size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((svc) => (
              <Link
                key={svc.href}
                href={svc.href}
                className={cn(
                  "group flex flex-col rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-6 transition-colors hover:border-[#8C6D43]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="font-mono text-[0.7rem] text-[#755930]">{svc.rate ?? "Site quoted"}</span>
                <h3 className={cn(SERIF, "mt-3 text-[1.35rem] leading-snug text-[#1A1E1D]")}>{svc.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-[1.64] text-[#444C49]">{svc.body}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.86rem] font-medium text-[#162420]">
                  View service <Icon name="arrowRight" size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Transparent Manchester Rates & 4-Step Mobilisation (Warm Ivory) */}
      <section aria-labelledby="mcr-her-rates-title" className="border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={EYEBROW_LIGHT}>04 · Transparent Manchester Rates</p>
              <h2
                id="mcr-her-rates-title"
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
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={EYEBROW_LIGHT}>{tier.subtitle}</p>
                      <h3 className={cn(SERIF, "mt-2 text-[1.75rem] text-[#1A1E1D]")}>{tier.title}</h3>
                    </div>
                    <span className="rounded border border-[#E0DDD4] bg-[#FCFBFA] px-2.5 py-1 font-mono text-[0.68rem] uppercase text-[#444C49]">
                      {key === "dog" ? "NASDU L2 K9" : "SIA Licensed"}
                    </span>
                  </div>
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

          <div className="mt-8 rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] p-7 lg:p-9">
            <p className={EYEBROW_LIGHT}>Site Mobilisation · Greater Manchester</p>
            <ol className="mt-6 grid gap-6 border-t border-[#E0DDD4] pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, i) => (
                <li key={step.title}>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[0.72rem] font-medium tabular text-[#755930]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="h-px w-6 bg-[#E0DDD4]" />
                  </div>
                  <h3 className="mt-2.5 text-[0.98rem] font-medium text-[#1A1E1D]">{step.title}</h3>
                  <p className="mt-1.5 text-[0.88rem] leading-[1.62] text-[#444C49]">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 7. Signature Deep British Pine #162420 Governance, Standards & Dog Welfare Centerpiece */}
      <section
        data-surface="dark"
        aria-labelledby="mcr-her-standards-title"
        className="bg-[#162420] py-20 text-[#FCFBFA] lg:py-28"
      >
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]" />
                <p className={EYEBROW_DARK}>05 · Governance, Standards &amp; Dog Welfare</p>
              </div>
              <h2
                id="mcr-her-standards-title"
                className={cn(SERIF, "mt-4 text-[clamp(2rem,1.3rem+2.2vw,3.1rem)] leading-[1.08] text-[#FCFBFA]")}
              >
                Audited compliance across Greater Manchester.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.96rem] leading-[1.7] text-[#D4DCD8]">
                {company.legalName} (Company No. {company.companyNumber}) — SIA ACS (BOSESESC02), NASDU (
                {accreditations.nasdu.membership}), BS 7858 vetting, Guard Dogs Act 1975 and ICO registered.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-white/15 bg-[#1D2F2A] p-7 hover:border-[#C5A87A] lg:col-span-6",
                FOCUS_DARK,
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-16 items-center justify-center rounded-md bg-[#FCFBFA] px-3 py-2">
                  <Image src={accreditations.sia.logo} alt="SIA ACS logo" width={101} height={122} className="h-12 w-auto" />
                </span>
                <span className="rounded border border-white/15 bg-[#162420] px-2.5 py-1 font-mono text-[0.68rem] uppercase text-[#C5A87A]">
                  Ref BOSESESC02
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-5 text-[1.5rem] text-[#FCFBFA]")}>{accreditations.sia.name}</h3>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.88rem] font-medium text-[#C5A87A] group-hover:text-[#FCFBFA]">
                Verify on Home Office register <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col rounded-lg border border-white/15 bg-[#1D2F2A] p-7 hover:border-[#C5A87A] lg:col-span-6",
                FOCUS_DARK,
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-16 items-center justify-center rounded-md bg-[#FCFBFA] px-3 py-2">
                  <Image src={accreditations.nasdu.logo} alt="NASDU logo" width={535} height={210} className="h-10 w-auto" />
                </span>
                <span className="rounded border border-white/15 bg-[#162420] px-2.5 py-1 font-mono text-[0.68rem] uppercase text-[#C5A87A]">
                  {accreditations.nasdu.membership} · To {accreditations.nasdu.validUntil}
                </span>
              </div>
              <h3 className={cn(SERIF, "mt-5 text-[1.5rem] text-[#FCFBFA]")}>{accreditations.nasdu.name}</h3>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.88rem] font-medium text-[#C5A87A] group-hover:text-[#FCFBFA]">
                View membership certificate <Icon name="arrowUpRight" size={14} />
              </span>
            </a>

            <div className="grid gap-10 rounded-lg border border-white/15 bg-[#1D2F2A] p-8 lg:col-span-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className={EYEBROW_DARK}>Operational Standards &amp; Dog Welfare</p>
                <div className="mt-4 grid gap-6 sm:grid-cols-2">
                  {manchesterStandards.map((std) => (
                    <div key={std.title}>
                      <h3 className="flex items-center gap-2 text-[0.98rem] font-medium text-[#FCFBFA]">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C5A87A]" />
                        {std.title}
                      </h3>
                      <p className="mt-1.5 text-[0.89rem] leading-[1.64] text-[#D4DCD8]">{std.body}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5 text-[0.86rem] text-[#D4DCD8]">
                  <span>BS 7858 Vetted</span>
                  <span aria-hidden="true">·</span>
                  <span>BS 8517-1</span>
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
                <div className="relative aspect-[4/4] overflow-hidden rounded-lg border border-white/15">
                  <Image
                    src={photos.kennelsSite.src}
                    alt={photos.kennelsSite.alt}
                    fill
                    sizes="(min-width:1024px) 36vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.kennelsSite.focus }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Transparent Rates & Brass-Accented FAQ (Warm Linen / Ivory) */}
      <section aria-labelledby="mcr-her-faq-title" className="border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-28">
        <div className={WRAP}>
          {showChristmas && (
            <div className="mb-14 rounded-lg border border-[#E0DDD4] border-l-2 border-l-[#8C6D43] bg-[#FCFBFA] p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="max-w-2xl">
                  <p className={EYEBROW_LIGHT}>{christmas.eyebrow} · Manchester Shutdown Cover</p>
                  <h3 className={cn(SERIF, "mt-1.5 text-[1.55rem] text-[#1A1E1D]")}>{christmas.title}</h3>
                  <p className="mt-1.5 text-[0.93rem] text-[#444C49]">{christmas.body}</p>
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

          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className={EYEBROW_LIGHT}>06 · Common Questions</p>
              <h2
                id="mcr-her-faq-title"
                className={cn(SERIF, "mt-4 text-[clamp(1.9rem,1.25rem+2vw,2.75rem)] leading-[1.12] text-[#1A1E1D]")}
              >
                Manchester security FAQs.
              </h2>
              <p className="mt-4 text-[0.95rem] leading-[1.7] text-[#444C49]">
                Need urgent cover tonight? Call our 24/7 UK control room on{" "}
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
            <div className="lg:col-span-8">
              <HeritageManchesterFaq faqs={manchesterFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Composed Ivory Consultation Block */}
      <section id="quote" aria-labelledby="mcr-her-quote-title" className="scroll-mt-24 bg-[#FCFBFA] py-20 lg:py-28">
        <div className={WRAP}>
          <div className="rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#8C6D43] bg-[#F5F3EE] p-8 sm:p-10 lg:p-14">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className={EYEBROW_LIGHT}>Manchester Hub · {manchesterHub.postcode}</p>
                <h2
                  id="mcr-her-quote-title"
                  className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.3rem+2.2vw,3rem)] leading-[1.08] text-[#1A1E1D]")}
                >
                  Arrange a free site check in Manchester.
                </h2>
                <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#444C49]">
                  Share your Greater Manchester postcode and required cover hours — we inspect the site free of charge
                  and send a tailored written quote within 48 hours.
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
                    href={manchesterWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-2 text-[0.9rem] font-medium text-[#162420] underline decoration-[#C8C2B4] underline-offset-4 hover:decoration-[#162420]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <Icon name="whatsapp" size={16} className="text-[#15803d]" /> WhatsApp Manchester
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
                    id="mcr-her-closing-form"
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
   Main ManchesterView Switcher
   ────────────────────────────────────────────────────────────────────────── */

export function ManchesterView() {
  const { theme } = useSiteTheme();

  switch (theme) {
    case "2":
      return <ManchesterMinimal />;
    case "3":
      return <ManchesterCorporate />;
    case "4":
      return <ManchesterSwiss />;
    case "5":
      return <ManchesterHeritage />;
    default:
      return <ManchesterClassic />;
  }
}
