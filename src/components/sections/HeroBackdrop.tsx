"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Photo } from "@/content/media";

/** Full-bleed hero image: settles from a slight zoom on load, then drifts with scroll. */
export function HeroBackdrop({ photo, opacity = 0.7 }: { photo: Photo; opacity?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <div ref={ref} className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute inset-0"
        style={reduce ? undefined : { y }}
        initial={reduce ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src={photo.src}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={70}
          className="object-cover"
          style={{ objectPosition: photo.focus, opacity }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink md:bg-gradient-to-r md:from-ink md:via-ink/80 md:to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-ink/70" />
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_right,#000,transparent_60%)]" />
    </div>
  );
}
