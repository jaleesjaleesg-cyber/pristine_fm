"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { useMotionAllowed } from "@/lib/useCapability";

/**
 * Muted, looping background video that only loads and plays while on screen.
 * Respects reduced-motion and data-saver preferences (shows the poster) and
 * always offers a pause/play control.
 */
export function AmbientVideo({
  src,
  poster,
  label,
  className,
  videoClassName,
  controlClassName,
  eager = false,
}: {
  src: string;
  poster: string;
  /** Accessible description of what the video shows. */
  label: string;
  className?: string;
  videoClassName?: string;
  controlClassName?: string;
  /** Start loading immediately (above the fold). */
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const motionAllowed = useMotionAllowed();
  const [forced, setForced] = useState(false);
  const allowed = motionAllowed || forced;

  useEffect(() => {
    const v = ref.current;
    if (!v || !allowed || userPaused) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (v.preload !== "auto") v.preload = "auto";
          v.play().catch(() => setPlaying(false));
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.01 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [allowed, userPaused]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      setForced(true);
      v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  };

  return (
    <div className={cn("relative", className)}>
      <video
        ref={ref}
        className={cn("h-full w-full object-cover", videoClassName)}
        poster={poster}
        muted
        loop
        playsInline
        preload={eager ? "metadata" : "none"}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        className={cn(
          "absolute z-10 flex h-10 w-10 items-center justify-center border border-white/25 bg-ink/60 text-white transition-colors hover:bg-ink/90",
          // A caller-supplied class replaces the default position rather than competing with it.
          controlClassName ?? "bottom-4 right-4",
        )}
        aria-label={playing ? "Pause video" : "Play video"}
      >
        <Icon name={playing ? "pause" : "play"} size={16} />
      </button>
    </div>
  );
}
