import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CoverageSection, NumberedGrid, ProcessSection, QuoteCta } from "@/components/sections/shared";
import { Credentials } from "@/components/sections/Credentials";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/media/ParallaxImage";
import { photos } from "@/content/media";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Pristine FM is an SIA Approved Contractor with 17 years of experience protecting sites across the North, the Midlands, Scotland, Greater London, Bristol and Norwich.",
  path: "/about-us/",
});

const different = [
  { title: "We actually show up", body: "Consistent, dependable cover. Every shift, every site." },
  { title: "24/7 support", body: "Need help at 2am on a Sunday? The control room is there round the clock." },
  { title: "Vetted, trained staff", body: "Background-checked, properly trained and regularly assessed." },
  { title: "SIA Approved Contractor", body: "Independent proof that our governance and service delivery meet the standard." },
  { title: "One point of contact", body: "A dedicated account manager overseeing everything." },
];

export default function AboutPage() {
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
                For 17 years, Pristine FM has protected sites across Northern England, the Midlands, Scotland and Greater
                London.
              </p>
              <p>
                Today our teams also cover Bristol, Norwich and selected areas of the South. We are an SIA Approved
                Contractor, and K9 dog units now lead what we do.
              </p>
              <p>
                We are not the biggest security company, and we are not trying to be. We are the partner businesses choose
                when they are tired of contractors who overpromise and underdeliver.
              </p>
              <p>
                Every officer and handler is vetted, licensed, trained and properly managed. Every client gets a dedicated
                account manager and a 24/7 control room.
              </p>
            </Reveal>
          </div>
          <div className="relative lg:col-span-5 lg:col-start-8">
            <Reveal>
              <ParallaxImage photo={photos.handlerNight} alt="Licensed security dog handler in a K9 security vest" className="aspect-[4/5] rounded-2xl" sizes="(min-width:1024px) 40vw, 100vw" />
            </Reveal>
            <Reveal delay={0.2} className="absolute -bottom-6 -left-6 hidden rounded-xl bg-graphite p-6 text-white shadow-2xl md:block">
              <p className="font-display text-5xl leading-none">17+</p>
              <p className="mt-2 text-sm text-muted">Years protecting UK sites</p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="night" grid aria-labelledby="different-title">
        <div className="wrap">
          <SectionHeading id="different-title" eyebrow="The Pristine FM difference" title="What makes us different" />
          <div className="mt-14">
            <NumberedGrid items={different} columns={3} icons={["check", "clock", "users", "shield", "radio"]} />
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
