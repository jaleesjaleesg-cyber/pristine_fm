"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "article" | "span" | "p";
  /** Fraction of the element that must be visible before it animates. */
  amount?: number;
};

/**
 * Fades and lifts content into view once, when it scrolls into the viewport.
 *
 * `immediate` is for above-the-fold hero content: the same fade and lift run
 * as a CSS animation from the first paint, so the text does not wait for
 * JavaScript to load before it can show (this is what Google measures as LCP).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
  amount = 0.2,
  immediate = false,
}: RevealProps & { immediate?: boolean }) {
  const reduce = useReducedMotion();
  if (immediate) {
    const Tag = as;
    return (
      <Tag
        className={cn("reveal-in", className)}
        style={{ "--reveal-y": `${y}px`, "--reveal-delay": `${delay}s` } as CSSProperties}
      >
        {children}
      </Tag>
    );
  }
  const Comp = motion[as];
  return (
    <Comp
      data-reveal
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

const container: Variants = {
  hidden: {},
  show: (stagger: number = 0.08) => ({ transition: { staggerChildren: stagger } }),
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/** Staggers its direct `StaggerItem` children into view. */
export function Stagger({
  children,
  className,
  stagger = 0.08,
  as = "div",
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul" | "ol" | "dl";
  amount?: number;
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      variants={container}
      custom={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp data-reveal className={className} variants={item}>
      {children}
    </Comp>
  );
}

/**
 * Splits a heading into words that rise out of a mask. Text stays real text
 * for search engines and screen readers.
 */
export function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of on scroll (for above-the-fold headings). */
  immediate?: boolean;
}) {
  const words = text.split(" ");
  if (immediate) {
    // CSS animation from the first paint (see Reveal's `immediate`): same rise and stagger.
    return (
      <span className={cn("inline", className)}>
        {words.map((w, i) => (
          <span key={i} className="inline-flex overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
            <span
              className={cn("word-rise inline-block", wordClassName)}
              style={{ "--reveal-delay": `${+(delay + i * stagger).toFixed(3)}s` } as CSSProperties}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          </span>
        ))}
      </span>
    );
  }
  return (
    <motion.span
      className={cn("inline", className)}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-flex overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
          <motion.span
            data-reveal
            className={cn("inline-block will-change-transform", wordClassName)}
            variants={{
              hidden: { y: "108%" },
              show: { y: "0%", transition: { duration: 1, ease: EASE } },
            }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/**
 * Wipes an image (or any block) into view from the bottom edge while the
 * content inside settles from a slight zoom. Uses clip-path and transform
 * only, so it stays on the compositor.
 */
export function ClipReveal({
  children,
  className,
  innerClassName,
  delay = 0,
  from = "bottom",
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  delay?: number;
  from?: "bottom" | "left" | "right";
}) {
  const reduce = useReducedMotion();
  const hidden = { bottom: "inset(100% 0% 0% 0%)", left: "inset(0% 100% 0% 0%)", right: "inset(0% 0% 0% 100%)" }[from];
  if (reduce) return <div className={className}>{children}</div>;
  return (
    // The wrapper is never clipped: Chrome counts a fully clipped element as off
    // screen, so whileInView on the clipped element itself would never fire.
    <motion.div
      data-reveal
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.div
        data-reveal
        className="absolute inset-0"
        variants={{ hidden: { clipPath: hidden }, show: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.25, ease: [0.76, 0, 0.24, 1], delay }}
      >
        <motion.div
          className={cn("h-full w-full", innerClassName)}
          variants={{ hidden: { scale: 1.14 }, show: { scale: 1 } }}
          transition={{ duration: 1.8, ease: EASE, delay }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
