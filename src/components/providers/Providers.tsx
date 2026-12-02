"use client";

import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";

let lenisInstance: Lenis | null = null;
export function getLenis() {
  return lenisInstance;
}

function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    // Lenis drives its own animation frame. Pages with GSAP scroll scenes
    // subscribe to it via connectScrollTrigger() in lib/gsap, so GSAP is only
    // downloaded on the pages that use it.
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true, autoRaf: true });
    lenisInstance = lenis;
    window.dispatchEvent(new Event("pfm:lenis"));

    return () => {
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  // Reset scroll position on route change.
  useEffect(() => {
    if (!window.location.hash) {
      lenisInstance?.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      {children}
    </MotionConfig>
  );
}
