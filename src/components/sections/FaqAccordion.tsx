"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import type { Faq } from "@/content/services";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

export function FaqAccordion({ faqs, tone = "light" }: { faqs: readonly Faq[]; tone?: "light" | "dark" }) {
  const { isMinimal } = useSiteTheme();
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  const dark = !isMinimal && tone === "dark";

  return (
    <div className={cn("border-t", isMinimal ? "border-[var(--t-border)]" : dark ? "border-line" : "border-graphite/15")}>
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const btnId = `${base}-q-${i}`;
        const panelId = `${base}-a-${i}`;
        return (
          <div key={f.q} className={cn("border-b", isMinimal ? "border-[var(--t-border)]" : dark ? "border-line" : "border-graphite/15")}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn(
                  "group flex w-full items-center justify-between gap-6 py-6 text-left leading-snug transition-colors md:py-7",
                  isMinimal
                    ? "text-[1.08rem] font-medium text-[var(--t-ink)] hover:text-[var(--t-muted)] md:text-[1.18rem]"
                    : cn(
                        "text-lg font-semibold md:text-[1.3rem]",
                        dark ? "text-white hover:text-steel-light" : "text-graphite hover:text-steel",
                      ),
                )}
              >
                <span className="flex gap-4">
                  <span
                    className={cn(
                      "mt-1 w-8 shrink-0 font-label tabular",
                      isMinimal
                        ? isOpen
                          ? "text-[var(--t-ink)]"
                          : "text-[var(--t-faint)]"
                        : isOpen
                          ? "text-signal"
                          : dark
                            ? "text-faint"
                            : "text-graphite-muted",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {f.q}
                </span>

                {isMinimal ? (
                  <span
                    className="relative flex h-6 w-6 shrink-0 items-center justify-center text-[var(--t-ink)]"
                    aria-hidden="true"
                  >
                    <span className="absolute h-[1.5px] w-3.5 bg-current" />
                    <span
                      className={cn(
                        "absolute h-3.5 w-[1.5px] bg-current transition-transform duration-300",
                        isOpen && "rotate-90 scale-0",
                      )}
                    />
                  </span>
                ) : (
                  <span
                    className={cn(
                      "relative flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-300",
                      isOpen ? "border-cta bg-cta text-white" : dark ? "border-line-strong" : "border-graphite/25",
                    )}
                    aria-hidden="true"
                  >
                    <span className="absolute h-0.5 w-3.5 bg-current" />
                    <span
                      className={cn(
                        "absolute h-3.5 w-0.5 bg-current transition-transform duration-300",
                        isOpen && "rotate-90 scale-0",
                      )}
                    />
                  </span>
                )}
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      "max-w-3xl pb-7 pl-12 text-[1rem] leading-relaxed",
                      isMinimal ? "text-[var(--t-muted)]" : dark ? "text-muted" : "text-graphite-muted",
                    )}
                  >
                    {f.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
