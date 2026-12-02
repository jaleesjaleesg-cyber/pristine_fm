"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

// True after the first page render, so the curtain only plays on client-side navigation.
let hasNavigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [animate] = useState(() => hasNavigated && !reduce);
  useEffect(() => {
    hasNavigated = true;
  }, []);

  if (!animate) return <>{children}</>;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-ink"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
        transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
      >
        <motion.span
          className="absolute inset-x-0 bottom-0 h-1 bg-signal"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          style={{ transformOrigin: "left" }}
        />
        <motion.span initial={{ opacity: 1, scale: 1 }} animate={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3, delay: 0.15 }}>
          <Image src="/brand/shield.png" alt="" width={240} height={280} className="h-16 w-auto" />
        </motion.span>
      </motion.div>
      <motion.div
        // Opacity only: a transform here would break GSAP pinning and fixed overlays inside the page.
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
      >
        {children}
      </motion.div>
    </>
  );
}
