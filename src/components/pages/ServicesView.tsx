"use client";

import Image from "next/image";
import Link from "next/link";
import { useSiteTheme } from "@/components/theme/ThemeProvider";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSection, QuoteCta, ServiceCard, TrustBadges } from "@/components/sections/shared";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getService, k9Hub } from "@/content/services";
import { accreditations, contact, pricing, processSteps, whatsappLink } from "@/content/site";
import { manchesterHub } from "@/content/manchester";
import { photos, type PhotoKey } from "@/content/media";
import { cn } from "@/lib/cn";

type ServiceEntry = {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  summary: string;
  image: PhotoKey;
  rateLabel: string;
  code: string;
};

type ServiceCategory = {
  id: "guarding" | "k9" | "fire";
  index: string;
  title: string;
  shortLabel: string;
  lede: string;
  rateNote: string;
  items: ServiceEntry[];
};

const rawGroups: {
  id: "guarding" | "k9" | "fire";
  index: string;
  title: string;
  shortLabel: string;
  lede: string;
  rateNote: string;
  slugs: string[];
}[] = [
  {
    id: "guarding",
    index: "01",
    title: "Security guarding",
    shortLabel: "Security guarding",
    lede: "Static guards and site cover for construction, vacant and commercial properties, shops and shopping centres.",
    rateNote: `From ${pricing.guard.from}/hr`,
    slugs: [
      "static-site-security",
      "construction-site-security",
      "vacant-property-security",
      "commercial-property-security",
      "manned-guarding",
    ],
  },
  {
    id: "k9",
    index: "02",
    title: "K9 patrol dogs",
    shortLabel: "K9 patrol dogs",
    lede: "Trained patrol dogs worked by SIA-licensed, NASDU Level 2 handlers for visible deterrence and out-of-hours perimeter cover.",
    rateNote: `From ${pricing.dog.from}/hr`,
    slugs: ["k9-security", "patrol-dogs"],
  },
  {
    id: "fire",
    index: "03",
    title: "Fire marshals and waking watch",
    shortLabel: "Fire safety",
    lede: "Fire safety personnel and planned watch cover.",
    rateNote: "Site-quoted cover",
    slugs: ["waking-watch", "fire-marshals"],
  },
];

function resolveEntry(slug: string, seq: number): ServiceEntry {
  const code = String(seq).padStart(2, "0");
  if (slug === k9Hub.slug) {
    return {
      slug: k9Hub.slug,
      href: "/k9-security/",
      title: "All K9 Services",
      shortTitle: k9Hub.shortTitle,
      summary: k9Hub.summary,
      image: k9Hub.image,
      rateLabel: `From ${pricing.dog.from}/hr`,
      code,
    };
  }
  const s = getService(slug);
  return {
    slug: s.slug,
    href: `/${s.slug}/`,
    title: s.title,
    shortTitle: s.shortTitle,
    summary: s.summary,
    image: s.image,
    rateLabel: s.priceFrom ? `From £${s.priceFrom.toFixed(2)}/hr` : "Site-quoted cover",
    code,
  };
}

let runningSeq = 0;
const categories: ServiceCategory[] = rawGroups.map((g) => ({
  id: g.id,
  index: g.index,
  title: g.title,
  shortLabel: g.shortLabel,
  lede: g.lede,
  rateNote: g.rateNote,
  items: g.slugs.map((slug) => {
    runningSeq += 1;
    return resolveEntry(slug, runningSeq);
  }),
}));

const jumpAnchors = [
  { href: "#guarding", code: "01", label: "Security guarding" },
  { href: "#k9", code: "02", label: "K9 patrol dogs" },
  { href: "#fire", code: "03", label: "Fire marshals & waking watch" },
  { href: "#manchester", code: "04", label: "Greater Manchester (M2 1DH)" },
] as const;

/* ═══════════════════════════════════════════════════════════════════════════
   THEME 1 — CLASSIC (Refined Dark Obsidian + White Daylight Sections)
   ═══════════════════════════════════════════════════════════════════════════ */

function ClassicServices() {
  return (
    <>
      <PageHero
        title="Our Services"
        eyebrow="One partner · One account manager · One control room"
        intro="Security guards from £17.90 per hour and patrol dog teams, backed by fire safety cover. One partner, one account manager, one control room."
        image="dogUnitVan"
        crumbs={[{ name: "Services", path: "/services/" }]}
        primaryCta={{ label: "Get a quote", href: "/get-a-quote/" }}
      >
        <nav aria-label="Service groups" className="mt-10 flex flex-wrap gap-2">
          {categories.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="rounded-full border border-line-strong bg-ink/40 px-4 py-2 text-sm text-muted backdrop-blur transition-colors hover:border-white/40 hover:text-white"
            >
              {g.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="relative z-10 -mt-4 pb-4">
        <div className="wrap">
          <TrustBadges />
        </div>
      </div>

      {categories.map((g, gi) => (
        <Section
          key={g.id}
          id={g.id}
          tone={gi % 2 ? "ink" : "night"}
          aria-labelledby={`${g.id}-title`}
          className="scroll-mt-24"
        >
          <div className="wrap">
            <SectionHeading id={`${g.id}-title`} eyebrow={g.index} title={g.title} lede={g.lede} />
            <Stagger
              className={`mt-14 grid gap-5 md:grid-cols-2 ${
                g.items.length === 2 ? "lg:grid-cols-2" : g.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
              }`}
            >
              {g.items.map((item, i) => (
                <StaggerItem key={item.slug}>
                  <ServiceCard
                    href={item.href}
                    title={item.title}
                    summary={item.summary}
                    image={item.image}
                    index={i}
                  />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Section>
      ))}

      <Section id="manchester" tone="ink" rule aria-labelledby="manchester-callout-title" className="scroll-mt-24 !py-14 md:!py-16">
        <div className="wrap">
          <Reveal>
            <div className="flex flex-col gap-6 rounded-xl border border-line bg-night p-7 md:flex-row md:items-center md:justify-between md:p-9">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 font-label text-faint">
                  <Icon name="pin" size={14} className="text-signal" />
                  Greater Manchester hub · {manchesterHub.postcode}
                </p>
                <h2 id="manchester-callout-title" className="mt-2 font-display text-2xl text-white md:text-3xl">
                  Operating a site in Greater Manchester?
                </h2>
                <p className="mt-2.5 text-[0.96rem] leading-relaxed text-muted">
                  From our hub at {manchesterHub.addressLines[0]} ({manchesterHub.postcode}), we deploy patrol dog teams
                  and SIA static guards across Trafford Park, Salford, Manchester City Centre, Airport City and all ten
                  Greater Manchester boroughs.
                </p>
              </div>
              <div className="shrink-0">
                <ButtonLink href="/manchester/" variant="outline" arrow>
                  Manchester K9 &amp; guarding
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <ProcessSection tone="bone" image="kennelsSite" />
      <QuoteCta title="Need a site covered tonight?" image="dogUnitVan" />
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   THEME 2 — MINIMAL (Warm Alabaster Editorial Journal & Hairline Ledgers)
   ═══════════════════════════════════════════════════════════════════════════ */

function MinimalServices() {
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
  const META = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#5C5C5C]";
  const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]";
  const heroPhoto = photos.dogUnitVan;

  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
      {/* Calm Serif Masthead */}
      <section aria-labelledby="minimal-services-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] pb-16 pt-12 lg:pb-20 lg:pt-16">
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#5C5C5C]">
            <Link href="/" className={cn("transition-colors hover:text-[#171717]", FOCUS)}>
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#171717]">Services</span>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={META}>One partner · One account manager · One control room</p>
              <h1
                id="minimal-services-title"
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.6rem,1.6rem+3.4vw,4.5rem)] leading-[1.04] text-balance text-[#171717]",
                )}
              >
                Security Services
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-[1.06rem] leading-[1.72] text-[#4A4A4A]">
                SIA-licensed static security guards from {pricing.guard.from} per hour and NASDU Level 2 patrol dog teams
                from {pricing.dog.from} per hour, backed by waking watch and fire marshal cover across the UK.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/get-a-quote/"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#171717] px-6 text-[0.94rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]",
                    FOCUS,
                  )}
                >
                  Request a site quote
                  <Icon name="arrowRight" size={16} strokeWidth={1.75} />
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
            </div>

            <div className="lg:col-span-5">
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC]">
                  <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover [filter:saturate(0.86)_contrast(1.03)]"
                    style={{ objectPosition: heroPhoto.focus }}
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-4 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                  <span>Marked K9 &amp; guarding fleet</span>
                  <span className="tabular">24/7 Control · {contact.phone.display}</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Inline Category Jump Links */}
          <nav
            aria-label="Service categories"
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#E6E4DE] pt-6"
          >
            <span className={META}>Index</span>
            {jumpAnchors.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-baseline gap-2 text-[0.94rem] font-medium text-[#4A4A4A] transition-colors hover:text-[#171717]",
                  FOCUS,
                )}
              >
                <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">{item.code}</span>
                <span className="underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Quiet Stone Assurance Band */}
      <section aria-label="Operational standards" className="border-b border-[#E6E4DE] bg-[#F3F1EC] py-7">
        <div className={WRAP}>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <li className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#E6E4DE] bg-[#FFFFFF] p-1">
                <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-7 w-auto object-contain" />
              </span>
              <div>
                <a
                  href={accreditations.sia.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("text-[0.9rem] font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]", FOCUS)}
                >
                  SIA Approved Contractor
                </a>
                <p className="mt-0.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                  Home Office register ↗
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-12 shrink-0 items-center justify-center rounded border border-[#E6E4DE] bg-[#FFFFFF] px-1">
                <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-auto w-full object-contain" />
              </span>
              <div>
                <a
                  href={accreditations.nasdu.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("text-[0.9rem] font-medium text-[#171717] underline decoration-[#D6D3CB] underline-offset-4 hover:decoration-[#171717]", FOCUS)}
                >
                  NASDU Member {accreditations.nasdu.membership}
                </a>
                <p className="mt-0.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                  Level 2 Award handlers ↗
                </p>
              </div>
            </li>
            <div>
              <p className="text-[0.9rem] font-medium text-[#171717]">Free site risk assessment</p>
              <p className="mt-0.5 text-[0.84rem] text-[#4A4A4A]">We inspect on site, then quote in 48 hours.</p>
            </div>
            <div>
              <p className="text-[0.9rem] font-medium text-[#171717]">BS 7858 vetted &amp; SIA licensed</p>
              <p className="mt-0.5 text-[0.84rem] text-[#4A4A4A]">Backed 24/7 by our UK control room.</p>
            </div>
          </ul>
        </div>
      </section>

      {/* Editorial Hairline Ledgers per Category */}
      {categories.map((cat, idx) => (
        <section
          key={cat.id}
          id={cat.id}
          aria-labelledby={`minimal-cat-${cat.id}`}
          className={cn(
            "scroll-mt-24 border-b border-[#E6E4DE] py-20 lg:py-24",
            idx % 2 === 0 ? "bg-[#FFFFFF]" : "bg-[#FAF9F6]",
          )}
        >
          <div className={WRAP}>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-24">
                  <p className={META}>
                    {cat.index} · {cat.rateNote}
                  </p>
                  <h2
                    id={`minimal-cat-${cat.id}`}
                    className={cn(
                      SERIF,
                      "mt-3.5 text-[clamp(2rem,1.3rem+2vw,2.9rem)] leading-[1.08] text-[#171717]",
                    )}
                  >
                    {cat.title}
                  </h2>
                  <p className="mt-4 max-w-sm text-[0.96rem] leading-[1.7] text-[#4A4A4A]">{cat.lede}</p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <ol className="border-t border-[#E6E4DE]">
                  {cat.items.map((item, i) => {
                    const ph = photos[item.image];
                    return (
                      <li key={item.slug} className="border-b border-[#E6E4DE]">
                        <Link
                          href={item.href}
                          className={cn(
                            "group grid grid-cols-[1fr_auto] items-center gap-5 py-6 transition-colors hover:bg-[#F3F1EC]/65 sm:grid-cols-[40px_112px_1fr_auto] sm:px-3",
                            FOCUS,
                          )}
                        >
                          <span className="hidden font-mono text-[0.74rem] tabular text-[#5C5C5C] sm:block">
                            {String(i + 1).padStart(2, "0")}
                          </span>

                          <span className="relative hidden h-[74px] w-[112px] shrink-0 overflow-hidden rounded-md border border-[#E6E4DE] bg-[#F3F1EC] sm:block">
                            <Image
                              src={ph.src}
                              alt=""
                              fill
                              sizes="112px"
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                              style={{ objectPosition: ph.focus }}
                            />
                          </span>

                          <span className="min-w-0">
                            <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <span className={cn(SERIF, "text-[1.42rem] leading-snug text-[#171717] group-hover:underline decoration-[#171717]/40 underline-offset-4")}>
                                {item.title}
                              </span>
                              <span className="font-mono text-[0.72rem] uppercase tracking-[0.07em] tabular text-[#5C5C5C]">
                                {item.rateLabel}
                              </span>
                            </span>
                            <span className="mt-1.5 block max-w-xl text-[0.93rem] leading-[1.64] text-[#4A4A4A]">
                              {item.summary}
                            </span>
                          </span>

                          <span
                            aria-hidden="true"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6E4DE] bg-[#FFFFFF] text-[#171717] transition-all group-hover:border-[#171717] group-hover:translate-x-0.5"
                          >
                            <Icon name="arrowRight" size={15} />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Manchester Hub Feature Strip */}
      <section
        id="manchester"
        aria-labelledby="minimal-manchester-title"
        className="scroll-mt-24 border-b border-[#E6E4DE] bg-[#F3F1EC] py-16 lg:py-20"
      >
        <div className={WRAP}>
          <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className={META}>04 · Greater Manchester Hub · {manchesterHub.postcode}</p>
                <h2
                  id="minimal-manchester-title"
                  className={cn(SERIF, "mt-3 text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] leading-[1.12] text-[#171717]")}
                >
                  Operating a site in Greater Manchester?
                </h2>
                <p className="mt-3.5 max-w-2xl text-[0.98rem] leading-[1.7] text-[#4A4A4A]">
                  From our hub at {manchesterHub.fullAddress}, we deploy patrol dog teams and SIA static guards across
                  Trafford Park, Salford, Manchester City Centre, Airport City and all ten Greater Manchester boroughs.
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link
                  href="/manchester/"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-[#171717] bg-[#FFFFFF] px-6 text-[0.94rem] font-medium text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#FFFFFF]",
                    FOCUS,
                  )}
                >
                  Manchester K9 &amp; guarding
                  <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal 4-Step Process Ledger */}
      <section aria-labelledby="minimal-process-title" className="border-b border-[#E6E4DE] bg-[#FAF9F6] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-2xl">
            <p className={META}>How it works</p>
            <h2
              id="minimal-process-title"
              className={cn(SERIF, "mt-3.5 text-[clamp(1.9rem,1.25rem+1.8vw,2.75rem)] leading-[1.1] text-[#171717]")}
            >
              From first call to boots on site.
            </h2>
          </div>

          <ol className="mt-12 grid gap-8 border-t border-[#E6E4DE] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="flex flex-col">
                <span className="font-mono text-[0.74rem] font-medium tabular text-[#5C5C5C]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={cn(SERIF, "mt-3 text-[1.35rem] leading-snug text-[#171717]")}>{step.title}</h3>
                <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#4A4A4A]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quiet White Closing Consultation Card */}
      <section aria-labelledby="minimal-services-cta" className="bg-[#FAF9F6] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="rounded-lg border border-[#E6E4DE] bg-[#FFFFFF] p-8 sm:p-12 lg:p-14">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className={META}>Free site risk assessment check</p>
                <h2
                  id="minimal-services-cta"
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(1.95rem,1.25rem+2.1vw,3rem)] leading-[1.08] text-balance text-[#171717]",
                  )}
                >
                  Need a site covered tonight?
                </h2>
                <p className="mt-4 max-w-xl text-[1rem] leading-[1.7] text-[#4A4A4A]">
                  Tell us your site postcode, risk profile and cover hours. We carry out a free site risk assessment and
                  deliver a tailored written quote within 48 hours.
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
                  className={cn(
                    "inline-flex items-center gap-2 pt-1 text-[0.88rem] text-[#4A4A4A] transition-colors hover:text-[#171717]",
                    FOCUS,
                  )}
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

function CorporateServices() {
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const HEADING =
    "font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] font-bold tracking-[-0.025em]";
  const EYEBROW_LIGHT = "font-mono text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[#4B5C73]";
  const EYEBROW_DARK = "font-mono text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[#CBD5E1]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1F36]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";
  const heroPhoto = photos.dogUnitVan;

  return (
    <div className="bg-[#FFFFFF] text-[#0F1F36] antialiased selection:bg-[#0F1F36] selection:text-[#FFFFFF]">
      {/* Full-Width Deep British Navy Hero Banner */}
      <section
        data-surface="dark"
        aria-labelledby="corporate-services-title"
        className="bg-[#0F1F36] py-14 text-[#FFFFFF] lg:py-20"
      >
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#CBD5E1]">
            <Link href="/" className={cn("transition-colors hover:text-[#FFFFFF]", FOCUS_DARK)}>
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#FFFFFF]">Services</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                <p className={EYEBROW_DARK}>Commercial Security Services · UK Operations</p>
              </div>
              <h1
                id="corporate-services-title"
                className={cn(
                  HEADING,
                  "mt-4 text-[clamp(2.35rem,1.4rem+3vw,3.9rem)] leading-[1.06] text-balance text-[#FFFFFF]",
                )}
              >
                Commercial guarding, K9 patrol dogs and fire safety cover.
              </h1>
              <p className="mt-5 max-w-2xl text-[1.02rem] leading-[1.68] text-[#CBD5E1]">
                SIA-licensed static security guards from {pricing.guard.from}/hr and NASDU Level 2 patrol dog teams from{" "}
                {pricing.dog.from}/hr. One partner, one dedicated account manager, one 24/7 UK control room.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/get-a-quote/"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#FFFFFF] px-6 text-[0.94rem] font-semibold text-[#0F1F36] transition-colors hover:bg-[#E8EEF5]",
                    FOCUS_DARK,
                  )}
                >
                  Get a site quote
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

              <nav aria-label="Jump to service category" className="mt-9 flex flex-wrap gap-2 border-t border-white/15 pt-6">
                {jumpAnchors.map((a) => (
                  <a
                    key={a.href}
                    href={a.href}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-md border border-white/20 bg-[#162944] px-3.5 py-2 text-[0.84rem] font-semibold text-[#FFFFFF] transition-colors hover:border-white/50 hover:bg-[#1B3254]",
                      FOCUS_DARK,
                    )}
                  >
                    <span className="font-mono text-[0.7rem] text-[#CBD5E1]">{a.code}</span>
                    {a.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-white/15 bg-[#162944]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: heroPhoto.focus }}
                  />
                </div>
                <div className="grid grid-cols-2 divide-x divide-white/15 border-t border-white/15 px-5 py-4">
                  <div className="pr-4">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#CBD5E1]">Static Guards</p>
                    <p className={cn(HEADING, "mt-1 text-[1.25rem] tabular text-[#FFFFFF]")}>From {pricing.guard.from}/hr</p>
                  </div>
                  <div className="pl-4">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#CBD5E1]">K9 Patrol Dogs</p>
                    <p className={cn(HEADING, "mt-1 text-[1.25rem] tabular text-[#FFFFFF]")}>From {pricing.dog.from}/hr</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Compliance Strip */}
      <section aria-label="Accreditations and standards" className="border-b border-[#DCE3EC] bg-[#FFFFFF] py-6">
        <div className={WRAP}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <li className="flex items-center gap-3.5 rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] px-4 py-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#FFFFFF] p-1">
                <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-8 w-auto object-contain" />
              </span>
              <div>
                <a
                  href={accreditations.sia.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("block text-[0.88rem] font-bold text-[#0F1F36] hover:underline", FOCUS_LIGHT)}
                >
                  SIA Approved Contractor
                </a>
                <span className="block font-mono text-[0.68rem] text-[#4B5C73]">Ref BOSESESC02 ↗</span>
              </div>
            </li>
            <li className="flex items-center gap-3.5 rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] px-4 py-3.5">
              <span className="flex h-10 w-12 shrink-0 items-center justify-center rounded bg-[#FFFFFF] px-1">
                <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-auto w-full object-contain" />
              </span>
              <div>
                <a
                  href={accreditations.nasdu.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("block text-[0.88rem] font-bold text-[#0F1F36] hover:underline", FOCUS_LIGHT)}
                >
                  NASDU Member {accreditations.nasdu.membership}
                </a>
                <span className="block font-mono text-[0.68rem] text-[#4B5C73]">Level 2 Award handlers ↗</span>
              </div>
            </li>
            <li className="flex items-center gap-3.5 rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] px-4 py-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#FFFFFF] text-[#0F1F36]">
                <Icon name="doc" size={18} />
              </span>
              <div>
                <Link href="/get-a-quote/" className={cn("block text-[0.88rem] font-bold text-[#0F1F36] hover:underline", FOCUS_LIGHT)}>
                  Free Site Risk Assessment
                </Link>
                <span className="block text-[0.78rem] text-[#4B5C73]">Tailored quote in 48 hours</span>
              </div>
            </li>
            <li className="flex items-center gap-3.5 rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] px-4 py-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#FFFFFF] text-[#0F1F36]">
                <Icon name="shield" size={18} />
              </span>
              <div>
                <span className="block text-[0.88rem] font-bold text-[#0F1F36]">BS 7858 Vetted Teams</span>
                <span className="block text-[0.78rem] text-[#4B5C73]">24/7 UK control room support</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Structured B2B Capability Cards by Category */}
      {categories.map((cat, idx) => (
        <section
          key={cat.id}
          id={cat.id}
          aria-labelledby={`corporate-cat-${cat.id}`}
          className={cn(
            "scroll-mt-24 border-b border-[#DCE3EC] py-16 lg:py-20",
            idx % 2 === 0 ? "bg-[#F4F6F9]" : "bg-[#FFFFFF]",
          )}
        >
          <div className={WRAP}>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                  <p className={EYEBROW_LIGHT}>
                    {cat.index} · {cat.rateNote}
                  </p>
                </div>
                <h2
                  id={`corporate-cat-${cat.id}`}
                  className={cn(
                    HEADING,
                    "mt-3 text-[clamp(1.75rem,1.25rem+1.5vw,2.45rem)] leading-[1.12] text-[#0F1F36]",
                  )}
                >
                  {cat.title}
                </h2>
                <p className="mt-2.5 text-[0.97rem] leading-[1.66] text-[#3D4C61]">{cat.lede}</p>
              </div>
              <Link
                href="/get-a-quote/"
                className={cn(
                  "inline-flex h-10 shrink-0 items-center gap-2 rounded-md border border-[#DCE3EC] bg-[#FFFFFF] px-4 text-[0.86rem] font-semibold text-[#0F1F36] transition-colors hover:border-[#0F1F36]",
                  FOCUS_LIGHT,
                )}
              >
                Request {cat.shortLabel.toLowerCase()} quote
                <Icon name="arrowRight" size={14} />
              </Link>
            </div>

            <div
              className={cn(
                "mt-10 grid gap-6 md:grid-cols-2",
                cat.items.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3",
              )}
            >
              {cat.items.map((item) => {
                const ph = photos[item.image];
                return (
                  <article
                    key={item.slug}
                    className="group flex flex-col overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] transition-colors hover:border-[#0F1F36]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8EEF5]">
                      <Image
                        src={ph.src}
                        alt={ph.alt}
                        fill
                        sizes={cat.items.length === 2 ? "(min-width:1024px) 48vw, 100vw" : "(min-width:1024px) 32vw, 100vw"}
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        style={{ objectPosition: ph.focus }}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.09em] text-[#4B5C73]">
                          CAPABILITY {item.code}
                        </span>
                        <span className="rounded border border-[#DCE3EC] bg-[#F4F6F9] px-2.5 py-1 font-mono text-[0.72rem] font-semibold tabular text-[#0F1F36]">
                          {item.rateLabel}
                        </span>
                      </div>
                      <h3 className={cn(HEADING, "mt-3.5 text-[1.28rem] leading-snug text-[#0F1F36]")}>
                        <Link href={item.href} className={cn("hover:underline underline-offset-4", FOCUS_LIGHT)}>
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-[0.93rem] leading-[1.64] text-[#3D4C61]">{item.summary}</p>
                      <div className="mt-auto border-t border-[#DCE3EC] pt-4">
                        <Link
                          href={item.href}
                          className={cn(
                            "inline-flex items-center gap-2 text-[0.88rem] font-semibold text-[#0F1F36] transition-colors hover:text-[#B91C1C]",
                            FOCUS_LIGHT,
                          )}
                        >
                          View service specification
                          <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* Manchester Regional Spotlight Card with Crimson Top Rule */}
      <section
        id="manchester"
        aria-labelledby="corporate-manchester-title"
        className="scroll-mt-24 border-b border-[#DCE3EC] bg-[#FFFFFF] py-16 lg:py-20"
      >
        <div className={WRAP}>
          <div className="rounded-lg border border-[#DCE3EC] border-t-2 border-t-[#B91C1C] bg-[#F4F6F9] p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#B91C1C]">
                    04 · Regional Operations Hub
                  </span>
                  <span className="rounded border border-[#DCE3EC] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[0.72rem] font-semibold tabular text-[#0F1F36]">
                    {manchesterHub.postcode}
                  </span>
                </div>
                <h2
                  id="corporate-manchester-title"
                  className={cn(HEADING, "mt-3 text-[clamp(1.6rem,1.2rem+1.2vw,2.2rem)] leading-tight text-[#0F1F36]")}
                >
                  Operating a site in Greater Manchester?
                </h2>
                <p className="mt-3 max-w-2xl text-[0.96rem] leading-[1.68] text-[#3D4C61]">
                  From our hub at {manchesterHub.fullAddress}, we coordinate free site risk assessments, K9 patrol dog
                  teams and SIA static guards across Trafford Park, Salford Quays, Manchester City Centre, Airport City
                  and all ten Greater Manchester boroughs.
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link
                  href="/manchester/"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#0F1F36] px-6 text-[0.92rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]",
                    FOCUS_LIGHT,
                  )}
                >
                  Manchester K9 &amp; guarding
                  <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal 4-Step Navy Mobilisation Strip */}
      <section
        data-surface="dark"
        aria-labelledby="corporate-process-title"
        className="bg-[#0F1F36] py-16 text-[#FFFFFF] lg:py-20"
      >
        <div className={WRAP}>
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
            <p className={EYEBROW_DARK}>Mobilisation Protocol</p>
          </div>
          <h2
            id="corporate-process-title"
            className={cn(HEADING, "mt-3 text-[clamp(1.7rem,1.2rem+1.4vw,2.35rem)] leading-[1.12] text-[#FFFFFF]")}
          >
            From site enquiry to live deployment
          </h2>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => (
              <li
                key={step.title}
                className="flex flex-col rounded-lg border border-white/15 bg-[#162944] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[0.76rem] font-semibold tabular text-[#CBD5E1]">
                    STEP {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="h-1.5 w-6 bg-[#B91C1C]" aria-hidden="true" />
                </div>
                <h3 className={cn(HEADING, "mt-4 text-[1.08rem] leading-snug text-[#FFFFFF]")}>{step.title}</h3>
                <p className="mt-2.5 text-[0.9rem] leading-[1.64] text-[#CBD5E1]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Corporate Consultation Bar */}
      <section aria-labelledby="corporate-services-cta" className="bg-[#FFFFFF] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="rounded-lg border border-[#DCE3EC] bg-[#F4F6F9] p-8 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-5 shrink-0 bg-[#B91C1C]" aria-hidden="true" />
                  <p className={EYEBROW_LIGHT}>Free Site Risk Assessment</p>
                </div>
                <h2
                  id="corporate-services-cta"
                  className={cn(
                    HEADING,
                    "mt-3 text-[clamp(1.75rem,1.25rem+1.6vw,2.5rem)] leading-[1.1] text-[#0F1F36]",
                  )}
                >
                  Need a site covered tonight?
                </h2>
                <p className="mt-3 max-w-xl text-[0.97rem] leading-[1.66] text-[#3D4C61]">
                  Share your site postcode, cover hours and operational risks. We visit free of charge and deliver a
                  tailored written quote within 48 hours.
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
                    Get a quote
                    <Icon name="arrowRight" size={16} strokeWidth={2} />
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
                  className={cn(
                    "inline-flex items-center gap-2 text-[0.88rem] font-medium text-[#3D4C61] transition-colors hover:text-[#0F1F36]",
                    FOCUS_LIGHT,
                  )}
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

function SwissServices() {
  const WRAP = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
  const MONO = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#525252]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";
  const heroPhoto = photos.dogUnitVan;
  const deploymentCodes = ["01 / BRIEF", "02 / SITE CHECK", "03 / 48H QUOTE", "04 / DEPLOY"] as const;

  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      {/* 3-Cell Hairline Masthead Rule + Tight-Tracked Display H1 */}
      <section aria-labelledby="swiss-services-title" className="border-b border-[#E2E2E2] bg-[#FFFFFF] pb-14 pt-8 lg:pb-16 lg:pt-12">
        <div className={WRAP}>
          <div className="grid grid-cols-1 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#3F3F3F] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 py-2.5 sm:pr-5">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              <span className="text-[#0A0A0A]">SIA APPROVED CONTRACTOR</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-center sm:px-5">
              <span>NASDU {accreditations.nasdu.membership} · BS 7858 VETTED</span>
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
            <span className="text-[#0A0A0A]">SERVICES</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                00 / SERVICE SPECIFICATION INDEX
              </p>
              <h1
                id="swiss-services-title"
                className="mt-4 text-[clamp(2.8rem,1.6rem+4.2vw,5.2rem)] font-bold leading-[0.96] tracking-[-0.04em] text-[#0A0A0A]"
              >
                Our Services.
              </h1>
              <p className="mt-6 max-w-2xl text-[1.03rem] leading-[1.68] text-[#3F3F3F]">
                Static security guards from {pricing.guard.from}/hr and NASDU Level 2 patrol dog teams from{" "}
                {pricing.dog.from}/hr, backed by waking watch and fire marshals. One partner, one account manager, one
                24/7 UK control room.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/get-a-quote/"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-none bg-[#0A0A0A] px-6 text-[0.92rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#262626]",
                    FOCUS_LIGHT,
                  )}
                >
                  Request a quote
                  <Icon name="arrowRight" size={15} strokeWidth={2} />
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

            <div className="lg:col-span-5">
              <figure>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none border border-[#E2E2E2] bg-[#F7F7F7]">
                  <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: heroPhoto.focus }}
                  />
                </div>
                <figcaption className="flex items-center justify-between border-x border-b border-[#E2E2E2] bg-[#F7F7F7] px-3.5 py-2 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#525252]">
                  <span>FIG 01 — LIVERIED K9 &amp; PATROL FLEET</span>
                  <span className="tabular text-[#0A0A0A]">UK DEPLOYMENT</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 4-Cell Jump Matrix */}
          <nav aria-label="Service index" className="mt-10 grid grid-cols-1 gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2 lg:grid-cols-4">
            {jumpAnchors.map((a) => (
              <a
                key={a.href}
                href={a.href}
                className={cn(
                  "group flex items-center justify-between bg-[#FFFFFF] px-4 py-3.5 transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF]",
                  FOCUS_LIGHT,
                )}
              >
                <span className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.09em]">{a.code} / {a.label}</span>
                </span>
                <Icon name="arrowRight" size={14} className="shrink-0" />
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Collapsed 1px Architectural Grid Matrices per Service Group */}
      {categories.map((cat, gi) => (
        <section
          key={cat.id}
          id={cat.id}
          aria-labelledby={`swiss-cat-${cat.id}`}
          className={cn(
            "scroll-mt-24 border-b border-[#E2E2E2] py-16 lg:py-20",
            gi % 2 === 1 ? "bg-[#F7F7F7]" : "bg-[#FFFFFF]",
          )}
        >
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  {cat.index} / {cat.shortLabel.toUpperCase()}
                </p>
                <h2
                  id={`swiss-cat-${cat.id}`}
                  className="mt-3 text-[clamp(2rem,1.3rem+2.1vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0A0A0A]"
                >
                  {cat.title}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.96rem] leading-[1.66] text-[#3F3F3F]">{cat.lede}</p>
              </div>
            </div>

            <div
              className={cn(
                "mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2]",
                cat.id === "guarding" ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2",
              )}
            >
              {cat.items.map((item) => {
                const ph = photos[item.image];
                return (
                  <Link
                    key={item.slug}
                    href={item.href}
                    className={cn(
                      "group flex flex-col rounded-none bg-[#FFFFFF] transition-colors hover:bg-[#F7F7F7]",
                      FOCUS_LIGHT,
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-[#E2E2E2] px-5 py-3 font-mono text-[0.7rem] uppercase tracking-[0.09em]">
                      <span className="flex items-center gap-2 text-[#0A0A0A]">
                        <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                        S-{item.code}
                      </span>
                      <span className="tabular text-[#525252]">{item.rateLabel}</span>
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2E2E2] bg-[#F7F7F7]">
                      <Image
                        src={ph.src}
                        alt=""
                        fill
                        sizes={cat.id === "guarding" ? "(min-width:1024px) 33vw, 100vw" : "(min-width:1024px) 50vw, 100vw"}
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        style={{ objectPosition: ph.focus }}
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-[1.32rem] font-bold leading-snug tracking-[-0.025em] text-[#0A0A0A]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[0.92rem] leading-[1.64] text-[#3F3F3F]">{item.summary}</p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A] group-hover:text-[#C81E1E]">
                        SPECIFICATION
                        <Icon name="arrowRight" size={14} strokeWidth={2} />
                      </span>
                    </div>
                  </Link>
                );
              })}

              {/* 6th Cell in Guarding Matrix: Highlighted Stark-Black Manchester Hub Cell */}
              {cat.id === "guarding" && (
                <div
                  id="manchester"
                  data-surface="dark"
                  className="scroll-mt-24 flex flex-col justify-between bg-[#0A0A0A] p-6 text-[#FFFFFF] lg:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3 font-mono text-[0.7rem] uppercase tracking-[0.1em]">
                      <span className="flex items-center gap-2 text-[#FFFFFF]">
                        <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                        REGIONAL HUB · MANCHESTER
                      </span>
                      <span className="tabular text-[#D4D4D4]">{manchesterHub.postcode}</span>
                    </div>

                    <h3 className="mt-6 text-[1.6rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#FFFFFF]">
                      Operating a site in Greater Manchester?
                    </h3>
                    <p className="mt-3.5 text-[0.93rem] leading-[1.66] text-[#D4D4D4]">
                      From {manchesterHub.fullAddress}, we deploy patrol dog teams and SIA static guards across Trafford
                      Park, Salford, Manchester City Centre, Airport City and all ten Greater Manchester boroughs.
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/15 pt-5">
                    <Link
                      href="/manchester/"
                      className={cn(
                        "inline-flex h-11 w-full items-center justify-between rounded-none bg-[#FFFFFF] px-4 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A] transition-colors hover:bg-[#E8E8E8]",
                        FOCUS_DARK,
                      )}
                    >
                      <span>MANCHESTER K9 &amp; GUARDING</span>
                      <Icon name="arrowRight" size={15} strokeWidth={2} />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* 4-Column Hairline Deployment Table */}
      <section aria-labelledby="swiss-process-title" className="border-b border-[#E2E2E2] bg-[#F7F7F7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                04 / DEPLOYMENT SEQUENCE
              </p>
              <h2
                id="swiss-process-title"
                className="mt-3 text-[clamp(1.9rem,1.25rem+1.8vw,2.8rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A]"
              >
                From first call to boots on site.
              </h2>
            </div>
            <p className={MONO}>FREE SITE CHECK · 48H WRITTEN QUOTE</p>
          </div>

          <ol className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="flex flex-col bg-[#FFFFFF] p-6">
                <span className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-[#525252]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  {deploymentCodes[i]}
                </span>
                <h3 className="mt-5 text-[1.12rem] font-bold leading-snug tracking-[-0.02em] text-[#0A0A0A]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-[1.64] text-[#3F3F3F]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* #0A0A0A Closing Consultation Slab */}
      <section aria-labelledby="swiss-services-cta" className="bg-[#FFFFFF] py-16 lg:py-20">
        <div className={WRAP}>
          <div data-surface="dark" className="border border-[#0A0A0A] bg-[#0A0A0A] p-8 text-[#FFFFFF] lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#D4D4D4]">
                  <span className="h-1.5 w-1.5 bg-[#C81E1E]" aria-hidden="true" />
                  FREE SITE RISK ASSESSMENT · 48H WRITTEN QUOTE
                </p>
                <h2
                  id="swiss-services-cta"
                  className="mt-4 text-[clamp(1.95rem,1.25rem+2.1vw,3rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#FFFFFF]"
                >
                  Need a site covered tonight?
                </h2>
                <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.66] text-[#D4D4D4]">
                  Share your postcode, site layout and required cover hours. We inspect free of charge and deliver a
                  clear written quote within 48 hours.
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
                    Request a quote
                    <Icon name="arrowRight" size={15} strokeWidth={2} />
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
                    "inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#D4D4D4] transition-colors hover:text-[#FFFFFF]",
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

function HeritageServices() {
  const WRAP = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
  const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
  const EYEBROW_LIGHT = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#7C5F38]";
  const EYEBROW_DARK = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]";
  const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162420]";
  const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A87A]";
  const heroPhoto = photos.dogUnitVan;
  const guardingCat = categories[0];
  const k9Cat = categories[1];
  const fireCat = categories[2];
  const leadGuarding = guardingCat.items[0];
  const otherGuarding = guardingCat.items.slice(1);

  return (
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
      {/* Two-Tone Deep British Pine Hero Banner */}
      <section
        data-surface="dark"
        aria-labelledby="heritage-services-title"
        className="bg-[#162420] py-14 text-[#FCFBFA] lg:py-20"
      >
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#D4DCD8]">
            <Link href="/" className={cn("transition-colors hover:text-[#FCFBFA]", FOCUS_DARK)}>
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#FCFBFA]">Services</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]" />
                <p className={EYEBROW_DARK}>One partner · One account manager · One control room</p>
              </div>
              <h1
                id="heritage-services-title"
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.55rem,1.45rem+3.4vw,4.45rem)] leading-[1.06] text-balance text-[#FCFBFA]",
                )}
              >
                Security services across the UK.
              </h1>
              <p className="mt-6 max-w-xl text-[1.04rem] leading-[1.72] text-[#D4DCD8]">
                SIA-licensed static security guards from {pricing.guard.from} per hour and NASDU Level 2 patrol dog teams
                from {pricing.dog.from} per hour, supported by fire safety personnel and a 24/7 UK control room.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/get-a-quote/"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#FCFBFA] px-6 text-[0.94rem] font-medium text-[#162420] transition-colors hover:bg-[#ECE9E0]",
                    FOCUS_DARK,
                  )}
                >
                  Arrange a site quote
                  <Icon name="arrowRight" size={16} />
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

              <nav aria-label="Service sections" className="mt-10 flex flex-wrap gap-x-7 gap-y-2.5 border-t border-white/12 pt-6">
                {jumpAnchors.map((a) => (
                  <a
                    key={a.href}
                    href={a.href}
                    className={cn(
                      "inline-flex items-baseline gap-2 text-[0.9rem] text-[#D4DCD8] transition-colors hover:text-[#FCFBFA]",
                      FOCUS_DARK,
                    )}
                  >
                    <span className="font-mono text-[0.7rem] text-[#C5A87A]">{a.code}</span>
                    <span>{a.label}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="lg:col-span-5">
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/15 bg-[#1D2F2A]">
                  <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    fill
                    preload
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                    style={{ objectPosition: heroPhoto.focus }}
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[0.7rem] uppercase tracking-[0.09em] text-[#D4DCD8]">
                  <span>SIA Approved · NASDU {accreditations.nasdu.membership}</span>
                  <span className="text-[#C5A87A]">24/7 Dispatch</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 01 · Security Guarding — Asymmetric Architectural Showcase on Warm Linen */}
      <section id="guarding" aria-labelledby="heritage-guarding-title" className="scroll-mt-24 border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-5 bg-[#8C6D43]" />
                <p className={EYEBROW_LIGHT}>01 · {guardingCat.rateNote}</p>
              </div>
              <h2
                id="heritage-guarding-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.08] text-[#1A1E1D]")}
              >
                {guardingCat.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.98rem] leading-[1.7] text-[#4A524F]">{guardingCat.lede}</p>
            </div>
          </div>

          {/* Asymmetric Featured Lead Guarding Card */}
          <article className="mt-12 overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA]">
            <div className="grid lg:grid-cols-12">
              <div className="relative aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[340px]">
                <Image
                  src={photos[leadGuarding.image].src}
                  alt={photos[leadGuarding.image].alt}
                  fill
                  sizes="(min-width:1024px) 48vw, 100vw"
                  className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                  style={{ objectPosition: photos[leadGuarding.image].focus }}
                />
              </div>
              <div className="flex flex-col justify-center p-8 lg:col-span-6 lg:p-11">
                <div className="flex items-center justify-between gap-3">
                  <span className={EYEBROW_LIGHT}>Flagship Guarding</span>
                  <span className="rounded border border-[#E0DDD4] bg-[#F5F3EE] px-2.5 py-1 font-mono text-[0.72rem] tabular text-[#1A1E1D]">
                    {leadGuarding.rateLabel}
                  </span>
                </div>
                <h3 className={cn(SERIF, "mt-4 text-[clamp(1.7rem,1.2rem+1.3vw,2.35rem)] leading-[1.12] text-[#1A1E1D]")}>
                  {leadGuarding.title}
                </h3>
                <p className="mt-3.5 text-[0.98rem] leading-[1.7] text-[#4A524F]">{leadGuarding.summary}</p>
                <div className="mt-7">
                  <Link
                    href={leadGuarding.href}
                    className={cn(
                      "inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#162420] underline decoration-[#8C6D43] underline-offset-4 transition-colors hover:text-[#7C5F38]",
                      FOCUS_LIGHT,
                    )}
                  >
                    Explore static &amp; retail guarding
                    <Icon name="arrowRight" size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* 4 Remaining Guarding Cards in 2×2 Ivory Grid */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {otherGuarding.map((item) => {
              const ph = photos[item.image];
              return (
                <Link
                  key={item.slug}
                  href={item.href}
                  className={cn(
                    "group grid overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] transition-colors hover:border-[#8C6D43] sm:grid-cols-[180px_1fr]",
                    FOCUS_LIGHT,
                  )}
                >
                  <span className="relative block aspect-[16/10] bg-[#ECE9E0] sm:aspect-auto sm:h-full">
                    <Image
                      src={ph.src}
                      alt=""
                      fill
                      sizes="(min-width:640px) 180px, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      style={{ objectPosition: ph.focus }}
                    />
                  </span>
                  <span className="flex flex-col p-6">
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.09em] tabular text-[#7C5F38]">
                      {item.rateLabel}
                    </span>
                    <span className={cn(SERIF, "mt-2 text-[1.4rem] leading-snug text-[#1A1E1D]")}>{item.title}</span>
                    <span className="mt-2 text-[0.92rem] leading-[1.64] text-[#4A524F]">{item.summary}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.88rem] font-medium text-[#162420]">
                      Read details
                      <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 · K9 Patrol Dogs on Ivory */}
      <section id="k9" aria-labelledby="heritage-k9-title" className="scroll-mt-24 border-b border-[#E0DDD4] bg-[#FCFBFA] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-5 bg-[#8C6D43]" />
                <p className={EYEBROW_LIGHT}>02 · {k9Cat.rateNote} · NASDU Level 2</p>
              </div>
              <h2
                id="heritage-k9-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.08] text-[#1A1E1D]")}
              >
                {k9Cat.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.98rem] leading-[1.7] text-[#4A524F]">{k9Cat.lede}</p>
            </div>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {k9Cat.items.map((item) => {
              const ph = photos[item.image];
              return (
                <Link
                  key={item.slug}
                  href={item.href}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#F5F3EE] transition-colors hover:border-[#8C6D43]",
                    FOCUS_LIGHT,
                  )}
                >
                  <span className="relative block aspect-[16/10] w-full overflow-hidden bg-[#ECE9E0]">
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      sizes="(min-width:768px) 48vw, 100vw"
                      className="object-cover [filter:saturate(0.88)_contrast(1.03)] transition-transform duration-500 group-hover:scale-[1.03]"
                      style={{ objectPosition: ph.focus }}
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-7 lg:p-8">
                    <span className="flex items-center justify-between gap-3">
                      <span className={EYEBROW_LIGHT}>BS 8517-1 · Guard Dogs Act 1975</span>
                      <span className="font-mono text-[0.72rem] tabular text-[#1A1E1D]">{item.rateLabel}</span>
                    </span>
                    <span className={cn(SERIF, "mt-3 text-[1.65rem] leading-tight text-[#1A1E1D]")}>{item.title}</span>
                    <span className="mt-2.5 text-[0.95rem] leading-[1.68] text-[#4A524F]">{item.summary}</span>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.9rem] font-medium text-[#162420] underline decoration-[#8C6D43] underline-offset-4">
                      Explore {item.shortTitle.toLowerCase()}
                      <Icon name="arrowRight" size={15} />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 · Fire Safety + Greater Manchester Spotlight on Warm Linen */}
      <section id="fire" aria-labelledby="heritage-fire-title" className="scroll-mt-24 border-b border-[#E0DDD4] bg-[#F5F3EE] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-5 bg-[#8C6D43]" />
                <p className={EYEBROW_LIGHT}>03 · Fire Safety Cover</p>
              </div>
              <h2
                id="heritage-fire-title"
                className={cn(SERIF, "mt-3.5 text-[clamp(2rem,1.25rem+2.2vw,3.1rem)] leading-[1.08] text-[#1A1E1D]")}
              >
                {fireCat.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.98rem] leading-[1.7] text-[#4A524F]">{fireCat.lede}</p>
            </div>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {fireCat.items.map((item) => {
              const ph = photos[item.image];
              return (
                <Link
                  key={item.slug}
                  href={item.href}
                  className={cn(
                    "group grid overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] transition-colors hover:border-[#8C6D43] sm:grid-cols-[200px_1fr]",
                    FOCUS_LIGHT,
                  )}
                >
                  <span className="relative block aspect-[16/10] bg-[#ECE9E0] sm:aspect-auto sm:h-full">
                    <Image
                      src={ph.src}
                      alt=""
                      fill
                      sizes="(min-width:640px) 200px, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      style={{ objectPosition: ph.focus }}
                    />
                  </span>
                  <span className="flex flex-col p-7">
                    <span className={EYEBROW_LIGHT}>Logged Fire Patrols</span>
                    <span className={cn(SERIF, "mt-2.5 text-[1.5rem] leading-snug text-[#1A1E1D]")}>{item.title}</span>
                    <span className="mt-2.5 text-[0.93rem] leading-[1.66] text-[#4A524F]">{item.summary}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.89rem] font-medium text-[#162420]">
                      View details <Icon name="arrowRight" size={14} />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Greater Manchester Regional Hub Card */}
          <div
            id="manchester"
            className="scroll-mt-24 mt-14 rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#8C6D43] bg-[#FCFBFA] p-8 sm:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className={EYEBROW_LIGHT}>04 · Greater Manchester Hub · {manchesterHub.postcode}</p>
                <h2 className={cn(SERIF, "mt-3 text-[clamp(1.7rem,1.2rem+1.5vw,2.4rem)] leading-[1.12] text-[#1A1E1D]")}>
                  Operating a site in Greater Manchester?
                </h2>
                <p className="mt-3 max-w-2xl text-[0.97rem] leading-[1.7] text-[#4A524F]">
                  From our hub at {manchesterHub.fullAddress}, we deploy patrol dog teams and SIA static guards across
                  Trafford Park, Salford, Manchester City Centre, Airport City and all ten Greater Manchester boroughs.
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link
                  href="/manchester/"
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#162420] px-6 text-[0.92rem] font-medium text-[#FCFBFA] transition-colors hover:bg-[#213630]",
                    FOCUS_LIGHT,
                  )}
                >
                  Manchester K9 &amp; guarding
                  <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Ivory Mobilisation Cards + Composed Ivory Closing Consultation Card */}
      <section aria-labelledby="heritage-process-title" className="bg-[#F5F3EE] py-20 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-5 bg-[#8C6D43]" />
              <p className={EYEBROW_LIGHT}>How We Mobilise</p>
            </div>
            <h2
              id="heritage-process-title"
              className={cn(SERIF, "mt-3.5 text-[clamp(1.9rem,1.25rem+1.9vw,2.8rem)] leading-[1.1] text-[#1A1E1D]")}
            >
              From first call to boots on site.
            </h2>
          </div>

          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li
                key={step.title}
                className="flex flex-col rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-7"
              >
                <span className="flex items-center gap-2.5">
                  <span className="h-px w-4 bg-[#8C6D43]" aria-hidden="true" />
                  <span className="font-mono text-[0.74rem] font-medium tabular text-[#7C5F38]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <h3 className={cn(SERIF, "mt-4 text-[1.35rem] leading-snug text-[#1A1E1D]")}>{step.title}</h3>
                <p className="mt-2.5 text-[0.92rem] leading-[1.68] text-[#4A524F]">{step.body}</p>
              </li>
            ))}
          </ol>

          {/* Composed Ivory Closing Consultation Card */}
          <div className="mt-16 rounded-lg border border-[#E0DDD4] border-t-2 border-t-[#8C6D43] bg-[#FCFBFA] p-9 sm:p-12 lg:p-14">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className={EYEBROW_LIGHT}>Free Site Risk Assessment · 48-Hour Written Quote</p>
                <h2
                  className={cn(
                    SERIF,
                    "mt-3.5 text-[clamp(1.95rem,1.25rem+2.1vw,3rem)] leading-[1.08] text-balance text-[#1A1E1D]",
                  )}
                >
                  Need a site covered tonight?
                </h2>
                <p className="mt-4 max-w-xl text-[1rem] leading-[1.7] text-[#4A524F]">
                  Share your site postcode and cover hours — we inspect the site free of charge and deliver a clear
                  written quote within 48 hours.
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
                  className={cn(
                    "inline-flex items-center gap-2 pt-1 text-[0.88rem] text-[#4A524F] transition-colors hover:text-[#162420]",
                    FOCUS_LIGHT,
                  )}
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

export function ServicesView() {
  const { theme } = useSiteTheme();

  switch (theme) {
    case "2":
      return <MinimalServices />;
    case "3":
      return <CorporateServices />;
    case "4":
      return <SwissServices />;
    case "5":
      return <HeritageServices />;
    default:
      return <ClassicServices />;
  }
}
