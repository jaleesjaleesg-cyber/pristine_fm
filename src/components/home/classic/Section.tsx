import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { SplitWords, Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

type Tone = "night" | "ink" | "surface" | "bone";

const tones: Record<Tone, string> = {
  night: "bg-night text-text",
  ink: "bg-ink text-text",
  surface: "bg-night-2 text-text",
  bone: "bg-bone text-graphite",
};

export function Section({
  children,
  tone = "night",
  className,
  id,
  grid,
  ...rest
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
  grid?: boolean;
  "aria-labelledby"?: string;
}) {
  return (
    <section id={id} data-tone={tone} className={cn("relative py-20 md:py-28 lg:py-32", tones[tone], className)} {...rest}>
      {grid && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]",
            tone === "bone" ? "bg-grid-light" : "bg-grid",
          )}
        />
      )}
      <div className="relative">{children}</div>
    </section>
  );
}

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
    <p className={cn("flex items-center gap-3 font-label-classic", tone === "dark" ? "text-steel-light" : "text-steel", className)}>
      {index ? (
        <span className={cn("tabular", tone === "dark" ? "text-signal" : "text-signal")}>{index}</span>
      ) : (
        <span className="h-px w-8 bg-signal" aria-hidden="true" />
      )}
      <span>{children}</span>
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
  const sizes = {
    md: "text-[clamp(1.75rem,1.2rem+2vw,2.6rem)]",
    lg: "text-[clamp(2.1rem,1.3rem+3.2vw,3.9rem)]",
    xl: "text-[clamp(2.6rem,1.4rem+5vw,5.6rem)]",
  };
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <Reveal y={12}>
          <Eyebrow index={index} tone={tone} className={cn(align === "center" && "justify-center")}>
            {eyebrow}
          </Eyebrow>
        </Reveal>
      )}
      <As
        id={id}
        className={cn(
          "font-display-classic text-balance",
          sizes[size],
          eyebrow && "mt-5",
          tone === "dark" ? "text-white" : "text-graphite",
        )}
      >
        <SplitWords text={title} />
      </As>
      {lede && (
        <Reveal delay={0.15}>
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

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-faint">
          {all.map((it, i) => (
            <li key={it.path} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i < all.length - 1 ? (
                <Link href={it.path} className="transition-colors hover:text-white">
                  {it.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-muted">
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
