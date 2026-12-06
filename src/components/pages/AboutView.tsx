"use client";

import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CoverageSection, NumberedGrid, ProcessSection, QuoteCta } from "@/components/sections/shared";
import { Credentials } from "@/components/sections/Credentials";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/media/ParallaxImage";
import { Icon, type IconName } from "@/components/ui/Icon";
import { company } from "@/content/site";
import { manchesterHub } from "@/content/manchester";
import { photos } from "@/content/media";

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

export function AboutView() {
  return <ClassicAbout />;
}
