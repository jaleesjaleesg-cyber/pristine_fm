"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { videos, photos } from "@/content/media";
import Link from "next/link";
import { accreditations, company, contact, pricing } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { useScrollMap } from "@/lib/useScrollMap";

const EASE = [0.16, 1, 0.3, 1] as const;

function useVideoPlayback(ref: React.RefObject<HTMLVideoElement | null>) {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const onTime = () => setTime(v.currentTime);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);

    let io: IntersectionObserver | undefined;
    if (!reduce && !conn?.saveData && !userPaused) {
      io = new IntersectionObserver(
        ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
        { threshold: 0.05 },
      );
      io.observe(v);
    }
    return () => {
      io?.disconnect();
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, [ref, userPaused]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  };
  return { playing, time, toggle };
}

function Corner({ className }: { className: string }) {
  return <span aria-hidden="true" className={`absolute h-5 w-5 border-white/70 ${className}`} />;
}

export function HomeHero() {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const desktopVideo = useRef<HTMLVideoElement>(null);
  const mobileVideo = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const desk = useVideoPlayback(desktopVideo);
  const mob = useVideoPlayback(mobileVideo);

  // Pointer-driven tilt for the video panel.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-1, 1], [7, -7]), { stiffness: 120, damping: 20 });
  const ry = useSpring(useTransform(px, [-1, 1], [-10, 10]), { stiffness: 120, damping: 20 });
  const depthX = useSpring(useTransform(px, [-1, 1], [-18, 18]), { stiffness: 120, damping: 20 });
  const depthY = useSpring(useTransform(py, [-1, 1], [-14, 14]), { stiffness: 120, damping: 20 });

  // Scroll-linked exit.
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const contentY = useScrollMap(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentOpacity = useScrollMap(scrollYProgress, [0, 0.7], [1, 0]);
  const panelY = useScrollMap(scrollYProgress, [0, 1], ["0%", "18%"]);
  const panelRotX = useScrollMap(scrollYProgress, [0, 1], [0, 18]);
  const panelScale = useScrollMap(scrollYProgress, [0, 1], [1, 0.9]);

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || reduce) return;
    const r = section.current!.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const title = ["Security dog", "patrols & site", "security"];

  return (
    <section
      ref={section}
      onPointerMove={onMove}
      className="relative isolate min-h-[100svh] overflow-hidden bg-ink"
      aria-labelledby="hero-title"
    >
      {/* ── Mobile / tablet: full-bleed portrait video ── */}
      <div className="absolute inset-0 -z-10 lg:hidden">
        <video
          ref={mobileVideo}
          className="h-full w-full object-cover opacity-90"
          poster={videos.nightPatrol.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={videos.nightPatrol.description}
        >
          <source src={videos.nightPatrol.src} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
      </div>

      {/* ── Desktop ambience ── */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden lg:block">
        <Image
          src={photos.dogUnitDusk.src}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={70}
          className="scale-110 object-cover opacity-[0.16] blur-[2px]"
          style={{ objectPosition: "50% 70%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/95 to-ink/60" />
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_70%_50%,#000_20%,transparent_70%)]" />
      </div>

      <div className="wrap grid min-h-[100svh] items-center gap-10 pb-28 pt-[calc(var(--header-h)+48px)] lg:grid-cols-12 lg:pb-20 lg:pt-[calc(var(--header-h)+var(--topbar-h)+24px)]">
        <motion.div className="relative z-10 lg:col-span-7" style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}>
          <motion.p
            className="inline-flex items-center gap-3 rounded-full border border-dashed border-line-strong bg-ink/50 py-1.5 pl-3 pr-4 text-[0.85rem] font-medium text-muted backdrop-blur"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-[pulse-ring_2s_ease-out_infinite] rounded-full bg-signal" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            <span className="text-white">24/7 control room</span>
            <span className="h-3.5 w-px bg-line-strong" aria-hidden="true" />
            Professional dog handling
          </motion.p>

          <h1
            id="hero-title"
            className="mt-7 text-[clamp(2.6rem,1rem+4.6vw,5.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white"
          >
            {title.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.2 + i * 0.1 }}
                >
                  {i === 2 ? (
                    <>
                      <span className="text-signal-hover">security</span>.
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-7 max-w-xl text-pretty text-[1.05rem] leading-relaxed text-muted md:text-[1.15rem]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
          >
            <span className="text-white">SIA licensed dog handlers</span> holding the{" "}
            <span className="text-white">NASDU Level 2 Award</span> for Security Dog Handlers. K9 security, guarding and fire
            safety cover for construction, commercial and vacant sites across the UK.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.72 }}
          >
            <Link
              href="/get-a-quote/"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-cta pl-7 pr-2 text-[0.98rem] font-semibold text-white transition-colors hover:bg-cta-hover hover:text-white"
            >
              Get a free quote
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-cta transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5">
                <Icon name="arrowRight" size={17} />
              </span>
            </Link>
            <a
              href={contact.phone.href}
              className="group inline-flex h-14 items-center gap-3 rounded-full border border-line-strong bg-ink/40 pl-2 pr-6 text-white backdrop-blur transition-colors hover:border-white/50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.08] transition-colors group-hover:bg-white/[0.14]">
                <Icon name="phone" size={17} />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.72rem] text-faint">Call 24/7, free</span>
                <span className="block text-[0.98rem] font-semibold tabular">{contact.phone.display}</span>
              </span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.95 }}
            className="mt-12 max-w-xl"
          >
            <dl className="grid grid-cols-3 border-y border-dashed border-line-strong">
              {[
                { value: `${company.yearsProtecting}+`, label: "Years protecting sites" },
                { value: pricing.guard.from, label: "Guards per hour, from" },
                { value: "48h", label: "Tailored quote" },
              ].map((s, i) => (
                <div key={s.label} className={i > 0 ? "border-l border-dashed border-line-strong py-4 pl-5" : "py-4 pr-5"}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-[1.6rem] font-bold leading-none tabular tracking-[-0.02em] text-white">{s.value}</dd>
                  <dd className="mt-1.5 text-[0.8rem] leading-snug text-faint">{s.label}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[0.85rem]">
              <li>
                <a
                  href={accreditations.sia.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 text-muted transition-colors hover:text-white"
                >
                  <span className="flex h-9 w-8 items-center justify-center rounded-[5px] bg-white p-0.5">
                    <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-7 w-auto" />
                  </span>
                  SIA Approved Contractor
                  <Icon name="arrowUpRight" size={13} className="text-faint transition-colors group-hover:text-white" />
                </a>
              </li>
              <li>
                <a
                  href={accreditations.nasdu.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 text-muted transition-colors hover:text-white"
                >
                  <span className="flex h-9 w-14 items-center justify-center rounded-[5px] bg-white px-1">
                    <Image src={accreditations.nasdu.logo} alt="" width={535} height={210} className="h-auto w-full" />
                  </span>
                  NASDU member {accreditations.nasdu.membership}
                  <Icon name="arrowUpRight" size={13} className="text-faint transition-colors group-hover:text-white" />
                </a>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* ── Desktop 3D video panel ── */}
        <div className="relative hidden h-full items-center justify-center lg:col-span-5 lg:flex" style={{ perspective: 1400 }}>
          <motion.div
            ref={panel}
            className="relative w-[min(100%,calc(min(68svh,660px)*0.5577))] [transform-style:preserve-3d]"
            style={reduce ? undefined : { rotateX: rx, rotateY: ry, y: panelY, scale: panelScale }}
            initial={reduce ? false : { opacity: 0, rotateY: -24, scale: 0.9 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
          >
            <motion.div style={reduce ? undefined : { rotateX: panelRotX }} className="[transform-style:preserve-3d]">
              {/* Main feed */}
              <div className="relative aspect-[464/832] overflow-hidden rounded-2xl border border-white/15 bg-night-2 shadow-[0_60px_120px_-30px_rgb(0_0_0/0.95),0_0_0_1px_rgb(255_255_255/0.04)]">
                <video
                  ref={desktopVideo}
                  className="h-full w-full object-cover"
                  poster={videos.nightPatrol.poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={videos.nightPatrol.description}
                >
                  <source src={videos.nightPatrol.src} type="video/mp4" />
                </video>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink/80" />
                {/* scanlines */}
                <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background:repeating-linear-gradient(0deg,#fff_0_1px,transparent_1px_3px)]" />
                <Corner className="left-4 top-4 border-l-2 border-t-2" />
                <Corner className="right-4 top-4 border-r-2 border-t-2" />
                <Corner className="bottom-4 left-4 border-b-2 border-l-2" />
                <Corner className="bottom-4 right-4 border-b-2 border-r-2" />
                <div className="absolute left-7 top-7 flex items-center gap-2 font-label-classic text-[0.68rem] text-white">
                  <span className="h-2 w-2 animate-[blink_1.4s_steps(2)_infinite] rounded-full bg-signal" />
                  Night patrol
                </div>
                <div className="absolute right-7 top-7 font-label-classic text-[0.68rem] text-white/80">K9 unit</div>
                <div className="absolute inset-x-7 bottom-7 flex items-end justify-between">
                  <div>
                    <p className="font-label-classic text-[0.62rem] text-white/60">Handler’s view</p>
                    <p className="mt-1 font-label-classic text-xs tabular text-white">
                      00:00:{String(Math.floor(desk.time)).padStart(2, "0")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={desk.toggle}
                    className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-ink/50 text-white backdrop-blur transition-colors hover:bg-ink/80"
                    aria-label={desk.playing ? "Pause video" : "Play video"}
                  >
                    <Icon name={desk.playing ? "pause" : "play"} size={16} />
                  </button>
                </div>
              </div>

              {/* Floating depth card: handler */}
              <motion.div
                className="absolute -left-24 bottom-28 w-44 overflow-hidden rounded-xl border border-white/15 bg-night-2 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.9)]"
                style={reduce ? { transform: "translateZ(80px)" } : { x: depthX, y: depthY, z: 80 }}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={photos.handlerMalinoisSite.src}
                    alt=""
                    fill
                    sizes="176px"
                    className="object-cover"
                    style={{ objectPosition: "62% 45%" }}
                  />
                </div>
                <div className="p-3">
                  <p className="font-label-classic text-[0.6rem] text-steel-light">Licensed handler</p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-white">NASDU Level 2 Award</p>
                </div>
              </motion.div>

              {/* Floating depth chip: control room */}
              <motion.div
                className="absolute -right-10 top-24 rounded-xl border border-white/15 bg-ink/80 px-4 py-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl"
                style={reduce ? { transform: "translateZ(120px)" } : { x: depthX, y: depthY, z: 120 }}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, ease: EASE, delay: 1.05 }}
              >
                <p className="flex items-center gap-2 font-label-classic text-[0.6rem] text-faint">
                  <Icon name="radio" size={14} className="text-signal" /> Control room
                </p>
                <p className="mt-1 font-display-classic text-2xl text-white">24/7</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Mobile video control */}
      <button
        type="button"
        onClick={mob.toggle}
        className="absolute bottom-24 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-ink/50 text-white backdrop-blur lg:hidden"
        aria-label={mob.playing ? "Pause background video" : "Play background video"}
      >
        <Icon name={mob.playing ? "pause" : "play"} size={16} />
      </button>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <span className="font-label-classic text-[0.62rem] text-faint">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-line-strong">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-signal"
            animate={reduce ? undefined : { y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
