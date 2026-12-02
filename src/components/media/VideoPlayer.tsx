"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

function fmt(t: number) {
  if (!Number.isFinite(t)) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Click-to-play video with custom, keyboard-accessible controls. */
export function VideoPlayer({
  src,
  poster,
  title,
  description,
  className,
}: {
  src: string;
  poster: string;
  title: string;
  description: string;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const onTime = () => setTime(v.currentTime);
    const onMeta = () => setDuration(v.duration);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onMeta);
    };
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const seek = (value: number) => {
    const v = ref.current;
    if (!v || !duration) return;
    v.currentTime = (value / 1000) * duration;
  };

  const fullscreen = () => {
    const v = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (wrap.current?.requestFullscreen) wrap.current.requestFullscreen();
    else v.webkitEnterFullscreen?.();
  };

  return (
    <figure className={cn("group/video relative overflow-hidden rounded-xl bg-ink", className)}>
      <div ref={wrap} className="relative h-full w-full">
        <video
          ref={ref}
          className="h-full w-full object-cover"
          poster={poster}
          playsInline
          muted={muted}
          loop
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onClick={toggle}
          aria-label={`${title}. ${description}`}
        >
          <source src={src} type="video/mp4" />
        </video>

        {!started && (
          <button
            type="button"
            onClick={toggle}
            className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-ink/70 via-transparent to-transparent"
            aria-label={`Play video: ${title}`}
          >
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-signal text-white shadow-[0_20px_50px_-10px_rgb(214_50_42/0.8)] transition-transform duration-500 ease-out-expo group-hover/video:scale-110">
              <span className="absolute inset-0 animate-[pulse-ring_2.2s_ease-out_infinite] rounded-full bg-signal/60" />
              <Icon name="play" size={28} className="relative ml-1" />
            </span>
          </button>
        )}

        <div
          className={cn(
            "absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-ink/90 to-transparent px-4 pb-3 pt-10 transition-opacity duration-300",
            started ? "opacity-100 group-hover/video:opacity-100 [@media(hover:hover)]:opacity-0 focus-within:opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          <button type="button" onClick={toggle} className="text-white" aria-label={playing ? "Pause" : "Play"}>
            <Icon name={playing ? "pause" : "play"} size={20} />
          </button>
          <input
            type="range"
            min={0}
            max={1000}
            value={duration ? (time / duration) * 1000 : 0}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Seek"
            aria-valuetext={`${fmt(time)} of ${fmt(duration)}`}
            className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-white/25 accent-signal"
          />
          <span className="tabular text-xs text-muted">
            {fmt(time)} / {fmt(duration)}
          </span>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="text-white"
            aria-label={muted ? "Unmute" : "Mute"}
          >
            <Icon name={muted ? "volumeOff" : "volumeOn"} size={20} />
          </button>
          <button type="button" onClick={fullscreen} className="text-white" aria-label="Full screen">
            <Icon name="expand" size={18} />
          </button>
        </div>
      </div>
      <figcaption className="sr-only">{description}</figcaption>
    </figure>
  );
}
