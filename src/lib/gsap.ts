"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/**
 * Refreshes ScrollTrigger on mount for components using native scrolling.
 */
export function connectScrollTrigger() {
  const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  return () => {
    window.clearTimeout(refresh);
  };
}

/** Desktop pointer and motion allowed: the only case where pinned scroll scenes run. */
export const DESKTOP_MOTION = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
