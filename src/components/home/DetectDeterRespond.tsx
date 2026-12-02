"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, DESKTOP_MOTION, connectScrollTrigger } from "@/lib/gsap";
import { photos, type PhotoKey } from "@/content/media";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/home/classic/Section";
import { Icon } from "@/components/ui/Icon";

const steps: { word: string; image: PhotoKey; body: string; points: string[]; icon: "eye" | "shield" | "radio" }[] = [
  {
    word: "Detect.",
    image: "handlerNight",
    icon: "eye",
    body: "A patrol dog picks up people and movement in dark areas long before a camera or foot patrol would.",
    points: ["Early warning along fence lines and compounds", "Covers large, poorly lit areas quickly"],
  },
  {
    word: "Deter.",
    image: "dogUnitDusk",
    icon: "shield",
    body: "Nothing puts off a would-be thief like a handler and a working dog on the fence line. A visible presence helps discourage unauthorised access.",
    points: ["Highly visible, unpredictable patrols", "Strong message that the site is actively protected"],
  },
  {
    word: "Respond.",
    image: "handlerStreet",
    icon: "radio",
    body: "Handlers direct their dogs using trained commands and follow the site’s agreed incident procedures, backed by our 24/7 control room.",
    points: ["Handler-led response following agreed procedures", "Support for handlers and night-time teams"],
  },
];

function Intro() {
  return (
    <div className="max-w-2xl">
      <Reveal y={12}>
        <Eyebrow index="01">Why K9</Eyebrow>
      </Reveal>
      <h2 className="mt-5 font-display-classic text-[clamp(2.1rem,1.3rem+3.2vw,3.9rem)] text-balance text-white">
        <SplitWords text="Why a dog team changes the night" />
      </h2>
      <Reveal delay={0.15}>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          A trained patrol dog with an SIA licensed handler who holds the NASDU Level 2 Award for Security Dog Handlers and
          knows the site. Each team works to your security plan, backed by our control room.
        </p>
      </Reveal>
    </div>
  );
}

function StepText({ s, i }: { s: (typeof steps)[number]; i: number }) {
  return (
    <>
      <p className="flex items-center gap-3 font-label-classic text-faint">
        <span className="tabular text-signal">{String(i + 1).padStart(2, "0")}</span> / 03
      </p>
      <h3 className="mt-4 font-display-classic text-[clamp(3rem,2rem+4vw,6.5rem)] leading-none tracking-[-0.04em] text-white">
        {s.word}
      </h3>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{s.body}</p>
      <ul className="mt-6 space-y-3">
        {s.points.map((p) => (
          <li key={p} className="flex gap-3 text-[0.98rem] text-text">
            <Icon name="check" size={18} className="mt-0.5 shrink-0 text-signal" />
            {p}
          </li>
        ))}
      </ul>
    </>
  );
}

export function DetectDeterRespond() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const disconnect = connectScrollTrigger();
    const mm = gsap.matchMedia();
    mm.add(DESKTOP_MOTION, () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-ddr-card]", el);
      const texts = gsap.utils.toArray<HTMLElement>("[data-ddr-text]", el);
      const dots = gsap.utils.toArray<HTMLElement>("[data-ddr-dot]", el);
      const bar = el.querySelector<HTMLElement>("[data-ddr-bar]");

      // Resting positions: the stack recedes into depth.
      const pose = (depth: number) => ({
        z: -depth * 140,
        yPercent: depth * -9,
        xPercent: depth * 6,
        rotateX: depth * 4,
        rotateY: depth * -8,
        scale: 1 - depth * 0.06,
        opacity: depth > 2 ? 0 : 1 - depth * 0.28,
        filter: `brightness(${1 - depth * 0.3})`,
      });
      cards.forEach((c, i) => gsap.set(c, { ...pose(i), zIndex: 10 - i }));
      texts.forEach((t, i) => gsap.set(t, { autoAlpha: i === 0 ? 1 : 0, y: i === 0 ? 0 : 50 }));
      dots.forEach((d, i) => gsap.set(d, { scaleX: i === 0 ? 1 : 0 }));

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut", duration: 1 },
        scrollTrigger: {
          trigger: el.querySelector("[data-ddr-pin]"),
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: 0.8,
          snap: { snapTo: [0, 0.5, 1], duration: { min: 0.2, max: 0.6 }, ease: "power2.inOut", delay: 0.05 },
          onUpdate: (self) => bar && gsap.set(bar, { scaleY: self.progress }),
        },
      });

      for (let step = 1; step < cards.length; step++) {
        const at = step - 1;
        tl.to(cards[step - 1], { yPercent: -125, rotateX: 28, z: 120, opacity: 0, duration: 1 }, at);
        cards.slice(step).forEach((c, k) => tl.to(c, { ...pose(k), duration: 1 }, at));
        tl.to(texts[step - 1], { autoAlpha: 0, y: -50, duration: 0.5 }, at);
        tl.to(texts[step], { autoAlpha: 1, y: 0, duration: 0.5 }, at + 0.5);
        tl.to(dots[step], { scaleX: 1, duration: 0.6 }, at + 0.2);
      }
      return () => tl.scrollTrigger?.kill();
    });
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      window.clearTimeout(refresh);
      mm.revert();
      disconnect();
    };
  }, []);

  return (
    <section ref={root} aria-labelledby="ddr-title" className="relative bg-night">
      <h2 id="ddr-title" className="sr-only">
        Detect, deter and respond
      </h2>

      {/* Desktop pinned scene */}
      <div data-ddr-pin className="relative hidden h-[100svh] overflow-hidden lg:motion-safe:block">
        <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_70%_50%,#000_20%,transparent_70%)]" />
        <div className="wrap relative grid h-full grid-cols-12 items-center gap-10 pt-[var(--header-h)]">
          <div className="col-span-5">
            <div className="relative min-h-[460px]">
              {steps.map((s, i) => (
                <div key={s.word} data-ddr-text className="absolute inset-x-0 top-0">
                  <StepText s={s} i={i} />
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-2" aria-hidden="true">
              {steps.map((s) => (
                <span key={s.word} className="relative h-0.5 w-16 overflow-hidden bg-line-strong">
                  <span data-ddr-dot className="absolute inset-0 origin-left bg-signal" />
                </span>
              ))}
            </div>
          </div>
          <div className="col-span-6 col-start-7 flex h-full items-center justify-center" style={{ perspective: 1600 }}>
            <div className="relative aspect-[4/5] w-full max-w-[460px] [transform-style:preserve-3d]">
              {steps.map((s) => {
                const ph = photos[s.image];
                return (
                  <div
                    key={s.word}
                    data-ddr-card
                    className="absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-night-2 shadow-[0_50px_100px_-30px_rgb(0_0_0/0.95)] will-change-transform"
                  >
                    <Image src={ph.src} alt={ph.alt} fill sizes="460px" className="object-cover" style={{ objectPosition: ph.focus }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1.5 font-label-classic text-[0.65rem] text-white backdrop-blur">
                      <Icon name={s.icon} size={14} className="text-signal" /> {s.word.replace(".", "")}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <span aria-hidden="true" className="absolute right-[var(--gutter)] top-1/2 h-40 w-px -translate-y-1/2 bg-line-strong">
            <span data-ddr-bar className="absolute inset-0 origin-top scale-y-0 bg-signal" />
          </span>
        </div>
      </div>

      {/* Intro (always) */}
      <div className="wrap pt-20 md:pt-28 lg:hidden lg:motion-reduce:block">
        <Intro />
      </div>

      {/* Mobile / reduced-motion stacked layout */}
      <div className="wrap space-y-16 py-16 md:py-20 lg:motion-safe:hidden">
        {steps.map((s, i) => {
          const ph = photos[s.image];
          return (
            <Reveal key={s.word} className="grid gap-8 md:grid-cols-2 md:items-center">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl md:order-2">
                <Image src={ph.src} alt={ph.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: ph.focus }} />
              </div>
              <div>
                <StepText s={s} i={i} />
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function DdrIntro() {
  return (
    <div className="hidden bg-night pt-28 lg:motion-safe:block">
      <div className="wrap">
        <Intro />
      </div>
    </div>
  );
}
