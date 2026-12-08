"use client";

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
  const ph = photos[image];

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden border-b border-line bg-ink",
        compact ? "pb-16 md:pb-20" : "pb-16 md:pb-24",
      )}
    >
      <HeroBackdrop photo={ph} />
      <div className="wrap pt-[calc(var(--header-h)+36px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+52px)]">
        <Reveal immediate y={8}>
          <Breadcrumbs items={crumbs} />
        </Reveal>
        <div className={cn("mt-12 grid gap-12", form && "lg:grid-cols-12 lg:items-start")}>
          <div className={cn(form ? "lg:col-span-7" : "max-w-4xl")}>
            {eyebrow && (
              <Reveal immediate y={10} delay={0.05}>
                <Eyebrow>{eyebrow}</Eyebrow>
              </Reveal>
            )}
            <h1 className="mt-6 font-display text-[clamp(3rem,1.6rem+5.4vw,7rem)] text-balance text-white">
              <SplitWords text={title} immediate delay={0.1} />
            </h1>
            <Reveal immediate delay={0.35} y={14}>
              <div className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted md:text-xl">{intro}</div>
            </Reveal>
            <Reveal immediate delay={0.45} y={14} className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={primaryCta.href} size="lg" arrow>
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href={contact.phone.href} variant="outline" size="lg" icon="phone">
                {contact.phone.display}
              </ButtonLink>
            </Reveal>
            {chips && chips.length > 0 && (
              <Reveal immediate delay={0.55} y={10} className="mt-12 border-t border-line pt-6">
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
            <Reveal immediate delay={0.3} className="lg:col-span-5">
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
