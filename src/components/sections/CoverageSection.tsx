"use client";

import Link from "next/link";
import { useState } from "react";
import { coverageAreas, offices } from "@/content/site";
import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { CoverageMap } from "@/components/sections/CoverageMap";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

export function CoverageSection({ index }: { index?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";

  return (
    <section
      aria-labelledby="coverage-title"
      className={cn(
        "relative overflow-hidden border-t py-20 md:py-28 lg:py-36",
        isMinimal ? "border-[var(--t-border)] bg-[var(--t-bg)] text-[var(--t-ink)]" : "border-line bg-night text-text",
      )}
    >
      <div className="wrap relative grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <SectionHeading
            id="coverage-title"
            eyebrow="UK coverage"
            index={index}
            title="Local teams. National reach."
            lede="Trained officers and handlers ready to deploy across England and Scotland, from Aberdeen to Bristol and Norwich, backed by experienced management."
          />
          <Reveal delay={0.1}>
            <ul
              className={cn(
                "mt-10 grid grid-cols-2 gap-x-6 border-t sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3",
                isMinimal ? "border-[var(--t-border)]" : "border-line",
              )}
              aria-label="Coverage areas"
            >
              {coverageAreas.map((a) => {
                const on = active === a;
                return (
                  <li key={a}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(a)}
                      onMouseLeave={() => setActive(null)}
                      onFocus={() => setActive(a)}
                      onBlur={() => setActive(null)}
                      aria-pressed={on}
                      className={cn(
                        "flex w-full items-center gap-2.5 border-b py-3 text-left text-[0.95rem] transition-colors",
                        isMinimal
                          ? cn(
                              "border-[var(--t-border)]",
                              on ? "font-medium text-[var(--t-ink)]" : "text-[var(--t-muted)] hover:text-[var(--t-ink)]",
                            )
                          : cn("border-line", on ? "text-white" : "text-muted hover:text-white"),
                      )}
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                          isMinimal
                            ? on
                              ? "bg-[var(--t-accent)]"
                              : "bg-[var(--t-border-strong)]"
                            : on
                              ? "bg-[#d6322a]"
                              : "bg-faint",
                        )}
                      />
                      {a}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal delay={0.18}>
            <ul
              className={cn(
                "mt-10 grid sm:grid-cols-3",
                isMinimal ? "gap-4" : "gap-px border border-line bg-line",
              )}
            >
              {offices.map((o) => (
                <li
                  key={o.city}
                  className={cn(
                    "flex flex-col p-4",
                    isMinimal
                      ? cn("border border-[var(--t-border)] bg-[var(--t-surface)]", sharp ? "rounded-[2px]" : "rounded-lg")
                      : "bg-night",
                  )}
                >
                  <p
                    className={cn(
                      "flex items-center gap-2 font-label",
                      isMinimal ? "text-[var(--t-ink)]" : "text-white",
                    )}
                  >
                    <span
                      className={cn(
                        "h-2 w-2 rotate-45 border",
                        isMinimal ? "border-[var(--t-ink)]" : "border-white/80",
                      )}
                      aria-hidden="true"
                    />
                    {o.city}
                  </p>
                  <address
                    className={cn(
                      "mt-2 text-sm not-italic leading-relaxed",
                      isMinimal ? "text-[var(--t-muted)]" : "text-faint",
                    )}
                  >
                    {o.lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                  {o.city === "Manchester" && (
                    <Link
                      href="/manchester/"
                      className={cn(
                        "mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold underline-offset-4 hover:underline",
                        isMinimal ? "text-[var(--t-ink)]" : "text-white hover:text-muted",
                      )}
                    >
                      Manchester coverage →
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mx-auto w-full max-w-[420px] lg:col-span-5 lg:col-start-8">
          <CoverageMap active={active} onHover={setActive} />
          <div
            className={cn(
              "mt-4 flex items-center justify-center gap-6 font-label text-[0.68rem]",
              isMinimal ? "text-[var(--t-faint)]" : "text-faint",
            )}
          >
            <span className="flex items-center gap-2">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  isMinimal ? "bg-[var(--t-ink)]" : "bg-[#e6e4de]",
                )}
              />
              Coverage area
            </span>
            <span className="flex items-center gap-2">
              <span
                className={cn(
                  "h-2 w-2 rotate-45 border",
                  isMinimal ? "border-[var(--t-ink)]" : "border-white/80",
                )}
              />
              Office
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
