"use client";

import Image from "next/image";
import { photos, type PhotoKey } from "@/content/media";
import { accreditations, contact, type serviceOptions } from "@/content/site";
import type { Service } from "@/content/services";
import { PageHero } from "@/components/sections/PageHero";
import {
  ChristmasBanner,
  ChipList,
  CompareTable,
  ControlRoomBlock,
  DogUpsell,
  FaqSection,
  NumberedGrid,
  PricingSection,
  ProcessSection,
  QuoteCta,
  RelatedGuides,
  RelatedServices,
  TrustBadges,
  WelfareSection,
  WhenClientsCall,
} from "@/components/sections/shared";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/media/ParallaxImage";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export type ServiceCrumb = {
  name: string;
  path: string;
};

export type ServiceRelatedCard = {
  href: string;
  title: string;
  summary: string;
  image: PhotoKey;
};

export type ServiceGuideCard = {
  slug: string;
  title: string;
  description: string | null;
  publishedLabel: string;
  readMinutes: number | null;
  category: "Site Security Guides" | "Law and Compliance";
  cover: PhotoKey;
};

export type ServiceThemeViewProps = {
  service: Service;
  path: string;
  crumbs: ServiceCrumb[];
  formService: (typeof serviceOptions)[number] | undefined;
  related: ServiceRelatedCard[];
  guides: ServiceGuideCard[];
  showChristmasBanner: boolean;
};

function ClassicServiceView({ service: s, crumbs, formService }: ServiceThemeViewProps) {
  const isDogs = s.group === "dogs";
  const altPhoto = photos[s.imageAlt ?? s.image];

  return (
    <>
      <PageHero
        title={s.title}
        eyebrow={s.eyebrow}
        intro={s.intro}
        image={s.image}
        crumbs={crumbs}
        chips={s.deployChips}
        form
        formService={formService}
        showShutdownDates={s.showChristmas}
        primaryCta={{ label: "Get a quote", href: "#quote" }}
      />

      <div className="relative z-10 -mt-4 pb-4">
        <div className="wrap">
          <TrustBadges />
        </div>
      </div>

      {s.showChristmas && <ChristmasBanner />}

      {/* How we protect it */}
      <Section tone="night" aria-labelledby="protect-title">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading id="protect-title" eyebrow={s.shortTitle} title={s.protect.heading} size="lg" />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
              {s.protect.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </Reveal>
            {s.pricingBanner && (
              <Reveal delay={0.15} className="mt-10">
                <div className="relative overflow-hidden rounded-xl border border-line-strong bg-night-2 p-6">
                  <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-signal" />
                  <p className="font-display text-2xl text-white">{s.pricingBanner.title}</p>
                  <p className="mt-2 text-muted">
                    {s.pricingBanner.body} Need urgent cover tonight? Call our 24/7 control room on{" "}
                    <a className="font-semibold text-white underline underline-offset-4" href={contact.phone.href}>
                      {contact.phone.display}
                    </a>
                    .
                  </p>
                </div>
              </Reveal>
            )}
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <ParallaxImage
                  photo={altPhoto}
                  className="aspect-[4/5] rounded-xl"
                  sizes="(min-width:1024px) 40vw, 100vw"
                />
              </Reveal>
              <Reveal delay={0.1} className="mt-8">
                <div id={s.whereDetailed ? undefined : "where-we-deploy"} className="scroll-mt-32">
                  <h3 className="font-label text-faint">Where we deploy</h3>
                  <div className="mt-4">
                    <ChipList items={s.where} />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      {s.whereDetailed && (
        <Section tone="ink" id="where-we-deploy" aria-labelledby="where-title" className="scroll-mt-20">
          <div className="wrap">
            <SectionHeading
              id="where-title"
              eyebrow="Where we deploy"
              title={s.whereDetailed.heading}
              lede={s.whereDetailed.intro}
            />
            <Stagger
              as="ol"
              className={
                s.whereDetailed.items.length === 2
                  ? "mt-14 grid gap-5 md:grid-cols-2"
                  : s.whereDetailed.items.length === 3
                    ? "mt-14 grid gap-5 md:grid-cols-3"
                    : "mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4"
              }
            >
              {s.whereDetailed.items.map((it, i) => (
                <StaggerItem
                  as="li"
                  key={it.title}
                  className="group relative overflow-hidden rounded-xl border border-line bg-night p-6 transition-colors hover:border-line-strong"
                >
                  <span className="font-display text-5xl tabular text-white/10 transition-colors duration-500 group-hover:text-signal/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-lg font-bold leading-snug text-white">{it.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{it.body}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Section>
      )}

      {s.pricing && (
        <PricingSection
          which={s.pricing}
          title={isDogs ? "Patrol dog teams from £18.00 an hour" : "Hire a security guard from £17.90 an hour"}
          quoteHref="#quote"
        />
      )}

      <Section tone={s.pricing ? "night" : "bone"} aria-labelledby="included-title">
        <div className="wrap">
          <SectionHeading
            id="included-title"
            tone={s.pricing ? "dark" : "light"}
            eyebrow="Scope of service"
            title="What's included"
          />
          <div className="mt-14">
            <NumberedGrid
              items={s.included}
              tone={s.pricing ? "dark" : "light"}
              columns={s.included.length % 3 === 0 ? 3 : s.included.length === 5 ? 3 : 2}
            />
          </div>
        </div>
      </Section>

      {s.extra && (
        <section aria-labelledby="extra-title" className="relative overflow-hidden bg-bone py-20 text-graphite md:py-28">
          <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="relative lg:col-span-5">
              <Reveal>
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                  <Image
                    src={photos.officersStairwell.src}
                    alt={photos.officersStairwell.alt}
                    fill
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photos.officersStairwell.focus }}
                  />
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <SectionHeading
                id="extra-title"
                tone="light"
                eyebrow="Shops, shopping centres & retail parks"
                title={s.extra.heading}
                lede={s.extra.intro}
              />
              <Reveal delay={0.1}>
                <p className="mt-5 leading-relaxed text-graphite-muted">{s.extra.body}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <a
                  href={accreditations.sia.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-4 rounded-lg border border-graphite/15 bg-white py-3 pl-3 pr-5 transition-colors hover:border-graphite/40"
                >
                  <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-11 w-auto" />
                  <span className="flex flex-col">
                    <span className="font-bold leading-tight text-graphite">SIA Approved Contractor</span>
                    <span className="mt-0.5 text-[0.88rem] leading-tight text-graphite-muted">
                      Licensed, BS 7858 vetted retail officers
                    </span>
                  </span>
                </a>
              </Reveal>
              <Stagger as="ul" className="mt-8 grid gap-6 sm:grid-cols-2">
                {s.extra.items.map((it) => (
                  <StaggerItem as="li" key={it.title}>
                    <span className="flex items-center gap-2 font-bold text-graphite">
                      <Icon name="check" size={18} className="text-signal" /> {it.title}
                    </span>
                    <span className="mt-1.5 block text-[0.95rem] leading-relaxed text-graphite-muted">{it.body}</span>
                  </StaggerItem>
                ))}
              </Stagger>
              <Reveal className="mt-9">
                <ButtonLink href="/get-a-quote/" variant="dark" arrow>
                  {s.extra.cta}
                </ButtonLink>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {s.why && (
        <Section tone="ink" grid aria-labelledby="why-title">
          <div className="wrap">
            <SectionHeading id="why-title" eyebrow="Why it works" title={s.why.heading} />
            <div className="mt-14">
              <NumberedGrid
                items={s.why.items}
                columns={3}
                icons={
                  isDogs
                    ? ["eye", "radio", "bolt", "clock", "users", "shield"]
                    : ["shield", "users", "doc", "doc", "radio", "paw"]
                }
              />
            </div>
          </div>
        </Section>
      )}

      {s.steps && (
        <ProcessSection
          steps={s.steps.items}
          title={s.steps.heading}
          eyebrow="Step by step"
          tone="bone"
          image={isDogs ? "dogUnitNissan" : "dogUnitVan"}
        />
      )}

      {s.whenClientsCall && (
        <WhenClientsCall
          intro={s.whenClientsCall.intro}
          items={s.whenClientsCall.items}
          image={isDogs ? "dogUnitAudi" : "patrolVan"}
        />
      )}

      {s.assurance && (
        <Section tone="night" grid aria-labelledby="assurance-title">
          <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeading id="assurance-title" eyebrow="Standards" title={s.assurance.heading} />
              <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
                {s.assurance.paragraphs.map((p) => (
                  <p key={p.slice(0, 30)}>{p}</p>
                ))}
              </Reveal>
              <Reveal delay={0.2} className="mt-8">
                <ButtonLink href="/k9-security/" variant="outline" arrow>
                  How our K9 units work
                </ButtonLink>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <NumberedGrid items={s.assurance.items} columns={2} icons={["paw", "shield", "van", "radio"]} />
            </div>
          </div>
        </Section>
      )}

      {s.showDogUpsell && <DogUpsell />}
      {s.showControlRoom && <ControlRoomBlock />}
      {s.showWelfare && <WelfareSection />}
      {s.showCompare && <CompareTable />}

      <FaqSection faqs={s.faqs} title={`${s.shortTitle} FAQs`} />

      {isDogs && <RelatedGuides />}

      <RelatedServices slugs={s.related} />

      <QuoteCta service={formService} showShutdownDates={s.showChristmas} image={s.image} />
    </>
  );
}

export function ServiceView(props: ServiceThemeViewProps) {
  return <ClassicServiceView {...props} />;
}
