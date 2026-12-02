import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSection, QuoteCta, ServiceCard, TrustBadges } from "@/components/sections/shared";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { getService, k9Hub } from "@/content/services";

export const metadata: Metadata = pageMetadata({
  title: "Security Services UK | Guarding, K9 Patrol Dogs & Fire Safety",
  description:
    "Security services from Pristine FM: static security guards from £17.90 per hour, patrol dogs, manned guarding, waking watch and fire marshals across the UK.",
  path: "/services/",
});

const groups = [
  {
    id: "guarding",
    title: "Security guarding",
    lede: "Static guards and site cover for construction, vacant and commercial properties, shops and shopping centres.",
    slugs: ["static-site-security", "construction-site-security", "vacant-property-security", "commercial-property-security", "manned-guarding"],
  },
  {
    id: "k9",
    title: "K9 patrol dogs",
    lede: "Patrol dog teams for deterrence and out-of-hours cover, plus specialist search and detection teams.",
    slugs: ["k9-security", "patrol-dogs", "search-dogs", "drug-detection-dogs"],
  },
  {
    id: "fire",
    title: "Fire marshals and waking watch",
    lede: "Fire safety personnel and planned watch cover.",
    slugs: ["waking-watch", "fire-marshals"],
  },
];

function card(slug: string) {
  if (slug === k9Hub.slug) return { href: "/k9-security/", title: "All K9 Services", summary: k9Hub.summary, image: k9Hub.image };
  const s = getService(slug);
  return { href: `/${s.slug}/`, title: s.title, summary: s.summary, image: s.image };
}

export default function ServicesPage() {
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
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded-full border border-line-strong bg-ink/40 px-4 py-2 text-sm text-muted backdrop-blur hover:border-white/40 hover:text-white">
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

      {groups.map((g, gi) => (
        <Section key={g.id} id={g.id} tone={gi % 2 ? "ink" : "night"} aria-labelledby={`${g.id}-title`} className="scroll-mt-24">
          <div className="wrap">
            <SectionHeading id={`${g.id}-title`} eyebrow={`0${gi + 1}`} title={g.title} lede={g.lede} />
            <Stagger className={`mt-14 grid gap-5 md:grid-cols-2 ${g.slugs.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {g.slugs.map((s, i) => (
                <StaggerItem key={s}>
                  <ServiceCard {...card(s)} index={i} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Section>
      ))}

      <ProcessSection tone="bone" image="kennelsSite" />
      <QuoteCta title="Need a site covered tonight?" image="dogUnitVan" />
    </>
  );
}
