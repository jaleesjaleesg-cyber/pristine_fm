"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import type { Item } from "@/content/services";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

/** Vertical timeline whose spine fills as the visitor scrolls through it. */
export function ProcessSteps({ steps, tone = "dark" }: { steps: readonly Item[]; tone?: "dark" | "light" }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { isMinimal, theme } = useSiteTheme();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const dark = !isMinimal && tone === "dark";
  const sharp = theme === "4";

  return (
    <ol ref={ref} className="relative">
      <span
        aria-hidden="true"
        className={cn(
          "absolute bottom-6 left-[23px] top-6 w-px",
          isMinimal ? "bg-[var(--t-border-strong)]" : dark ? "bg-line-strong" : "bg-graphite/15",
        )}
      />
      <motion.span
        aria-hidden="true"
        className={cn(
          "absolute bottom-6 left-[23px] top-6 w-px origin-top",
          isMinimal ? "bg-[var(--t-accent)]" : "bg-signal",
        )}
        style={reduce ? { scaleY: 1 } : { scaleY }}
      />
      {steps.map((s, i) => (
        <motion.li
          key={s.title}
          className="relative grid grid-cols-[48px_1fr] gap-6 pb-12 last:pb-0"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.05 * i }}
        >
          <span
            className={cn(
              "relative z-10 flex h-12 w-12 items-center justify-center border font-label text-[0.8rem] tabular",
              isMinimal
                ? cn(
                    "border-[var(--t-border-strong)] bg-[var(--t-surface)] text-[var(--t-ink)]",
                    sharp ? "rounded-[2px]" : "rounded-md",
                  )
                : dark
                  ? "border-line-strong bg-night text-white"
                  : "border-graphite/20 bg-bone text-graphite",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="pt-2">
            <h3
              className={cn(
                isMinimal
                  ? "font-[family-name:var(--t-font-heading)] [font-weight:var(--t-heading-weight)] text-[1.6rem] leading-[1.15] tracking-[-0.02em] text-[var(--t-ink)] md:text-[1.9rem]"
                  : cn("font-display text-[1.9rem] leading-none md:text-[2.3rem]", dark ? "text-white" : "text-graphite"),
              )}
            >
              {s.title}
            </h3>
            <p
              className={cn(
                "mt-3 max-w-xl leading-relaxed",
                isMinimal ? "text-[var(--t-muted)]" : dark ? "text-muted" : "text-graphite-muted",
              )}
            >
              {s.body}
            </p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
