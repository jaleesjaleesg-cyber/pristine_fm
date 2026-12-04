"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { photos, type PhotoKey } from "@/content/media";
import { contact } from "@/content/site";
import { Breadcrumbs, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { QuoteCard } from "@/components/forms/QuoteCard";
import { HeroBackdrop } from "./HeroBackdrop";
import type { serviceOptions } from "@/content/site";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

type Props = {
  title: string;
  eyebrow?: string;
  intro: ReactNode;
  image: PhotoKey;
  crumbs: { name: string; path: string }[];
  chips?: string[];
  chipsHref?: string;
  /** Show the quick quote form beside the heading. */
  form?: boolean;
  formService?: (typeof serviceOptions)[number];
  showShutdownDates?: boolean;
  primaryCta?: { label: string; href: string };
  children?: ReactNode;
  compact?: boolean;
};

export function PageHero({
  title,
  eyebrow,
  intro,
  image,
  crumbs,
  chips,
  chipsHref = "#where-we-deploy",
  form,
  formService,
  showShutdownDates,
  primaryCta = { label: "Get a quote", href: "#quote" },
  children,
  compact,
}: Props) {
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";
  const ph = photos[image];

  if (isMinimal) {
    return (
      <section
        className={cn(
          "relative overflow-hidden border-b border-[var(--t-border)] bg-[var(--t-bg)] text-[var(--t-ink)]",
          compact ? "pb-14 md:pb-18" : "pb-16 md:pb-20",
        )}
      >
        <div className="wrap pt-[calc(var(--header-h)+32px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+48px)]">
          <Reveal y={6}>
            <Breadcrumbs items={crumbs} tone="light" />
          </Reveal>
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              {eyebrow && (
                <Reveal y={8} delay={0.04}>
                  <Eyebrow tone="light">{eyebrow}</Eyebrow>
                </Reveal>
              )}
              <h1 className="mt-5 font-[family-name:var(--t-font-heading)] [font-weight:var(--t-heading-weight)] text-[clamp(2.4rem,1.4rem+3.6vw,4.4rem)] leading-[1.06] tracking-[-0.025em] text-balance text-[var(--t-ink)]">
                <SplitWords text={title} immediate delay={0.06} />
              </h1>
              <Reveal delay={0.22} y={10}>
                <div className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-[var(--t-muted)] md:text-[1.12rem]">
                  {intro}
                </div>
              </Reveal>
              <Reveal delay={0.28} y={10} className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={primaryCta.href} size="lg" arrow>
                  {primaryCta.label}
                </ButtonLink>
                <ButtonLink href={contact.phone.href} variant="outline" size="lg" icon="phone">
                  {contact.phone.display}
                </ButtonLink>
              </Reveal>
              {chips && chips.length > 0 && (
                <Reveal delay={0.34} y={8} className="mt-10 border-t border-[var(--t-border)] pt-6">
                  <p className="font-label text-[var(--t-faint)]">Sites we deploy to</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {chips.map((c) => (
                      <li key={c}>
                        <a
                          href={chipsHref}
                          className={cn(
                            "inline-flex border border-[var(--t-border)] bg-[var(--t-surface)] px-3 py-1.5 text-sm text-[var(--t-muted)] transition-colors hover:border-[var(--t-ink)] hover:text-[var(--t-ink)]",
                            sharp ? "rounded-[2px]" : "rounded-md",
                          )}
                        >
                          {c}
                        </a>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
              {children}
            </div>

            {form ? (
              <Reveal delay={0.2} className="lg:col-span-5">
                <QuoteCard as="h2" id="hero-quote">
                  <EnquiryForm
                    variant="quick"
                    service={formService}
                    showShutdownDates={showShutdownDates}
                    className="mt-6"
                    id="hero-form"
                  />
                </QuoteCard>
              </Reveal>
            ) : (
              <Reveal delay={0.18} className="hidden lg:col-span-5 lg:block lg:pt-4">
                <div
                  className={cn(
                    "relative aspect-[16/10] overflow-hidden border border-[var(--t-border)] bg-[var(--t-subtle)]",
                    sharp ? "rounded-[2px]" : "rounded-lg",
                  )}
                >
                  <Image
                    src={ph.src}
                    alt={ph.alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: ph.focus }}
                  />
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden border-b border-line bg-ink",
        compact ? "pb-16 md:pb-20" : "pb-16 md:pb-24",
      )}
    >
      <HeroBackdrop photo={ph} />
      <div className="wrap pt-[calc(var(--header-h)+36px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+52px)]">
        <Reveal y={8}>
          <Breadcrumbs items={crumbs} />
        </Reveal>
        <div className={cn("mt-12 grid gap-12", form && "lg:grid-cols-12 lg:items-start")}>
          <div className={cn(form ? "lg:col-span-7" : "max-w-4xl")}>
            {eyebrow && (
              <Reveal y={10} delay={0.05}>
                <Eyebrow>{eyebrow}</Eyebrow>
              </Reveal>
            )}
            <h1 className="mt-6 font-display text-[clamp(3rem,1.6rem+5.4vw,7rem)] text-balance text-white">
              <SplitWords text={title} immediate delay={0.1} />
            </h1>
            <Reveal delay={0.35} y={14}>
              <div className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted md:text-xl">{intro}</div>
            </Reveal>
            <Reveal delay={0.45} y={14} className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={primaryCta.href} size="lg" arrow>
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href={contact.phone.href} variant="outline" size="lg" icon="phone">
                {contact.phone.display}
              </ButtonLink>
            </Reveal>
            {chips && chips.length > 0 && (
              <Reveal delay={0.55} y={10} className="mt-12 border-t border-line pt-6">
                <p className="font-label text-faint">Sites we deploy to</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {chips.map((c) => (
                    <li key={c}>
                      <a
                        href={chipsHref}
                        className="inline-flex border border-line-strong bg-ink/50 px-3 py-1.5 text-sm text-muted transition-colors hover:border-white/50 hover:text-white"
                      >
                        {c}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            {children}
          </div>
          {form && (
            <Reveal delay={0.3} className="lg:col-span-5">
              <QuoteCard as="h2" id="hero-quote">
                <EnquiryForm
                  variant="quick"
                  service={formService}
                  showShutdownDates={showShutdownDates}
                  className="mt-7"
                  id="hero-form"
                />
              </QuoteCard>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
