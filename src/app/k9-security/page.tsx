import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import {
  ChristmasBanner,
  CompareTable,
  FaqSection,
  NumberedGrid,
  PricingSection,
  QuoteCta,
  RelatedGuides,
  ServiceCard,
  TrustBadges,
  WelfareSection,
  WhenClientsCall,
} from "@/components/sections/shared";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/media/ParallaxImage";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { photos } from "@/content/media";
import { getService, k9Faqs, patrolFaqs, patrolIncluded, patrolWhenClientsCall } from "@/content/services";

export const metadata: Metadata = pageMetadata({
  title: "K9 Security Services UK | Security Dog Handlers & Patrol Dogs",
  description:
    "Patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers, protecting construction, commercial and vacant sites. From £18.00 per hour.",
  path: "/k9-security/",
});

const sitesWeDeploy = [
  "Construction sites",
  "Industrial & logistics yards",
  "Vacant commercial units",
  "Commercial estates",
  "Utility & solar sites",
  "Retail parks & dealerships",
];

const patrolWhere = [
  { title: "Construction sites", body: "Overnight, weekend and holiday-shutdown cover protecting excavators, generators, fuel bowsers, copper cable and site cabins.", href: "/construction-site-security/", link: "Construction Site Security" },
  { title: "Industrial and logistics yards", body: "Foot patrols across distribution hubs, loading bays, parked HGV trailers, container yards and perimeter fencing.", href: "/manned-guarding/", link: "Manned Guarding" },
  { title: "Vacant-property boundaries", body: "Visible boundary patrols and logged external inspections around empty warehouses, offices, pubs and redevelopment sites.", href: "/vacant-property-security/", link: "Vacant Property Security" },
  { title: "Commercial estates", body: "Out-of-hours perimeter, service-yard and car-park patrols across business parks and multi-tenant industrial estates.", href: "/commercial-property-security/", link: "Commercial Property Security" },
  { title: "Sites needing out-of-hours cover", body: "Dedicated evening, night, weekend and bank-holiday dog units taking over as soon as your staff and contractors lock up." },
  { title: "Plant, fuel and cable compounds", body: "Targeted protection for high-value storage compounds, laydown areas, drum stores, transformers and temporary works." },
  { title: "Utility, solar and infrastructure sites", body: "Wide-area perimeter patrols for solar farms, substations, water works, telecoms sites and rural enabling-works boundaries." },
  { title: "Retail parks and car dealerships", body: "High-visibility night patrols protecting vehicle forecourts, storage compounds, retail units and service yards.", href: "/static-site-security/", link: "Static Security Guards" },
];

const deployedYourWay = [
  { title: "Perimeter patrols", body: "Trained patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers covering fence lines, gates and access points, with checks recorded for your site and irregular patrol patterns that prevent routines being mapped." },
  { title: "Plant, fuel & cable compounds", body: "Targeted patrols around excavators, generators, fuel bowsers, copper cable and material bays after contractors leave for the day." },
  { title: "Lock-up & gate checks", body: "Securing gates and compounds at close of business, checking everyone is off site and handing the site back to your manager at first light." },
  { title: "Overnight & weekend cover", body: "Dog teams during evenings, nights, weekends and shutdown periods, for short-term or ongoing requirements — keeping your site protected during the hours it is empty and most exposed." },
  { title: "Vacant-property protection", body: "Patrols around empty buildings and checks for signs of trespass, damage or unauthorised access, helping landlords and managing agents prevent squatters, metal theft and arson while satisfying insurer inspection rules." },
  { title: "Support for site guarding", body: "K9 patrols alongside your static officers, backed by our 24/7 control room and clear incident handovers, giving gatehouse and lone night officers mobile back-up across the wider boundary." },
];

const whyDogs = [
  { title: "Strong visual deterrence", body: "A handler and dog on patrol, backed by liveried K9 vehicles and boundary warning signs, tell trespassers immediately that the site is actively protected." },
  { title: "Early threat detection", body: "Trained dogs pick up scent, sound and movement in dark compounds, unlit fence lines and empty yards long before a foot patrol or fixed camera would spot an intruder, with every alert assessed and reported by the handler." },
  { title: "Rapid response", body: "Handlers direct their dogs under full control using trained commands and follow your site’s agreed containment, escalation and handover procedures." },
  { title: "Large area coverage", body: "Ideal for multi-acre construction sites, logistics yards and industrial estates where lone static guards or fixed CCTV leave blind spots." },
  { title: "Support for officers", body: "Dog teams work alongside gatehouse and static officers at night, providing safe back-up when checking perimeter alarms or remote boundaries." },
];

const worksBest = [
  { title: "Construction sites", body: "Plant, fuel bowsers, copper cable, generators and material compounds protected overnight, at weekends and through holiday shutdowns." },
  { title: "Industrial and logistics facilities", body: "Distribution yards, parked trailers, loading bays, fuel depots and perimeter fencing patrolled after hours." },
  { title: "Vacant property", body: "Visible boundary patrols and logged inspections to prevent squatters, metal theft, vandalism and arson." },
  { title: "Infrastructure and utilities", body: "Remote substations, solar farms, water works, telecoms compounds and rail-side or enabling-works boundaries." },
  { title: "Retail parks and car dealerships", body: "High-visibility night patrols protecting vehicle forecourts, storage compounds and service yards." },
];

// Live K9 page FAQs: the six core K9 questions plus the six patrol questions.
const faqs = [...k9Faqs, ...patrolFaqs];

export default function K9Page() {
  const dogServices = ["patrol-dogs", "search-dogs", "drug-detection-dogs"].map(getService);
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "K9 Security",
          description: "Trained patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers.",
          path: "/k9-security/",
          serviceType: "K9 security dog services",
          priceFrom: 18,
        })}
      />
      <PageHero
        title="All K9 Services"
        eyebrow="K9 security · Dog handling"
        intro="Trained patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers, protecting construction, commercial and vacant sites with handler-led patrols and clear reporting."
        image="handlerNight"
        crumbs={[{ name: "K9 Security", path: "/k9-security/" }]}
        chips={sitesWeDeploy}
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

      {/* Our K9 service */}
      <Section tone="night" aria-labelledby="k9-services-title">
        <div className="wrap">
          <SectionHeading
            id="k9-services-title"
            eyebrow="Our K9 service"
            title="Patrol. Deter. Respond."
            lede="A trained patrol dog and handler for your site. We plan the patrol routes, working area and hours around your requirements."
          />
          <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
            {dogServices.map((s, i) => (
              <StaggerItem key={s.slug}>
                <ServiceCard href={`/${s.slug}/`} title={s.shortTitle} summary={s.summary} image={s.image} index={i} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <PricingSection which="both" title="Patrol dog teams from £18.00 an hour" quoteHref="#quote" />

      {/* Patrol dogs detail */}
      <Section tone="night" aria-labelledby="patrol-detail-title">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <ParallaxImage photo={photos.dogUnitDusk} className="aspect-[4/5] rounded-2xl" sizes="(min-width:1024px) 40vw, 100vw" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading id="patrol-detail-title" eyebrow="01 · Dog Security" title="Patrol dogs" />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                Trained patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers.
                Visible protection for your perimeter, compounds and access points across high-risk, open and out-of-hours sites.
              </p>
              <p>{getService("patrol-dogs").protect.paragraphs[0]}</p>
              <p>{getService("patrol-dogs").protect.paragraphs[1]}</p>
              <p>{getService("patrol-dogs").protect.paragraphs[2]}</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-9">
              <ButtonLink href="/patrol-dogs/" variant="outline" arrow>
                Patrol Dogs page
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Sites & boundaries */}
      <Section tone="ink" id="where-we-deploy" aria-labelledby="where-title" className="scroll-mt-20">
        <div className="wrap">
          <SectionHeading id="where-title" eyebrow="Where we deploy · Patrol Dogs" title="Sites & boundaries we patrol" />
          <Stagger as="ol" className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {patrolWhere.map((it, i) => (
              <StaggerItem as="li" key={it.title} className="group flex flex-col rounded-xl border border-line bg-night p-6 transition-colors hover:border-line-strong">
                <span className="font-display text-5xl tabular text-white/10 transition-colors duration-500 group-hover:text-signal/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-lg font-bold leading-snug text-white">{it.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{it.body}</p>
                {it.href && (
                  <Link href={it.href} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-steel-light hover:text-white">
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
            <p className="max-w-3xl text-muted">
              Every deployment includes SIA-licensed, BS 7858 vetted handler supervision, Guard Dogs Act 1975 compliance,
              purpose-fitted K9 vehicles and a clear patrol and incident-reporting plan backed by our 24/7 control room.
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
          <Stagger as="ul" className="divide-y divide-line border-y border-line lg:col-span-7">
            {whyDogs.map((w, i) => (
              <StaggerItem as="li" key={w.title} className="grid gap-3 py-8 md:grid-cols-[60px_1fr]">
                <span className="font-label tabular text-signal">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <h3 className="text-2xl font-bold text-white">{w.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{w.body}</p>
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
      <FaqSection faqs={faqs} title="K9 security FAQs" />
      <RelatedGuides />
      <QuoteCta title="Put a dog team on your site" service="K9 security" showShutdownDates image="handlerStreet" />
    </>
  );
}
