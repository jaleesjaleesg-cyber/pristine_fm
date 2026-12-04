"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { SplitWords, Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

type Tone = "night" | "ink" | "surface" | "bone" | "paper";

const darkTones: Record<Tone, string> = {
  night: "bg-night text-text",
  ink: "bg-ink text-text",
  surface: "bg-night-2 text-text",
  bone: "bg-bone text-graphite",
  paper: "bg-paper text-graphite",
};

const minimalTones: Record<Tone, string> = {
  night: "bg-[var(--t-bg)] text-[var(--t-ink)]",
  ink: "bg-[var(--t-subtle)] text-[var(--t-ink)]",
  surface: "bg-[var(--t-subtle)] text-[var(--t-ink)]",
  bone: "bg-[var(--t-surface)] text-[var(--t-ink)]",
  paper: "bg-[var(--t-surface)] text-[var(--t-ink)]",
};

export function Section({
  children,
  tone = "night",
  className,
  id,
  /** Kept for API compatibility; the redesign no longer draws background grids. */
  grid: _grid,
  rule,
  ...rest
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
  grid?: boolean;
  /** Draw a hairline at the top edge of the section. */
  rule?: boolean;
  "aria-labelledby"?: string;
}) {
  void _grid;
  const { isMinimal } = useSiteTheme();
  const light = tone === "bone" || tone === "paper";
  return (
    <section
      id={id}
      data-tone={isMinimal ? (tone === "ink" ? "surface" : tone) : tone}
      className={cn(
        "relative py-20 md:py-28 lg:py-36",
        isMinimal ? minimalTones[tone] : darkTones[tone],
        isMinimal
          ? "border-t border-[var(--t-border)]"
          : rule && (light ? "border-t border-graphite/12" : "border-t border-line"),
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  );
}

/**
 * Section marker: a short hairline rule and a monospace label. `index`
 * is accepted for compatibility and shown as a quiet reference.
 */
export function Eyebrow({
  children,
  index,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  index?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const { isMinimal } = useSiteTheme();
  if (isMinimal) {
    return (
      <p className={cn("flex items-center gap-3 font-label text-[var(--t-faint)]", className)}>
        <span className="h-px w-6 shrink-0 bg-[var(--t-border-strong)]" aria-hidden="true" />
        <span>{children}</span>
        {index && <span className="tabular text-[var(--t-faint)] opacity-80">/{index}</span>}
      </p>
    );
  }
  return (
    <p className={cn("flex items-center gap-3 font-label", tone === "dark" ? "text-muted" : "text-graphite-muted", className)}>
      <span className="h-px w-6 shrink-0 bg-signal" aria-hidden="true" />
      <span>{children}</span>
      {index && <span className={cn("tabular", tone === "dark" ? "text-faint" : "text-graphite-muted/70")}>/{index}</span>}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  lede,
  tone = "dark",
  align = "left",
  as: As = "h2",
  className,
  id,
  size = "lg",
}: {
  eyebrow?: string;
  index?: string;
  title: string;
  lede?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
  size?: "md" | "lg" | "xl";
}) {
  const { isMinimal } = useSiteTheme();
  const darkSizes = {
    md: "text-[clamp(2rem,1.45rem+2.2vw,3.1rem)]",
    lg: "text-[clamp(2.5rem,1.6rem+3.6vw,4.75rem)]",
    xl: "text-[clamp(3rem,1.6rem+5.6vw,7rem)]",
  };
  const minimalSizes = {
    md: "text-[clamp(1.75rem,1.25rem+1.8vw,2.55rem)]",
    lg: "text-[clamp(2.1rem,1.35rem+2.6vw,3.45rem)]",
    xl: "text-[clamp(2.5rem,1.5rem+3.6vw,4.4rem)]",
  };

  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <Reveal y={10}>
          <Eyebrow index={index} tone={isMinimal ? "light" : tone} className={cn(align === "center" && "justify-center")}>
            {eyebrow}
          </Eyebrow>
        </Reveal>
      )}
      <As
        id={id}
        className={cn(
          "text-balance",
          isMinimal
            ? cn(
                "font-[family-name:var(--t-font-heading)] [font-weight:var(--t-heading-weight)] leading-[1.08] tracking-[-0.02em] text-[var(--t-ink)]",
                minimalSizes[size],
              )
            : cn("font-display", darkSizes[size], tone === "dark" ? "text-white" : "text-graphite"),
          eyebrow && (isMinimal ? "mt-5" : "mt-6"),
        )}
      >
        <SplitWords text={title} />
      </As>
      {lede && (
        <Reveal delay={0.12}>
          <div
            className={cn(
              "mt-6 max-w-2xl text-pretty text-lg leading-relaxed",
              align === "center" && "mx-auto",
              isMinimal ? "text-[var(--t-muted)]" : tone === "dark" ? "text-muted" : "text-graphite-muted",
            )}
          >
            {lede}
          </div>
        </Reveal>
      )}
    </div>
  );
}

export function Breadcrumbs({ items, tone = "dark" }: { items: { name: string; path: string }[]; tone?: "dark" | "light" }) {
  const { isMinimal } = useSiteTheme();
  const all = [{ name: "Home", path: "/" }, ...items];
  const dark = !isMinimal && tone === "dark";
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <nav aria-label="Breadcrumb">
        <ol
          className={cn(
            "flex flex-wrap items-center gap-2 font-label",
            isMinimal ? "text-[var(--t-faint)]" : dark ? "text-faint" : "text-graphite-muted",
          )}
        >
          {all.map((it, i) => (
            <li key={it.path} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i < all.length - 1 ? (
                <Link
                  href={it.path}
                  className={cn(
                    "transition-colors",
                    isMinimal ? "hover:text-[var(--t-ink)]" : dark ? "hover:text-white" : "hover:text-graphite",
                  )}
                >
                  {it.name}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  className={isMinimal ? "text-[var(--t-ink)]" : dark ? "text-muted" : "text-graphite"}
                >
                  {it.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
