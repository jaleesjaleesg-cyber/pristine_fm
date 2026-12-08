"use client";

import Image from "next/image";
import Link from "next/link";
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
import { photos, type PhotoKey } from "@/content/media";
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

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic Dark Obsidian & White Daylight
   ────────────────────────────────────────────────────────────────────────── */

function K9Classic({ patrolParagraphs, guides }: Props) {
  return (
    <>
      <PageHero
        title="K9 Security Services"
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
   Main K9View Switcher
   ────────────────────────────────────────────────────────────────────────── */

export function K9View(props: Props) {
  return <K9Classic {...props} />;
}
