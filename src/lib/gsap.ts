"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/**
 * Keeps ScrollTrigger in sync with Lenis smooth scrolling. Call from a
 * component that creates scroll triggers; returns a cleanup function.
 */
export function connectScrollTrigger() {
  let off: (() => void) | undefined;
  const attach = async () => {
    const { getLenis } = await import("@/components/providers/Providers");
    const lenis = getLenis();
    if (!lenis) return;
    const update = () => ScrollTrigger.update();
    lenis.on("scroll", update);
    off = () => lenis.off("scroll", update);
  };
  attach();
  window.addEventListener("pfm:lenis", attach);
  const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  return () => {
    off?.();
    window.removeEventListener("pfm:lenis", attach);
    window.clearTimeout(refresh);
  };
}

/** Desktop pointer and motion allowed: the only case where pinned scroll scenes run. */
export const DESKTOP_MOTION = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
