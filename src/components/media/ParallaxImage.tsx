"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import type { Photo } from "@/content/media";
import { useScrollMap } from "@/lib/useScrollMap";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

/** Image that drifts gently against the scroll direction inside its frame. */
export function ParallaxImage({
  photo,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  strength = 10,
  priority,
  alt,
  overlay,
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  /** Travel in percent of the frame height. */
  strength?: number;
  priority?: boolean;
  alt?: string;
  overlay?: boolean;
}) {
  const { isMinimal } = useSiteTheme();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useScrollMap(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden",
        isMinimal && "rounded-lg border border-[#E6E4DE]",
        className,
      )}
    >
      <motion.div className="absolute -inset-y-[12%] inset-x-0" style={reduce ? undefined : { y }}>
        <Image
          src={photo.src}
          alt={alt ?? photo.alt}
          fill
          sizes={sizes}
          preload={priority}
          className={cn("object-cover", !isMinimal && "photo-grade")}
          style={{ objectPosition: photo.focus }}
        />
      </motion.div>
      {overlay && !isMinimal && <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />}
    </div>
  );
}
