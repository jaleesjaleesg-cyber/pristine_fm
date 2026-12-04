"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import type { Photo } from "@/content/media";
import { useScrollMap } from "@/lib/useScrollMap";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

/**
 * Inner-page hero imagery for Theme 1 (Classic Dark). Theme 2 uses clean
 * warm-alabaster editorial headers without full-bleed dark photo scrims.
 */
export function HeroBackdrop({ photo, opacity = 0.65 }: { photo: Photo; opacity?: number }) {
  const { isMinimal } = useSiteTheme();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useScrollMap(scrollYProgress, [0, 1], ["0%", "12%"]);

  if (isMinimal) return null;

  return (
    <div ref={ref} className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute inset-0 lg:left-auto lg:w-[46%]"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="absolute inset-0"
          style={reduce ? undefined : { y }}
          initial={reduce ? false : { scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src={photo.src}
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 46vw, 100vw"
            quality={70}
            className="photo-grade object-cover"
            style={{ objectPosition: photo.focus, opacity }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/80 to-ink lg:bg-gradient-to-r lg:from-ink lg:via-ink/40 lg:to-ink/15" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </motion.div>
    </div>
  );
}
