import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { christmas, contact, freeCheck, pricing, processSteps, welfarePoints, whatsappLink } from "@/content/site";
import { photos, type PhotoKey } from "@/content/media";
import type { Faq, Item } from "@/content/services";
import { Section, SectionHeading, Eyebrow } from "./Section";
import { ButtonLink } from "./Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { ParallaxImage } from "./ParallaxImage";
import { FaqAccordion } from "./FaqAccordion";
import { ProcessSteps } from "./ProcessSteps";
import { CoverageSection } from "./CoverageSection";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";

/**
 * The homepage's original ("classic") section designs. The homepage keeps
 * its original look by request; the rest of the site uses
 * src/components/sections/shared.tsx. Styled by the .home-classic scope in
 * globals.css.
 */

/* ───────────────────────────── Pricing ───────────────────────────── */

function PriceCard({ which, featured }: { which: "guard" | "dog"; featured?: boolean }) {
  const p = pricing[which];
  return (
    <TiltCard max={4} className="group h-full rounded-xl">
      <div
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-xl border p-7 md:p-8",
          featured ? "border-graphite bg-graphite text-white" : "border-graphite/12 bg-white text-graphite",
        )}
      >
        {featured && <span className="hazard absolute inset-x-0 top-0 h-1.5 opacity-90" aria-hidden="true" />}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold">{p.title}</h3>
            <p className={cn("mt-1 text-sm", featured ? "text-muted" : "text-graphite-muted")}>{p.subtitle}</p>
          </div>
          <span className={cn("flex h-11 w-11 items-center justify-center rounded-full", featured ? "bg-signal text-white" : "bg-bone text-graphite")}>
            <Icon name={which === "dog" ? "paw" : "users"} size={22} />
          </span>
        </div>
        <p className="mt-8 font-label-classic text-[0.7rem] opacity-70">From</p>
        <p className="font-display-classic text-6xl tabular tracking-[-0.04em]">
          {p.from}
          <span className={cn("ml-1 align-top font-sans text-base font-semibold tracking-normal", featured ? "text-muted" : "text-graphite-muted")}>/hr</span>
        </p>
        <p className={cn("mt-2 text-sm", featured ? "text-muted" : "text-graphite-muted")}>{p.range}</p>
        <ul className="mt-7 space-y-3 border-t pt-6 text-[0.95rem] [border-color:inherit]">
          {p.features.map((f) => (
            <li key={f} className="flex gap-3">
              <Icon name="check" size={18} className="mt-0.5 shrink-0 text-signal" />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          <Link
            href={p.href}
            className={cn("inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline", featured ? "text-white" : "text-graphite")}
          >
            {p.linkLabel} <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      </div>
    </TiltCard>
  );
}

export function FreeCheckCard({ cta = "/get-a-quote/" }: { cta?: string }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-xl bg-signal p-7 text-white md:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-white/10" />
      <span className="inline-flex w-fit items-center rounded-full bg-white/15 px-3 py-1 font-label-classic text-[0.68rem]">Free</span>
      <h3 className="mt-5 font-display-classic text-3xl leading-tight">{freeCheck.title}</h3>
      <p className="mt-3 text-white/85">{freeCheck.body}</p>
      <ol className="mt-6 space-y-4">
        {freeCheck.steps.map((s, i) => (
          <li key={s.title} className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold tabular">{i + 1}</span>
            <span>
              <span className="block font-semibold">{s.title}</span>
              <span className="block text-sm text-white/80">{s.body}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-auto flex flex-wrap gap-2 pt-8">
        <ButtonLink href={cta} variant="light" arrow>
          Book my free check
        </ButtonLink>
        <ButtonLink href={contact.phone.href} variant="outline" icon="phone" className="border-white/40 text-white hover:bg-white/10">
          {contact.phone.display}
        </ButtonLink>
      </div>
    </div>
  );
}

export function PricingSection({
  which = "both",
  title = "Hire a security guard from £17.90 an hour",
  index,
  quoteHref = "/get-a-quote/",
}: {
  which?: "guard" | "dog" | "both";
  title?: string;
  index?: string;
  quoteHref?: string;
}) {
  const order: ("guard" | "dog")[] = which === "both" ? (title.includes("Patrol") ? ["dog", "guard"] : ["guard", "dog"]) : [which];
  return (
    <Section tone="bone" grid aria-labelledby="pricing-title">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="pricing-title" tone="light" eyebrow="Clear pricing · No hidden fees" index={index} title={title} className="lg:col-span-7" />
          <Reveal className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-graphite-muted">{pricing.note}</p>
          </Reveal>
        </div>
        <Stagger className={cn("mt-14 grid gap-5", order.length === 2 ? "lg:grid-cols-3" : "lg:grid-cols-2")}>
          {order.map((w, i) => (
            <StaggerItem key={w}>
              <PriceCard which={w} featured={i === 0} />
            </StaggerItem>
          ))}
          <StaggerItem>
            <FreeCheckCard cta={quoteHref} />
          </StaggerItem>
        </Stagger>
      </div>
    </Section>
  );
}

/* ───────────────────────────── Christmas ───────────────────────────── */

export function ChristmasBanner({ quoteHref = "#quote" }: { quoteHref?: string }) {
  if (new Date() > new Date(christmas.showUntil)) return null;
  return (
    <section aria-labelledby="xmas-title" className="relative overflow-hidden border-y border-line bg-surface">
      <div aria-hidden="true" className="hazard absolute inset-y-0 left-0 w-2 opacity-80" />
      <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:items-center lg:py-16">
        <Reveal className="lg:col-span-5">
          <Eyebrow>{christmas.eyebrow}</Eyebrow>
          <h2 id="xmas-title" className="mt-4 font-display-classic text-[clamp(1.9rem,1.3rem+2vw,2.8rem)] text-white">
            {christmas.title}
          </h2>
          <p className="mt-4 text-muted">{christmas.body}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={quoteHref} arrow>
              Book your shutdown dates
            </ButtonLink>
            <ButtonLink href={contact.phone.href} variant="outline" icon="phone">
              {contact.phone.display}
            </ButtonLink>
          </div>
          <Link href="/christmas-security-dog-cover/" className="mt-5 inline-flex items-center gap-2 text-sm text-steel-light hover:text-white">
            Christmas cover guide: booking, rotas and handovers <Icon name="arrowRight" size={16} />
          </Link>
        </Reveal>
        <div className="lg:col-span-7">
          <Stagger as="ul" className="grid gap-3">
            {christmas.dates.map((d) => (
              <StaggerItem as="li" key={d.title}>
                <div className="flex items-start gap-4 rounded-lg border border-line bg-night/60 p-5">
                  <Icon name="clock" size={22} className="mt-0.5 shrink-0 text-signal" />
                  <span>
                    <span className="block font-semibold text-white">{d.title}</span>
                    <span className="block text-sm text-muted">{d.body}</span>
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-4 text-sm text-faint">{christmas.footnote}</p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── Welfare ───────────────────────────── */

export function WelfareSection({
  intro = "Every Pristine FM deployment follows strict welfare and legal standards. Our dogs are cared for by dedicated handlers and operate from purpose-fitted K9 vehicles across every shift.",
  title = "Working dogs, treated as professionals",
}: {
  intro?: string;
  title?: string;
}) {
  return (
    <Section tone="bone" aria-labelledby="welfare-title">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="relative lg:col-span-5">
          <Reveal>
            <ParallaxImage photo={photos.kennels} className="aspect-[4/5] rounded-xl" sizes="(min-width:1024px) 40vw, 100vw" />
          </Reveal>
          <Reveal delay={0.2} className="absolute -bottom-8 -right-4 w-[46%] md:-right-8">
            <div className="overflow-hidden rounded-xl border-4 border-bone shadow-2xl">
              <Image
                src={photos.handlerNightBond.src}
                alt={photos.handlerNightBond.alt}
                width={photos.handlerNightBond.width}
                height={photos.handlerNightBond.height}
                sizes="20vw"
                className="aspect-[3/4] object-cover"
              />
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading id="welfare-title" tone="light" eyebrow="Responsible K9 operations" title={title} lede={intro} />
          <Stagger className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {welfarePoints.map((w) => (
              <StaggerItem key={w.title}>
                <span className="block h-px w-10 bg-signal" />
                <h3 className="mt-4 text-lg font-bold text-graphite">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite-muted">{w.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────────────── Process ───────────────────────────── */

export function ProcessSection({
  steps = processSteps,
  title = "From first call to boots on site",
  eyebrow = "How it works",
  tone = "night",
  image = "dogUnitDusk",
}: {
  steps?: readonly Item[];
  title?: string;
  eyebrow?: string;
  tone?: "night" | "bone";
  image?: PhotoKey;
}) {
  const light = tone === "bone";
  return (
    <Section tone={tone} aria-labelledby="process-title">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="process-title" tone={light ? "light" : "dark"} eyebrow={eyebrow} title={title} />
            <Reveal delay={0.15} className="mt-10 hidden lg:block">
              <ParallaxImage photo={photos[image]} className="aspect-[5/4] rounded-xl" sizes="40vw" />
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
          <ProcessSteps steps={steps} tone={light ? "light" : "dark"} />
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────────────── FAQ ───────────────────────────── */

export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  tone = "bone",
}: {
  faqs: readonly Faq[];
  title?: string;
  tone?: "bone" | "night";
}) {
  const light = tone === "bone";
  return (
    <Section tone={tone} aria-labelledby="faq-title">
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" tone={light ? "light" : "dark"} eyebrow="FAQs" title={title} size="md" />
          <Reveal delay={0.1}>
            <p className={cn("mt-6", light ? "text-graphite-muted" : "text-muted")}>
              Anything else? Call the control room on{" "}
              <a href={contact.phone.href} className={cn("font-semibold underline underline-offset-4", light ? "text-graphite" : "text-white")}>
                {contact.phone.display}
              </a>
            </p>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-8">
          <FaqAccordion faqs={faqs} tone={light ? "light" : "dark"} />
        </Reveal>
      </div>
    </Section>
  );
}

/* ───────────────────────────── Quote CTA ───────────────────────────── */

export function QuoteCta({
  title = "Get a quote for your site",
  image = "dogUnitDusk",
  service,
  showShutdownDates,
  id = "quote",
}: {
  title?: string;
  image?: PhotoKey;
  service?: Parameters<typeof EnquiryForm>[0]["service"];
  showShutdownDates?: boolean;
  id?: string;
}) {
  const ph = photos[image];
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative isolate overflow-hidden bg-ink py-20 md:py-28">
      <div className="absolute inset-0 -z-10">
        <Image src={ph.src} alt="" fill sizes="100vw" className="object-cover opacity-35" style={{ objectPosition: ph.focus }} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </div>
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <SectionHeading
            id={`${id}-title`}
            eyebrow="Free site risk assessment check"
            title={title}
            size="lg"
            lede="Leave your name, number and site postcode. We will call you back, book your free site risk assessment check and send a tailored quote within 48 hours."
          />
          <Reveal delay={0.2} className="mt-10 space-y-4">
            <a href={contact.phone.href} className="group flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-signal text-white">
                <Icon name="phone" size={22} />
              </span>
              <span>
                <span className="block font-label-classic text-faint">Need cover tonight? Call</span>
                <span className="block font-display-classic text-3xl text-white transition-colors group-hover:text-signal">{contact.phone.display}</span>
              </span>
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted hover:text-white">
              <Icon name="whatsapp" size={18} className="text-whatsapp" /> Or message the control room on WhatsApp
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
          <div className="rounded-2xl border border-line-strong bg-night-2/85 p-6 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl md:p-8">
            <p className="font-label-classic text-steel-light">Get a free quote</p>
            <p className="mt-2 text-sm text-muted">Name, number and site postcode. We will call you back.</p>
            <EnquiryForm variant="quick" service={service} showShutdownDates={showShutdownDates} className="mt-6" id={`${id}-form`} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────────── Coverage ───────────────────────────── */

export { CoverageSection };
