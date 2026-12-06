"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { SplitWords, Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

type Tone = "night" | "ink" | "surface" | "bone" | "paper";

const darkTones: Record<Tone, string> = {
  night: "bg-night text-text",
  ink: "bg-ink text-text",
  surface: "bg-night-2 text-text",
  bone: "bg-bone text-graphite",
  paper: "bg-paper text-graphite",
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
  const light = tone === "bone" || tone === "paper";
  return (
    <section
      id={id}
      data-tone={tone}
      className={cn(
        "relative py-20 md:py-28 lg:py-36",
        darkTones[tone],
        rule && (light ? "border-t border-graphite/12" : "border-t border-line"),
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
  const darkSizes = {
    md: "text-[clamp(2rem,1.45rem+2.2vw,3.1rem)]",
    lg: "text-[clamp(2.5rem,1.6rem+3.6vw,4.75rem)]",
    xl: "text-[clamp(3rem,1.6rem+5.6vw,7rem)]",
  };

  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <Reveal y={10}>
          <Eyebrow index={index} tone={tone} className={cn(align === "center" && "justify-center")}>
            {eyebrow}
          </Eyebrow>
        </Reveal>
      )}
      <As
        id={id}
        className={cn(
          "text-balance",
          cn("font-display", darkSizes[size], tone === "dark" ? "text-white" : "text-graphite"),
          eyebrow && ("mt-6"),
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
              tone === "dark" ? "text-muted" : "text-graphite-muted",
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
  const all = [{ name: "Home", path: "/" }, ...items];
  const dark = tone === "dark";
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <nav aria-label="Breadcrumb">
        <ol
          className={cn(
            "flex flex-wrap items-center gap-2 font-label",
            dark ? "text-faint" : "text-graphite-muted",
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
                    dark ? "hover:text-white" : "hover:text-graphite",
                  )}
                >
                  {it.name}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  className={dark ? "text-muted" : "text-graphite"}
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
