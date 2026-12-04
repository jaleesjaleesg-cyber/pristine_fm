"use client";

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
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ClipReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/media/ParallaxImage";
import { FaqAccordion } from "./FaqAccordion";
import { ProcessSteps } from "./ProcessSteps";
import { CoverageSection } from "./CoverageSection";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { QuoteCard } from "@/components/forms/QuoteCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { ChristmasShutdown } from "@/components/sections/ChristmasShutdown";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

/* ───────────────────────────── Trust strip ───────────────────────────── */

export function TrustBadges({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";

  if (isMinimal) {
    const cell = cn(
      "group flex h-full items-center gap-4 border border-[var(--t-border)] bg-[var(--t-surface)] px-5 py-4 transition-colors hover:border-[var(--t-border-strong)]",
      sharp ? "rounded-[2px]" : "rounded-lg",
    );
    const badgeBox = cn(
      "flex h-11 shrink-0 items-center justify-center border border-[var(--t-border)] bg-[var(--t-bg)]",
      sharp ? "rounded-[2px]" : "rounded",
    );
    const title = "block text-[0.9rem] font-semibold leading-snug text-[var(--t-ink)]";
    const sub = "mt-0.5 block font-label text-[0.62rem] text-[var(--t-faint)]";
    return (
      <ul className={cn("grid gap-3 sm:grid-cols-2 xl:grid-cols-4", className)}>
        <li>
          <a href={accreditations.sia.registerUrl} target="_blank" rel="noopener noreferrer" className={cell}>
            <span className={cn(badgeBox, "w-10 p-1")}>
              <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-8 w-auto" />
            </span>
            <span>
              <span className={title}>SIA Approved Contractor</span>
              <span className={sub}>Verify on the Home Office register ↗</span>
            </span>
          </a>
        </li>
        <li>
          <a href={accreditations.nasdu.certificateUrl} target="_blank" rel="noopener noreferrer" className={cell}>
            <span className={cn(badgeBox, "w-14 px-1")}>
              <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-auto w-full" />
            </span>
            <span>
              <span className={title}>NASDU member {accreditations.nasdu.membership}</span>
              <span className={sub}>Level 2 Award handlers · certificate ↗</span>
            </span>
          </a>
        </li>
        <li>
          <Link href="/get-a-quote/" className={cell}>
            <span className={cn(badgeBox, "w-11 text-[var(--t-ink)]")}>
              <Icon name="doc" size={19} />
            </span>
            <span>
              <span className={title}>Free site risk assessment check</span>
              <span className={sub}>We visit, then quote within 48 hours</span>
            </span>
          </Link>
        </li>
        <li>
          <div className={cell}>
            <span className={cn(badgeBox, "w-11 text-[var(--t-ink)]")}>
              <Icon name="shield" size={19} />
            </span>
            <span>
              <span className={title}>BS 7858 vetted, SIA licensed</span>
              <span className={sub}>Backed by a 24/7 UK control room</span>
            </span>
          </div>
        </li>
      </ul>
    );
  }

  const dark = tone === "dark";
  const cell = cn(
    "group flex h-full items-center gap-4 px-5 py-4 transition-colors",
    dark ? "bg-night hover:bg-night-2" : "bg-paper hover:bg-white",
  );
  const title = cn("block text-[0.92rem] font-semibold leading-snug", dark ? "text-white" : "text-graphite");
  const sub = cn("mt-0.5 block font-label text-[0.62rem]", dark ? "text-faint" : "text-graphite-muted");
  return (
    <ul
      className={cn(
        "grid gap-px border sm:grid-cols-2 xl:grid-cols-4",
        dark ? "border-line bg-line" : "border-graphite/12 bg-graphite/12",
        className,
      )}
    >
      <li>
        <a href={accreditations.sia.registerUrl} target="_blank" rel="noopener noreferrer" className={cell}>
          <span className="flex h-11 w-10 shrink-0 items-center justify-center bg-white p-1">
            <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-9 w-auto" />
          </span>
          <span>
            <span className={title}>SIA Approved Contractor</span>
            <span className={sub}>Verify on the Home Office register ↗</span>
          </span>
        </a>
      </li>
      <li>
        <a href={accreditations.nasdu.certificateUrl} target="_blank" rel="noopener noreferrer" className={cell}>
          <span className="flex h-11 w-14 shrink-0 items-center justify-center bg-white px-1">
            <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-auto w-full" />
          </span>
          <span>
            <span className={title}>NASDU member {accreditations.nasdu.membership}</span>
            <span className={sub}>Level 2 Award handlers · certificate ↗</span>
          </span>
        </a>
      </li>
      <li>
        <Link href="/get-a-quote/" className={cell}>
          <span
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center border",
              dark ? "border-line-strong text-signal" : "border-graphite/15 text-signal",
            )}
          >
            <Icon name="doc" size={20} />
          </span>
          <span>
            <span className={title}>Free site risk assessment check</span>
            <span className={sub}>We visit, then quote within 48 hours</span>
          </span>
        </Link>
      </li>
      <li>
        <div className={cell}>
          <span
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center border",
              dark ? "border-line-strong text-steel-light" : "border-graphite/15 text-steel",
            )}
          >
            <Icon name="shield" size={20} />
          </span>
          <span>
            <span className={title}>BS 7858 vetted, SIA licensed</span>
            <span className={sub}>Backed by a 24/7 UK control room</span>
          </span>
        </div>
      </li>
    </ul>
  );
}

/* ───────────────────────────── Pricing ───────────────────────────── */

function PriceCard({
  which,
  featured,
  isMinimal,
  sharp,
}: {
  which: "guard" | "dog";
  featured?: boolean;
  isMinimal: boolean;
  sharp: boolean;
}) {
  const p = pricing[which];

  if (isMinimal) {
    return (
      <div
        className={cn(
          "flex h-full flex-col border p-7 md:p-9",
          sharp ? "rounded-[2px]" : "rounded-lg",
          featured ? "border-[var(--t-ink)] bg-[var(--t-surface)]" : "border-[var(--t-border)] bg-[var(--t-bg)]",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-label text-[var(--t-faint)]">{p.subtitle}</p>
            <h3 className="mt-2 font-[family-name:var(--t-font-heading)] [font-weight:var(--t-heading-weight)] text-[1.6rem] leading-tight text-[var(--t-ink)]">
              {p.title}
            </h3>
          </div>
          <Icon name={which === "dog" ? "paw" : "users"} size={22} className="text-[var(--t-muted)]" />
        </div>
        <p className="mt-9 font-label text-[var(--t-faint)]">From</p>
        <p className="mt-1 flex items-baseline font-[family-name:var(--t-font-heading)] [font-weight:var(--t-heading-weight)] text-[clamp(3.2rem,2.4rem+2vw,4.4rem)] leading-none tabular text-[var(--t-ink)]">
          {p.from}
          <span className="ml-2 font-sans text-base font-medium tracking-normal text-[var(--t-muted)]">/hr</span>
        </p>
        <p className="mt-3 text-sm text-[var(--t-muted)]">{p.range}</p>
        <ul className="mt-7 space-y-3 border-t border-[var(--t-border)] pt-6 text-[0.95rem] text-[var(--t-muted)]">
          {p.features.map((f) => (
            <li key={f} className="flex gap-3">
              <Icon name="check" size={17} className="mt-0.5 shrink-0 text-[var(--t-accent)]" />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          <Link
            href={p.href}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--t-ink)] underline-offset-4 hover:underline"
          >
            {p.linkLabel} <Icon name="arrowRight" size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group relative flex h-full flex-col p-7 md:p-9",
        featured ? "bg-graphite text-white" : "bg-paper text-graphite",
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-signal transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
      />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={cn("font-label", featured ? "text-faint" : "text-graphite-muted")}>{p.subtitle}</p>
          <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
        </div>
        <Icon name={which === "dog" ? "paw" : "users"} size={24} className={featured ? "text-signal" : "text-steel"} />
      </div>
      <p className={cn("mt-10 font-label", featured ? "text-faint" : "text-graphite-muted")}>From</p>
      <p className="mt-1 flex items-start font-display text-[clamp(4rem,3rem+3vw,5.6rem)] leading-[0.85] tabular">
        {p.from}
        <span className={cn("ml-2 mt-2 font-sans text-base font-semibold tracking-normal", featured ? "text-muted" : "text-graphite-muted")}>
          /hr
        </span>
      </p>
      <p className={cn("mt-3 text-sm", featured ? "text-muted" : "text-graphite-muted")}>{p.range}</p>
      <ul className={cn("mt-8 space-y-3 border-t pt-6 text-[0.95rem]", featured ? "border-line" : "border-graphite/12")}>
        {p.features.map((f) => (
          <li key={f} className="flex gap-3">
            <Icon name="check" size={18} className="mt-0.5 shrink-0 text-signal" />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-9">
        <Link
          href={p.href}
          className={cn(
            "inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline",
            featured ? "text-white" : "text-graphite",
          )}
        >
          {p.linkLabel} <Icon name="arrowRight" size={18} />
        </Link>
      </div>
    </div>
  );
}

export function FreeCheckCard({ cta = "/get-a-quote/" }: { cta?: string }) {
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";

  if (isMinimal) {
    return (
      <div
        className={cn(
          "relative flex h-full flex-col border border-[var(--t-border-strong)] bg-[var(--t-subtle)] p-7 text-[var(--t-ink)] md:p-9",
          sharp ? "rounded-[2px]" : "rounded-lg",
        )}
      >
        <p className="font-label text-[var(--t-faint)]">Free · no obligation</p>
        <h3 className="mt-3 font-[family-name:var(--t-font-heading)] [font-weight:var(--t-heading-weight)] text-[1.95rem] leading-[1.1] tracking-[-0.02em] text-[var(--t-ink)]">
          {freeCheck.title}
        </h3>
        <p className="mt-4 text-[0.96rem] leading-relaxed text-[var(--t-muted)]">{freeCheck.body}</p>
        <ol className="mt-7 space-y-4 border-t border-[var(--t-border-strong)] pt-6">
          {freeCheck.steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[28px_1fr] gap-3">
              <span className="font-label tabular text-[var(--t-faint)]">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block font-semibold text-[var(--t-ink)]">{s.title}</span>
                <span className="block text-sm text-[var(--t-muted)]">{s.body}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-auto flex flex-wrap gap-2.5 pt-8">
          <ButtonLink href={cta} variant="primary" arrow>
            Book my free check
          </ButtonLink>
          <ButtonLink href={contact.phone.href} variant="outline" icon="phone">
            {contact.phone.display}
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col bg-cta p-7 text-white md:p-9">
      <p className="font-label text-white/75">Free · no obligation</p>
      <h3 className="mt-3 font-display text-[2.4rem] leading-[0.95]">{freeCheck.title}</h3>
      <p className="mt-4 text-white/85">{freeCheck.body}</p>
      <ol className="mt-7 space-y-4 border-t border-white/20 pt-6">
        {freeCheck.steps.map((s, i) => (
          <li key={s.title} className="grid grid-cols-[28px_1fr] gap-3">
            <span className="font-label tabular text-white/70">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="block font-semibold">{s.title}</span>
              <span className="block text-sm text-white/80">{s.body}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-auto flex flex-wrap gap-2 pt-9">
        <ButtonLink href={cta} variant="light" arrow>
          Book my free check
        </ButtonLink>
        <ButtonLink href={contact.phone.href} variant="outline" icon="phone" className="border-white/45 text-white hover:bg-white/10">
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
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";
  const order: ("guard" | "dog")[] = which === "both" ? (title.includes("Patrol") ? ["dog", "guard"] : ["guard", "dog"]) : [which];

  return (
    <Section tone="bone" aria-labelledby="pricing-title">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="pricing-title"
            tone="light"
            eyebrow="Transparent rates · no hidden fees"
            index={index}
            title={title}
            className="lg:col-span-7"
          />
          <Reveal className="lg:col-span-5">
            <p className={cn("text-lg leading-relaxed", isMinimal ? "text-[var(--t-muted)]" : "text-graphite-muted")}>
              {pricing.note}
            </p>
          </Reveal>
        </div>
        <Stagger
          className={cn(
            "mt-14 grid",
            isMinimal ? "gap-5" : "gap-px border border-graphite/12 bg-graphite/12",
            order.length === 2 ? "lg:grid-cols-3" : "lg:grid-cols-2",
          )}
        >
          {order.map((w, i) => (
            <StaggerItem key={w}>
              <PriceCard which={w} featured={i === 0} isMinimal={isMinimal} sharp={sharp} />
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
  return <ChristmasShutdown quoteHref={quoteHref} />;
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
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";

  if (isMinimal) {
    return (
      <Stagger
        className={cn(
          "grid gap-5",
          columns === 2 && "md:grid-cols-2",
          columns === 3 && "md:grid-cols-2 lg:grid-cols-3",
          columns === 4 && "md:grid-cols-2 lg:grid-cols-4",
        )}
      >
        {items.map((it, i) => (
          <StaggerItem
            key={it.title}
            className={cn(
              "relative border border-[var(--t-border)] bg-[var(--t-surface)] p-7 md:p-8",
              sharp ? "rounded-[2px]" : "rounded-lg",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-label tabular text-[var(--t-faint)]">{String(i + 1).padStart(2, "0")}</span>
              {icons?.[i] && <Icon name={icons[i]} size={20} className="text-[var(--t-muted)]" />}
            </div>
            <h3 className="mt-7 text-[1.18rem] font-semibold leading-snug text-[var(--t-ink)]">{it.title}</h3>
            <p className="mt-3 text-[0.96rem] leading-relaxed text-[var(--t-muted)]">{it.body}</p>
          </StaggerItem>
        ))}
      </Stagger>
    );
  }

  const dark = tone === "dark";
  return (
    <Stagger
      className={cn(
        "grid gap-px border",
        dark ? "border-line bg-line" : "border-graphite/12 bg-graphite/12",
        columns === 2 && "md:grid-cols-2",
        columns === 3 && "md:grid-cols-2 lg:grid-cols-3",
        columns === 4 && "md:grid-cols-2 lg:grid-cols-4",
      )}
    >
      {items.map((it, i) => (
        <StaggerItem key={it.title} className={cn("group relative p-7 md:p-9", dark ? "bg-night" : "bg-bone")}>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-signal transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
          />
          <div className="flex items-center justify-between">
            <span className={cn("font-label tabular", dark ? "text-faint" : "text-graphite-muted")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            {icons?.[i] && <Icon name={icons[i]} size={22} className={dark ? "text-steel-light" : "text-steel"} />}
          </div>
          <h3 className={cn("mt-10 text-[1.3rem] font-bold leading-snug", dark ? "text-white" : "text-graphite")}>{it.title}</h3>
          <p className={cn("mt-3 leading-relaxed", dark ? "text-muted" : "text-graphite-muted")}>{it.body}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function ChipList({ items, tone = "dark" }: { items: readonly string[]; tone?: "dark" | "light" }) {
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((w) => (
        <li
          key={w}
          className={cn(
            "border px-3.5 py-2 text-sm",
            isMinimal
              ? cn(
                  "border-[var(--t-border)] bg-[var(--t-surface)] text-[var(--t-muted)]",
                  sharp ? "rounded-[2px]" : "rounded-md",
                )
              : tone === "dark"
                ? "border-line-strong text-muted"
                : "border-graphite/15 text-graphite",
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
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";
  const ph = photos[image];

  return (
    <Section tone="ink" aria-labelledby="when-title">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="when-title" eyebrow="Common requests" title="When clients call us" lede={intro} />
            <ClipReveal
              className={cn(
                "relative mt-10 hidden aspect-[4/5] overflow-hidden lg:block",
                isMinimal && cn("border border-[var(--t-border)]", sharp ? "rounded-[2px]" : "rounded-lg"),
              )}
            >
              <Image
                src={ph.src}
                alt={ph.alt}
                fill
                sizes="40vw"
                className={cn("object-cover", !isMinimal && "photo-grade")}
                style={{ objectPosition: ph.focus }}
              />
            </ClipReveal>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Stagger as="ul" className={cn("border-t", isMinimal ? "border-[var(--t-border)]" : "border-line")}>
            {items.map((it) => (
              <StaggerItem
                as="li"
                key={it.title}
                className={cn(
                  "group grid gap-3 border-b py-7 md:grid-cols-[1fr_1.1fr] md:gap-10",
                  isMinimal ? "border-[var(--t-border)]" : "border-line",
                )}
              >
                <h3
                  className={cn(
                    "flex items-start gap-3 text-lg leading-snug",
                    isMinimal ? "font-semibold text-[var(--t-ink)]" : "font-bold text-white",
                  )}
                >
                  <Icon
                    name="alert"
                    size={18}
                    className={cn("mt-1 shrink-0", isMinimal ? "text-[var(--t-muted)]" : "text-signal")}
                  />
                  {it.title}
                </h3>
                <p className={cn("leading-relaxed", isMinimal ? "text-[var(--t-muted)]" : "text-muted")}>{it.body}</p>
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
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";

  if (isMinimal) {
    return (
      <Section tone="night" rule aria-labelledby="compare-title">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              id="compare-title"
              eyebrow="Procurement due diligence"
              title="Compare before you procure"
              className="lg:col-span-7"
            />
            <Reveal className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-[var(--t-muted)]">
                Many security brokers win contracts on a headline rate and then cut corners on vetting, supervision and kit.
                Compare how our standards protect your site and your audit trail.
              </p>
            </Reveal>
          </div>
          <div
            className={cn(
              "mt-14 overflow-hidden border border-[var(--t-border)] bg-[var(--t-surface)]",
              sharp ? "rounded-[2px]" : "rounded-lg",
            )}
          >
            <div className="hidden grid-cols-[1fr_1.4fr_1.4fr] border-b border-[var(--t-border)] bg-[var(--t-subtle)] px-6 font-label md:grid">
              <div className="py-4 text-[var(--t-faint)]">Criteria</div>
              <div className="flex items-center gap-2 py-4 pl-8 text-[var(--t-ink)]">Pristine FM standard</div>
              <div className="py-4 pl-8 text-[var(--t-faint)]">Low-cost agency or broker</div>
            </div>
            <Stagger>
              {compareRows.map((r) => (
                <StaggerItem
                  key={r.criterion}
                  className="grid border-b border-[var(--t-border)] px-6 last:border-b-0 md:grid-cols-[1fr_1.4fr_1.4fr]"
                >
                  <div className="pb-2 pt-7 font-[family-name:var(--t-font-heading)] [font-weight:var(--t-heading-weight)] text-xl text-[var(--t-ink)] md:py-7 md:pr-6">
                    {r.criterion}
                  </div>
                  <div className="flex gap-3.5 py-4 md:py-7 md:pl-8">
                    <span
                      data-surface="dark"
                      className={cn(
                        "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[var(--t-cta)] text-[var(--t-cta-text)]",
                        sharp ? "rounded-[2px]" : "rounded",
                      )}
                    >
                      <Icon name="check" size={14} strokeWidth={2.5} />
                    </span>
                    <span>
                      <span className="block font-semibold text-[var(--t-ink)]">{r.ours.title}</span>
                      <span className="mt-1 block text-[0.94rem] leading-relaxed text-[var(--t-muted)]">{r.ours.body}</span>
                    </span>
                  </div>
                  <div className="flex gap-3.5 pb-7 pt-2 md:py-7 md:pl-8">
                    <span
                      className={cn(
                        "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-[var(--t-border-strong)] text-[var(--t-faint)]",
                        sharp ? "rounded-[2px]" : "rounded",
                      )}
                    >
                      <Icon name="close" size={12} strokeWidth={2.5} />
                    </span>
                    <span>
                      <span className="block font-semibold text-[var(--t-muted)]">{r.theirs.title}</span>
                      <span className="mt-1 block text-[0.94rem] leading-relaxed text-[var(--t-faint)]">{r.theirs.body}</span>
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

  return (
    <Section tone="night" rule aria-labelledby="compare-title">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="compare-title"
            eyebrow="Procurement due diligence"
            title="Compare before you procure"
            className="lg:col-span-7"
          />
          <Reveal className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-muted">
              Many security brokers win contracts on a headline rate and then cut corners on vetting, supervision and kit.
              Compare how our standards protect your site and your audit trail.
            </p>
          </Reveal>
        </div>
        <div className="mt-16 border-t border-line-strong">
          <div className="hidden grid-cols-[1fr_1.4fr_1.4fr] border-b border-line font-label md:grid">
            <div className="py-4 text-faint">Criteria</div>
            <div className="flex items-center gap-2 py-4 pl-8 text-white">
              <Image src="/brand/shield.png" alt="" width={240} height={280} className="h-4 w-auto" /> Pristine FM standard
            </div>
            <div className="py-4 pl-8 text-faint">Low-cost agency or broker</div>
          </div>
          <Stagger>
            {compareRows.map((r) => (
              <StaggerItem key={r.criterion} className="grid border-b border-line md:grid-cols-[1fr_1.4fr_1.4fr]">
                <div className="pb-2 pt-7 font-display text-2xl text-white md:py-8 md:pr-6">{r.criterion}</div>
                <div className="flex gap-4 py-4 md:py-8 md:pl-8">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-cta text-white">
                    <Icon name="check" size={14} strokeWidth={2.5} />
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{r.ours.title}</span>
                    <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{r.ours.body}</span>
                  </span>
                </div>
                <div className="flex gap-4 pb-7 pt-2 md:py-8 md:pl-8">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-line-strong text-faint">
                    <Icon name="close" size={12} strokeWidth={2.5} />
                  </span>
                  <span>
                    <span className="block font-semibold text-muted">{r.theirs.title}</span>
                    <span className="mt-1 block text-[0.95rem] leading-relaxed text-faint">{r.theirs.body}</span>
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
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";

  return (
    <Section tone="bone" aria-labelledby="welfare-title">
      <div className="wrap grid gap-16 lg:grid-cols-12 lg:items-center">
        <div className="relative lg:col-span-5">
          <ClipReveal
            className={cn(
              "relative aspect-[4/5] overflow-hidden",
              isMinimal && cn("border border-[var(--t-border)]", sharp ? "rounded-[2px]" : "rounded-lg"),
            )}
          >
            <Image
              src={photos.kennels.src}
              alt={photos.kennels.alt}
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className={cn("object-cover", !isMinimal && "photo-grade")}
              style={{ objectPosition: photos.kennels.focus }}
            />
          </ClipReveal>
          <Reveal delay={0.3} className="absolute -bottom-8 -right-3 w-[42%] md:-right-8">
            <div
              className={cn(
                isMinimal
                  ? cn(
                      "overflow-hidden border-4 border-[var(--t-surface)] ring-1 ring-[var(--t-border)]",
                      sharp ? "rounded-[2px]" : "rounded-lg",
                    )
                  : "border-[6px] border-bone shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)]",
              )}
            >
              <Image
                src={photos.handlerNightBond.src}
                alt={photos.handlerNightBond.alt}
                width={photos.handlerNightBond.width}
                height={photos.handlerNightBond.height}
                sizes="20vw"
                className={cn("aspect-[3/4] object-cover", !isMinimal && "photo-grade")}
              />
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading id="welfare-title" tone="light" eyebrow="Responsible K9 operations" title={title} lede={intro} />
          <Stagger
            className={cn(
              "mt-12 grid sm:grid-cols-2",
              isMinimal ? "gap-4" : "gap-px border border-graphite/12 bg-graphite/12",
            )}
          >
            {welfarePoints.map((w) => (
              <StaggerItem
                key={w.title}
                className={cn(
                  "p-6",
                  isMinimal
                    ? cn("border border-[var(--t-border)] bg-[var(--t-bg)]", sharp ? "rounded-[2px]" : "rounded-lg")
                    : "bg-bone",
                )}
              >
                <span className={cn("block h-px w-8", isMinimal ? "bg-[var(--t-accent)]" : "bg-signal")} />
                <h3 className={cn("mt-5 text-lg font-bold", isMinimal ? "text-[var(--t-ink)]" : "text-graphite")}>{w.title}</h3>
                <p className={cn("mt-2 text-[0.96rem] leading-relaxed", isMinimal ? "text-[var(--t-muted)]" : "text-graphite-muted")}>
                  {w.body}
                </p>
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
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";
  const ph = photos.handlerStreet;

  if (isMinimal) {
    return (
      <section aria-labelledby="upsell-title" className="relative border-t border-[var(--t-border)] bg-[var(--t-bg)] py-20 text-[var(--t-ink)] md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
          <ClipReveal
            className={cn(
              "relative aspect-[4/3] overflow-hidden border border-[var(--t-border)] lg:col-span-6 lg:aspect-[5/4]",
              sharp ? "rounded-[2px]" : "rounded-lg",
            )}
            from="left"
          >
            <Image src={ph.src} alt={ph.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: ph.focus }} />
          </ClipReveal>
          <div className="lg:col-span-6 lg:pl-6">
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
                  <p className="mt-4">
                    Dog teams can work on their own or alongside your officers, under the same account manager and control room.
                  </p>
                </>
              }
            />
            <Reveal className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/k9-security/" variant="primary" arrow>
                K9 security
              </ButtonLink>
              <ButtonLink href="/patrol-dogs/" variant="outline" arrow>
                Patrol dogs from {pricing.dog.from}/hr
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="upsell-title" className="relative overflow-hidden bg-ink">
      <div className="grid lg:grid-cols-2">
        <ClipReveal className="relative min-h-[420px] overflow-hidden lg:min-h-[640px]" from="left">
          <Image src={ph.src} alt={ph.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="photo-grade object-cover" style={{ objectPosition: ph.focus }} />
        </ClipReveal>
        <div className="flex flex-col justify-center px-[var(--gutter)] py-16 lg:py-24 lg:pl-20">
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
          <Reveal className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/k9-security/" variant="outline" arrow>
              K9 security
            </ButtonLink>
            <ButtonLink href="/patrol-dogs/" variant="ghost" arrow>
              Patrol dogs from {pricing.dog.from}/hr
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── Control room ───────────────────────────── */

export function ControlRoomBlock() {
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";

  return (
    <Section tone="ink" aria-labelledby="control-title">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:items-center">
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
          <Reveal className="mt-9">
            <ButtonLink href={contact.phone.href} icon="phone">
              Call {contact.phone.display}
            </ButtonLink>
          </Reveal>
        </div>
        <Reveal>
          <div
            className={cn(
              "border p-6 font-mono text-[0.82rem] leading-relaxed md:p-8",
              isMinimal
                ? cn("border-[var(--t-border)] bg-[var(--t-surface)]", sharp ? "rounded-[2px]" : "rounded-lg")
                : "border-line bg-night",
            )}
            aria-label="How shift activity is recorded"
          >
            <p
              className={cn(
                "flex items-center justify-between border-b pb-4 font-label",
                isMinimal ? "border-[var(--t-border)] text-[var(--t-faint)]" : "border-line text-faint",
              )}
            >
              <span>Shift record</span>
              <span className={cn("flex items-center gap-2", isMinimal ? "text-[var(--t-ink)]" : "text-white")}>
                <span className={cn("h-1.5 w-1.5 rounded-full", isMinimal ? "bg-[var(--t-accent)]" : "bg-signal")} /> 24/7
              </span>
            </p>
            <ul className={cn("divide-y", isMinimal ? "divide-[var(--t-border)]" : "divide-line")}>
              {[
                ["Patrol", "Every area patrolled on an agreed route and timetable"],
                ["Check", "Escape routes, fire doors, extinguishers and call points"],
                ["Log", "Time-stamped records for your fire risk assessment and insurer"],
                ["Alarm", "Raise the alarm, call the fire service and help people out"],
                ["Support", "Control room on hand around the clock, every shift"],
              ].map(([k, v]) => (
                <li key={k} className="grid grid-cols-[96px_1fr] gap-4 py-3.5">
                  <span
                    className={cn(
                      "uppercase tracking-[0.08em]",
                      isMinimal ? "font-semibold text-[var(--t-ink)]" : "text-signal",
                    )}
                  >
                    {k}
                  </span>
                  <span className={isMinimal ? "text-[var(--t-muted)]" : "text-muted"}>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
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
  const { isMinimal } = useSiteTheme();
  const light = tone === "bone" || isMinimal;

  return (
    <Section tone={tone} aria-labelledby="process-title">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="process-title" tone={light ? "light" : "dark"} eyebrow={eyebrow} title={title} />
            <Reveal delay={0.15} className="mt-10 hidden lg:block">
              <ParallaxImage photo={photos[image]} className="aspect-[5/4]" sizes="40vw" />
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-4">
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
  const { isMinimal } = useSiteTheme();
  const light = tone === "bone" || isMinimal;

  return (
    <Section tone={tone} aria-labelledby="faq-title">
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="faq-title" tone={light ? "light" : "dark"} eyebrow="Questions" title={title} size="md" />
            <Reveal delay={0.1}>
              <p
                className={cn(
                  "mt-6 leading-relaxed",
                  isMinimal ? "text-[var(--t-muted)]" : light ? "text-graphite-muted" : "text-muted",
                )}
              >
                Anything else? Call the control room on{" "}
                <a
                  href={contact.phone.href}
                  className={cn(
                    "font-semibold underline underline-offset-4",
                    isMinimal ? "text-[var(--t-ink)]" : light ? "text-graphite" : "text-white",
                  )}
                >
                  {contact.phone.display}
                </a>
                , day or night.
              </p>
            </Reveal>
          </div>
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
    <Section tone="night" rule aria-labelledby="related-title" className="!py-20 md:!py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="related-title" eyebrow="Explore" title={title} size="md" />
          <ButtonLink href="/services/" variant="outline" size="sm" arrow>
            All services
          </ButtonLink>
        </div>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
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
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";
  const ph = photos[image];

  if (isMinimal) {
    return (
      <Link
        href={href}
        className={cn(
          "group flex h-full flex-col overflow-hidden border border-[var(--t-border)] bg-[var(--t-surface)] transition-colors hover:[border-color:color-mix(in_srgb,var(--t-ink)_40%,transparent)]",
          sharp ? "rounded-[2px]" : "rounded-lg",
          className,
        )}
      >
        <span className="relative block aspect-[16/10] overflow-hidden bg-[var(--t-subtle)]">
          <Image
            src={ph.src}
            alt=""
            fill
            sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
            style={{ objectPosition: ph.focus }}
          />
        </span>
        <span className="flex flex-1 flex-col p-6">
          {index !== undefined && (
            <span className="font-label tabular text-[var(--t-faint)]">{String(index + 1).padStart(2, "0")}</span>
          )}
          <span
            className={cn(
              "block font-[family-name:var(--t-font-heading)] [font-weight:var(--t-heading-weight)] text-[1.5rem] leading-snug text-[var(--t-ink)]",
              index !== undefined && "mt-2",
            )}
          >
            {title}
          </span>
          <span className="mt-2.5 block text-[0.94rem] leading-relaxed text-[var(--t-muted)]">{summary}</span>
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[var(--t-ink)]">
            Find out more
            <Icon name="arrowRight" size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col border border-line bg-night-2 transition-colors hover:border-line-strong",
        className,
      )}
    >
      <span className="relative block aspect-[4/3] overflow-hidden">
        <Image
          src={ph.src}
          alt=""
          fill
          sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
          className="photo-grade photo-grade-hover object-cover group-hover:scale-[1.05]"
          style={{ objectPosition: ph.focus }}
        />
        {index !== undefined && (
          <span className="absolute left-4 top-4 bg-ink/80 px-2 py-1 font-label tabular text-white">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </span>
      <span className="relative flex flex-1 flex-col p-6 md:p-7">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-signal transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
        />
        <span className="block font-display text-[2rem] text-white">{title}</span>
        <span className="mt-3 block text-[0.95rem] leading-relaxed text-muted">{summary}</span>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-white">
          Find out more
          <Icon name="arrowRight" size={16} className="text-signal transition-transform duration-500 group-hover:translate-x-1" />
        </span>
      </span>
    </Link>
  );
}

export function RelatedGuides({ slugs = featuredGuides, tone = "ink" }: { slugs?: string[]; tone?: "ink" | "night" }) {
  const safeSlugs = slugs.filter((s) => s !== "drug-detection-dogs-events");
  const list = safeSlugs
    .map((s) => posts.find((p) => p.slug === s))
    .filter((p): p is (typeof posts)[number] => !!p);
  return (
    <Section tone={tone} aria-labelledby="guides-title" className="!py-20 md:!py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="guides-title" eyebrow="Practical buyer guides" title="Related security guides" size="md" />
          <ButtonLink href="/blogs/" variant="outline" size="sm" arrow>
            All Blog &amp; News
          </ButtonLink>
        </div>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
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
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";
  const ph = photos[post.cover];

  if (isMinimal) {
    return (
      <Link
        href={`/${post.slug}/`}
        className={cn(
          "group flex h-full flex-col overflow-hidden border border-[var(--t-border)] bg-[var(--t-surface)] transition-colors hover:[border-color:color-mix(in_srgb,var(--t-ink)_40%,transparent)]",
          sharp ? "rounded-[2px]" : "rounded-lg",
        )}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[var(--t-subtle)]">
          <Image
            src={ph.src}
            alt=""
            fill
            preload={priority}
            sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
            style={{ objectPosition: ph.focus }}
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="font-label text-[0.66rem] text-[var(--t-faint)]">
            {post.category} · {formatDate(post.published)}
            {post.readMinutes ? ` · ${post.readMinutes} min read` : ""}
          </p>
          <h3 className="mt-3 font-[family-name:var(--t-font-heading)] [font-weight:var(--t-heading-weight)] text-[1.32rem] leading-snug text-[var(--t-ink)] transition-colors group-hover:text-[var(--t-muted)]">
            {post.title}
          </h3>
          {post.description && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--t-muted)]">{post.description}</p>}
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[var(--t-ink)]">
            Read guide <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/${post.slug}/`} className="group flex h-full flex-col border border-line bg-night-2 transition-colors hover:border-line-strong">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={ph.src}
          alt=""
          fill
          preload={priority}
          sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
          className="photo-grade photo-grade-hover object-cover group-hover:scale-105"
          style={{ objectPosition: ph.focus }}
        />
        <span className="absolute left-4 top-4 bg-ink/85 px-2.5 py-1 font-label text-[0.62rem] text-white">{post.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-label text-faint">
          {formatDate(post.published)}
          {post.readMinutes ? ` · ${post.readMinutes} min read` : ""}
        </p>
        <h3 className="mt-3 text-lg font-bold leading-snug text-white transition-colors group-hover:text-steel-light">{post.title}</h3>
        {post.description && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{post.description}</p>}
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-white">
          Read guide <Icon name="arrowRight" size={16} className="text-signal transition-transform group-hover:translate-x-1" />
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
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";
  const ph = photos[image];

  if (isMinimal) {
    return (
      <section
        id={id}
        aria-labelledby={`${id}-title`}
        className="relative border-t border-[var(--t-border)] bg-[var(--t-bg)] py-20 text-[var(--t-ink)] md:py-28"
      >
        <div className="wrap">
          <div
            className={cn(
              "grid gap-12 border border-[var(--t-border)] bg-[var(--t-surface)] p-7 sm:p-10 lg:grid-cols-12 lg:items-start lg:p-14",
              sharp ? "rounded-[2px]" : "rounded-lg",
            )}
          >
            <div className="lg:col-span-6">
              <SectionHeading
                id={`${id}-title`}
                eyebrow="Free site risk assessment check"
                title={title}
                size="lg"
                lede="Leave your name, number and site postcode. We will call you back, book your free site risk assessment check and send a tailored quote within 48 hours."
              />
              <Reveal delay={0.12}>
                <ol className="mt-9 grid gap-3 sm:grid-cols-2">
                  {processSteps.map((s, i) => (
                    <li
                      key={s.title}
                      className={cn(
                        "border border-[var(--t-border)] bg-[var(--t-bg)] p-5",
                        sharp ? "rounded-[2px]" : "rounded-md",
                      )}
                    >
                      <span className="font-label tabular text-[var(--t-faint)]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="mt-2 block font-semibold text-[var(--t-ink)]">{s.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-[var(--t-muted)]">{s.body}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
              <Reveal delay={0.18} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[var(--t-border)] pt-7">
                <a href={contact.phone.href} className="group">
                  <span className="block font-label text-[var(--t-faint)]">Need cover tonight? Call</span>
                  <span className="mt-1 block font-[family-name:var(--t-font-heading)] [font-weight:var(--t-heading-weight)] text-[2.2rem] leading-none tabular text-[var(--t-ink)] transition-colors group-hover:text-[var(--t-muted)]">
                    {contact.phone.display}
                  </span>
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--t-muted)] transition-colors hover:text-[var(--t-ink)]"
                >
                  <Icon name="whatsapp" size={18} className="text-[#15803d]" /> Or message the control room on WhatsApp
                </a>
              </Reveal>
            </div>
            <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
              <QuoteCard>
                <EnquiryForm
                  variant="quick"
                  service={service}
                  showShutdownDates={showShutdownDates}
                  className="mt-6"
                  id={`${id}-form`}
                />
              </QuoteCard>
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative isolate overflow-hidden bg-ink py-20 md:py-28 lg:py-36">
      <div className="absolute inset-y-0 left-0 -z-10 hidden w-[42%] lg:block">
        <Image src={ph.src} alt="" fill sizes="42vw" className="photo-grade object-cover opacity-45" style={{ objectPosition: ph.focus }} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-ink/70 to-ink" />
      </div>
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <SectionHeading
            id={`${id}-title`}
            eyebrow="Free site risk assessment check"
            title={title}
            size="lg"
            lede="Leave your name, number and site postcode. We will call you back, book your free site risk assessment check and send a tailored quote within 48 hours."
          />
          <Reveal delay={0.15}>
            <ol className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
              {processSteps.map((s, i) => (
                <li key={s.title} className="bg-ink/90 p-5">
                  <span className="font-label tabular text-signal">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-2 block font-semibold text-white">{s.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{s.body}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={contact.phone.href} className="group">
              <span className="block font-label text-faint">Need cover tonight? Call</span>
              <span className="mt-1 block font-display text-[2.6rem] leading-none tabular text-white transition-colors group-hover:text-signal-hover">
                {contact.phone.display}
              </span>
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted hover:text-white">
              <Icon name="whatsapp" size={18} className="text-whatsapp" /> Or message the control room on WhatsApp
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
          <QuoteCard>
            <EnquiryForm variant="quick" service={service} showShutdownDates={showShutdownDates} className="mt-7" id={`${id}-form`} />
          </QuoteCard>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────────── Coverage ───────────────────────────── */

export { CoverageSection };
export const coverageData = { coverageAreas, offices };
