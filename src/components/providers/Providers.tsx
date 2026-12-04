"use client";

import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Kept as a null-returning stub for compatibility with existing callers
 * (Header mobile menu, Gallery lightbox) now that native browser scrolling
 * replaces Lenis scroll-hijacking.
 */
export function getLenis(): { stop: () => void; start: () => void } | null {
  return null;
}

function RouteScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname]);

  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <RouteScrollReset />
      {children}
    </MotionConfig>
  );
}
