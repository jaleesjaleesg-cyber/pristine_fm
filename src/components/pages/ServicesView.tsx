"use client";

import { PageHero } from "@/components/sections/PageHero";
import { ProcessSection, QuoteCta, ServiceCard, TrustBadges } from "@/components/sections/shared";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getService, k9Hub } from "@/content/services";
import { pricing } from "@/content/site";
import { manchesterHub } from "@/content/manchester";
import { type PhotoKey } from "@/content/media";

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
      "concierge-security",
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

/* ═══════════════════════════════════════════════════════════════════════════
   THEME 1 — CLASSIC (Refined Dark Obsidian + White Daylight Sections)
   ═══════════════════════════════════════════════════════════════════════════ */

function ClassicServices() {
  return (
    <>
      <PageHero
        title="Our Security Services"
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

/* ═══════════════════════════════════════════════════════════════════════════
   THEME 3 — CORPORATE (British Institutional Navy B2B Portal)
   ═══════════════════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════════════════
   THEME 4 — SWISS (Stark Pure-White Collapsed-1px Architectural Grid)
   ═══════════════════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════════════════
   THEME 5 — HERITAGE (Deep British Pine, Warm Linen & Muted Brass)
   ═══════════════════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════════════════
   ROUTER
   ═══════════════════════════════════════════════════════════════════════════ */

export function ServicesView() {
  return <ClassicServices />;
}
