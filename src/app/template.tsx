"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

let hasNavigated = false;

/**
 * Calm, unobtrusive route fade (replaces the previous 1.25s full-screen black
 * curtain + spinning shield flash on every click).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [animate] = useState(() => hasNavigated && !reduce);

  useEffect(() => {
    hasNavigated = true;
  }, []);

  if (!animate) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
