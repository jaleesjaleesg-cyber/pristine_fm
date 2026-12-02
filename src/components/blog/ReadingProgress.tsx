"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin bar across the top of the viewport showing how far through the article you are. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return (
    <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-signal" style={{ scaleX }} />
  );
}
