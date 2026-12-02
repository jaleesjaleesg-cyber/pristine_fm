import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { photos, type PhotoKey } from "@/content/media";
import { contact } from "@/content/site";
import { Breadcrumbs, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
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
  return (
    <section className={cn("relative isolate overflow-hidden", compact ? "pb-16 md:pb-20" : "pb-16 md:pb-24")}>
      <HeroBackdrop photo={photos[image]} />
      <div className="wrap pt-[calc(var(--header-h)+40px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+56px)]">
        <Reveal y={10}>
          <Breadcrumbs items={crumbs} />
        </Reveal>
        <div className={cn("mt-10 grid gap-12", form && "lg:grid-cols-12 lg:items-start")}>
          <div className={cn(form ? "lg:col-span-7" : "max-w-4xl")}>
            {eyebrow && (
              <Reveal y={12} delay={0.05}>
                <Eyebrow>{eyebrow}</Eyebrow>
              </Reveal>
            )}
            <h1 className="mt-6 font-display text-[clamp(2.6rem,1.5rem+4.6vw,5.4rem)] text-balance text-white">
              <SplitWords text={title} immediate delay={0.1} />
            </h1>
            <Reveal delay={0.35} y={16}>
              <div className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted md:text-xl">{intro}</div>
            </Reveal>
            <Reveal delay={0.45} y={16} className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={primaryCta.href} size="lg" arrow>
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href={contact.phone.href} variant="outline" size="lg" icon="phone">
                {contact.phone.display}
              </ButtonLink>
            </Reveal>
            {chips && chips.length > 0 && (
              <Reveal delay={0.55} y={12} className="mt-10">
                <p className="font-label text-faint">Sites we deploy to</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {chips.map((c) => (
                    <li key={c}>
                      <a
                        href={chipsHref}
                        className="inline-flex rounded-full border border-line-strong bg-ink/40 px-3.5 py-1.5 text-sm text-muted backdrop-blur transition-colors hover:border-white/40 hover:text-white"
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
              <div id="hero-quote" className="rounded-2xl border border-line-strong bg-night-2/80 p-6 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl md:p-7">
                <h2 className="font-display text-2xl text-white">Get a free quote</h2>
                <p className="mt-1.5 text-sm text-muted">Name, number and site postcode. We will call you back.</p>
                <EnquiryForm variant="quick" service={formService} showShutdownDates={showShutdownDates} className="mt-5" id="hero-form" />
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
