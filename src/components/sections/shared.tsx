import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import {
  accreditations,
  christmas,
  compareRows,
  contact,
  coverageAreas,
  freeCheck,
  offices,
  pricing,
  processSteps,
  welfarePoints,
  whatsappLink,
} from "@/content/site";
import { photos, type PhotoKey } from "@/content/media";
import { relatedCards, type Faq, type Item } from "@/content/services";
import { posts, featuredGuides, formatDate } from "@/content/posts";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { ParallaxImage } from "@/components/media/ParallaxImage";
import { FaqAccordion } from "./FaqAccordion";
import { ProcessSteps } from "./ProcessSteps";
import { CoverageSection } from "./CoverageSection";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";

/* ───────────────────────────── Trust badges ───────────────────────────── */

export function TrustBadges({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  const item = cn(
    "group flex items-center gap-3 rounded-lg border px-4 py-3 transition-colors",
    dark ? "border-line bg-white/[0.02] hover:border-line-strong hover:bg-white/[0.04]" : "border-graphite/10 bg-white hover:border-graphite/25",
  );
  const title = cn("block text-sm font-semibold", dark ? "text-white" : "text-graphite");
  const sub = cn("block text-xs", dark ? "text-faint" : "text-graphite-muted");
  return (
    <ul className={cn("grid gap-3 sm:grid-cols-2 xl:grid-cols-4", className)}>
      <li>
        <a href={accreditations.sia.registerUrl} target="_blank" rel="noopener noreferrer" className={item}>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white p-1">
            <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-9 w-auto" />
          </span>
          <span>
            <span className={title}>SIA Approved Contractor</span>
            <span className={sub}>Verify on live Home Office register ↗</span>
          </span>
        </a>
      </li>
      <li>
        <a href={accreditations.nasdu.certificateUrl} target="_blank" rel="noopener noreferrer" className={item}>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
            <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-auto w-[140%] max-w-none -translate-x-[14%]" />
          </span>
          <span>
            <span className={title}>NASDU Member {accreditations.nasdu.membership}</span>
            <span className={sub}>Handlers hold NASDU Level 2 Award · View certificate ↗</span>
          </span>
        </a>
      </li>
      <li>
        <Link href="/get-a-quote/" className={item}>
          <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-md", dark ? "bg-signal-soft text-signal" : "bg-signal/10 text-signal")}>
            <Icon name="doc" size={22} />
          </span>
          <span>
            <span className={title}>Free Site Risk Assessment Check</span>
            <span className={sub}>We visit, then quote within 48 hours</span>
          </span>
        </Link>
      </li>
      <li>
        <div className={item}>
          <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-md", dark ? "bg-steel/20 text-steel-light" : "bg-steel/10 text-steel")}>
            <Icon name="shield" size={22} />
          </span>
          <span>
            <span className={title}>BS 7858 Security Vetted</span>
            <span className={sub}>SIA licensed &amp; 24/7 UK control room backed</span>
          </span>
        </div>
      </li>
    </ul>
  );
}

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
        <p className="mt-8 font-label text-[0.7rem] opacity-70">From</p>
        <p className="font-display text-6xl tabular tracking-[-0.04em]">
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
      <span className="inline-flex w-fit items-center rounded-full bg-white/15 px-3 py-1 font-label text-[0.68rem]">Free</span>
      <h3 className="mt-5 font-display text-3xl leading-tight">{freeCheck.title}</h3>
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
          <h2 id="xmas-title" className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2vw,2.8rem)] text-white">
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

/* ───────────────────────────── Grids ───────────────────────────── */

export function NumberedGrid({
  items,
  tone = "dark",
  columns = 3,
  icons,
}: {
  items: readonly Item[];
  tone?: "dark" | "light";
  columns?: 2 | 3 | 4;
  icons?: IconName[];
}) {
  const dark = tone === "dark";
  return (
    <Stagger
      className={cn(
        "grid gap-px overflow-hidden rounded-xl border",
        dark ? "border-line bg-line" : "border-graphite/12 bg-graphite/12",
        columns === 2 && "md:grid-cols-2",
        columns === 3 && "md:grid-cols-2 lg:grid-cols-3",
        columns === 4 && "md:grid-cols-2 lg:grid-cols-4",
      )}
    >
      {items.map((it, i) => (
        <StaggerItem key={it.title} className={cn("group relative p-7 md:p-8", dark ? "bg-night" : "bg-bone")}>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-signal transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
          />
          <div className="flex items-center justify-between">
            <span className={cn("font-label tabular", dark ? "text-faint" : "text-graphite-muted")}>{String(i + 1).padStart(2, "0")}</span>
            {icons?.[i] && <Icon name={icons[i]} size={22} className={dark ? "text-steel-light" : "text-steel"} />}
          </div>
          <h3 className={cn("mt-8 text-xl font-bold leading-snug", dark ? "text-white" : "text-graphite")}>{it.title}</h3>
          <p className={cn("mt-3 leading-relaxed", dark ? "text-muted" : "text-graphite-muted")}>{it.body}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function ChipList({ items, tone = "dark" }: { items: readonly string[]; tone?: "dark" | "light" }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((w) => (
        <li
          key={w}
          className={cn(
            "rounded-full border px-4 py-2 text-sm",
            tone === "dark" ? "border-line-strong text-muted" : "border-graphite/15 text-graphite",
          )}
        >
          {w}
        </li>
      ))}
    </ul>
  );
}

/* ───────────────────────────── When clients call ───────────────────────────── */

export function WhenClientsCall({
  intro,
  items,
  image = "handlerNight",
  quoteHref = "#quote",
}: {
  intro: string;
  items: readonly Item[];
  image?: PhotoKey;
  quoteHref?: string;
}) {
  return (
    <Section tone="ink" aria-labelledby="when-title">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="when-title" eyebrow="Common requests" title="When clients call us" lede={intro} />
            <Reveal delay={0.2} className="mt-8 hidden lg:block">
              <ParallaxImage photo={photos[image]} className="aspect-[4/5] rounded-xl" sizes="40vw" />
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Stagger as="ul" className="divide-y divide-line border-y border-line">
            {items.map((it) => (
              <StaggerItem as="li" key={it.title} className="group grid gap-2 py-7 md:grid-cols-[1fr_1.1fr] md:gap-8">
                <h3 className="flex items-start gap-3 text-lg font-bold leading-snug text-white">
                  <Icon name="alert" size={20} className="mt-0.5 shrink-0 text-signal" />
                  {it.title}
                </h3>
                <p className="leading-relaxed text-muted">{it.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-10">
            <ButtonLink href={quoteHref} arrow>
              Get a free quote
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────────────── Compare ───────────────────────────── */

export function CompareTable() {
  return (
    <Section tone="night" grid aria-labelledby="compare-title">
      <div className="wrap">
        <SectionHeading
          id="compare-title"
          eyebrow="Procurement due diligence"
          title="Compare before you procure: Pristine FM standard vs low-cost agency"
          lede="Many security brokers win contracts on a headline rate and then cut corners on vetting, supervision and kit. Compare how our standards protect your site and audit trail."
          size="md"
        />
        <div className="mt-12 overflow-hidden rounded-xl border border-line">
          <div className="hidden grid-cols-[1fr_1.3fr_1.3fr] border-b border-line bg-night-2 text-sm md:grid">
            <div className="p-5 font-label text-faint">Procurement criteria</div>
            <div className="flex items-center gap-2 border-l border-line p-5 font-label text-white">
              <Image src="/brand/shield.png" alt="" width={240} height={280} className="h-5 w-auto" /> Pristine FM standard
            </div>
            <div className="border-l border-line p-5 font-label text-faint">Low-cost agency / broker</div>
          </div>
          <Stagger>
            {compareRows.map((r) => (
              <StaggerItem key={r.criterion} className="grid border-b border-line last:border-b-0 md:grid-cols-[1fr_1.3fr_1.3fr]">
                <div className="bg-night-2/60 p-5 font-semibold text-white md:bg-transparent">{r.criterion}</div>
                <div className="flex gap-3 p-5 md:border-l md:border-line">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-signal text-white">
                    <Icon name="check" size={14} strokeWidth={2.5} />
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{r.ours.title}</span>
                    <span className="mt-1 block text-sm text-muted">{r.ours.body}</span>
                  </span>
                </div>
                <div className="flex gap-3 p-5 opacity-70 md:border-l md:border-line">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-strong text-faint">
                    <Icon name="close" size={12} strokeWidth={2.5} />
                  </span>
                  <span>
                    <span className="block font-semibold text-muted">{r.theirs.title}</span>
                    <span className="mt-1 block text-sm text-faint">{r.theirs.body}</span>
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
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

/* ───────────────────────────── Dog upsell ───────────────────────────── */

export function DogUpsell() {
  return (
    <section aria-labelledby="upsell-title" className="relative overflow-hidden bg-ink">
      <div className="wrap grid gap-0 lg:grid-cols-2">
        <Reveal className="relative min-h-[360px] lg:min-h-[520px]">
          <ParallaxImage photo={photos.handlerStreet} className="absolute inset-0" sizes="(min-width:1024px) 50vw, 100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/90 max-lg:bg-gradient-to-t" />
        </Reveal>
        <div className="flex flex-col justify-center py-16 lg:py-24 lg:pl-16">
          <SectionHeading
            id="upsell-title"
            eyebrow="K9 support"
            title="Add a dog team"
            lede={
              <>
                <p>
                  For large, isolated or high-risk sites, a K9 patrol unit can support intrusion detection and help deter
                  unauthorised access, especially overnight and at weekends.
                </p>
                <p className="mt-4">Dog teams can work on their own or alongside your officers, under the same account manager and control room.</p>
              </>
            }
          />
          <Reveal className="mt-8">
            <ButtonLink href="/k9-security/" variant="outline" arrow>
              K9 security
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── Control room ───────────────────────────── */

export function ControlRoomBlock() {
  return (
    <Section tone="ink" aria-labelledby="control-title">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <ParallaxImage photo={photos.kennelsSite} className="aspect-[16/11] rounded-xl" />
        </Reveal>
        <div>
          <SectionHeading
            id="control-title"
            eyebrow="Round-the-clock support"
            title="Backed by a 24/7 control room"
            lede={
              <>
                <p>Every patrol and check is logged, and our control room is available around the clock if something goes wrong at 2am.</p>
                <p className="mt-4">Officers can also keep the building secure while they patrol, so one team covers both fire safety and security.</p>
              </>
            }
          />
          <Reveal className="mt-8">
            <ButtonLink href={contact.phone.href} icon="phone">
              Call {contact.phone.display}
            </ButtonLink>
          </Reveal>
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

/* ───────────────────────────── Related ───────────────────────────── */

export function RelatedServices({ slugs, title = "Related services" }: { slugs: string[]; title?: string }) {
  const cards = relatedCards(slugs);
  return (
    <Section tone="night" aria-labelledby="related-title" className="!py-20">
      <div className="wrap">
        <SectionHeading id="related-title" eyebrow="Explore" title={title} size="md" />
        <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <StaggerItem key={c.href}>
              <ServiceCard {...c} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}

export function ServiceCard({
  href,
  title,
  summary,
  image,
  className,
  index,
}: {
  href: string;
  title: string;
  summary: string;
  image: PhotoKey;
  className?: string;
  index?: number;
}) {
  const ph = photos[image];
  return (
    <TiltCard className={cn("group h-full rounded-xl", className)} max={5}>
      <Link
        href={href}
        className="relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-xl border border-line bg-night-2"
      >
        <Image
          src={ph.src}
          alt=""
          fill
          sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-cover opacity-70 transition-[transform,opacity] duration-1000 ease-out-expo group-hover:scale-[1.06] group-hover:opacity-90"
          style={{ objectPosition: ph.focus }}
        />
        <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/5" />
        {index !== undefined && (
          <span className="absolute left-6 top-6 font-label tabular text-white/70">{String(index + 1).padStart(2, "0")}</span>
        )}
        <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-ink/40 text-white backdrop-blur-md transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal">
          <Icon name="arrowUpRight" size={18} />
        </span>
        <span className="relative p-6 [transform:translateZ(30px)]">
          <span className="block font-display text-2xl text-white">{title}</span>
          <span className="mt-3 block text-[0.95rem] leading-relaxed text-muted">{summary}</span>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
            Find out more
            <Icon name="arrowRight" size={16} className="transition-transform duration-500 group-hover:translate-x-1" />
          </span>
        </span>
      </Link>
    </TiltCard>
  );
}

export function RelatedGuides({ slugs = featuredGuides, tone = "ink" }: { slugs?: string[]; tone?: "ink" | "night" }) {
  const list = slugs.map((s) => posts.find((p) => p.slug === s)).filter((p): p is (typeof posts)[number] => !!p);
  return (
    <Section tone={tone} aria-labelledby="guides-title" className="!py-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="guides-title" eyebrow="Practical buyer guides" title="Related security guides" size="md" />
          <ButtonLink href="/blogs/" variant="outline" size="sm" arrow>
            All Blog &amp; News
          </ButtonLink>
        </div>
        <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
          {list.map((p) => (
            <StaggerItem key={p.slug}>
              <PostCard post={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}

export function PostCard({ post, priority }: { post: (typeof posts)[number]; priority?: boolean }) {
  const ph = photos[post.cover];
  return (
    <Link href={`/${post.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-night-2 transition-colors hover:border-line-strong">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={ph.src}
          alt=""
          fill
          priority={priority}
          sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
          style={{ objectPosition: ph.focus }}
        />
        <span className="absolute inset-0 bg-gradient-to-t from-night-2/80 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-label text-[0.65rem] text-white backdrop-blur">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs text-faint">
          {formatDate(post.published)}
          {post.readMinutes ? ` · ${post.readMinutes} min read` : ""}
        </p>
        <h3 className="mt-3 text-lg font-bold leading-snug text-white transition-colors group-hover:text-steel-light">{post.title}</h3>
        {post.description && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{post.description}</p>}
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-white">
          Read guide <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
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
                <span className="block font-label text-faint">Need cover tonight? Call</span>
                <span className="block font-display text-3xl text-white transition-colors group-hover:text-signal">{contact.phone.display}</span>
              </span>
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted hover:text-white">
              <Icon name="whatsapp" size={18} className="text-whatsapp" /> Or message the control room on WhatsApp
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
          <div className="rounded-2xl border border-line-strong bg-night-2/85 p-6 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl md:p-8">
            <p className="font-label text-steel-light">Get a free quote</p>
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
export const coverageData = { coverageAreas, offices };
