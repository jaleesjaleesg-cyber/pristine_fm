"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/cn";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

/** Thin bar across the top of the viewport showing how far through the article you are. */
export function ReadingProgress() {
  const { isMinimal } = useSiteTheme();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        "fixed inset-x-0 top-0 z-[55] h-[2px] origin-left",
        isMinimal ? "bg-[var(--t-accent)]" : "bg-white/70",
      )}
      style={{ scaleX }}
    />
  );
}
