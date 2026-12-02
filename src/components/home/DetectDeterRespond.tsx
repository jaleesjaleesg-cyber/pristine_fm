"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { photos, type PhotoKey } from "@/content/media";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const steps: { word: string; image: PhotoKey; body: string; points: string[]; icon: "eye" | "shield" | "radio" }[] = [
  {
    word: "Detect",
    image: "handlerNight",
    icon: "eye",
    body: "A patrol dog picks up people and movement in dark areas long before a camera or foot patrol would.",
    points: ["Early warning along fence lines and compounds", "Covers large, poorly lit areas quickly"],
  },
  {
    word: "Deter",
    image: "dogUnitDusk",
    icon: "shield",
    body: "Nothing puts off a would-be thief like a handler and a working dog on the fence line. A visible presence helps discourage unauthorised access.",
    points: ["Highly visible, unpredictable patrols", "Strong message that the site is actively protected"],
  },
  {
    word: "Respond",
    image: "handlerStreet",
    icon: "radio",
    body: "Handlers direct their dogs using trained commands and follow the site’s agreed incident procedures, backed by our 24/7 control room.",
    points: ["Handler-led response following agreed procedures", "Support for handlers and night-time teams"],
  },
];

const CYCLE_MS = 6000;

function Points({ points }: { points: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {points.map((p) => (
        <li
          key={p}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-ink/50 py-1.5 pl-2 pr-3.5 text-[0.82rem] text-white backdrop-blur"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-signal/90 text-ink">
            <Icon name="check" size={12} strokeWidth={2.5} />
          </span>
          {p}
        </li>
      ))}
    </ul>
  );
}

export function DetectDeterRespond() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const panels = useRef<HTMLDivElement>(null);
  const inView = useInView(panels, { amount: 0.4 });

  // Gently cycle through the three panels while they are on screen and untouched.
  useEffect(() => {
    if (reduce || paused || !inView) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [active, paused, inView, reduce]);

  return (
    <section aria-labelledby="ddr-title" className="relative overflow-hidden bg-night py-20 md:py-28">

      <div className="wrap relative">
        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal y={16} className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-dashed border-line-strong py-1.5 pl-3 pr-4 text-[0.85rem] font-medium text-muted">
              <Icon name="paw" size={15} className="text-signal-hover" />
              Why K9
            </p>
            <h2 id="ddr-title" className="mt-6 text-[clamp(2.2rem,1.3rem+3.2vw,4.2rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white">
              Why a dog team <span className="text-signal-hover">changes the night</span>
            </h2>
          </Reveal>
          <Reveal y={16} delay={0.1} className="lg:col-span-5">
            <p className="text-[1.05rem] leading-relaxed text-muted lg:text-right">
              A trained patrol dog with an SIA licensed handler who holds the NASDU Level 2 Award for Security Dog Handlers
              and knows the site. Each team works to your security plan, backed by our control room.
            </p>
          </Reveal>
        </div>

        {/* Desktop: expanding panels */}
        <div
          ref={panels}
          className="mt-14 hidden h-[clamp(480px,62vh,600px)] gap-3 lg:flex"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {steps.map((s, i) => {
            const ph = photos[s.image];
            const on = active === i;
            return (
              <article
                key={s.word}
                aria-labelledby={`ddr-${s.word}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => {
                  setActive(i);
                  setPaused(true);
                }}
                onBlur={() => setPaused(false)}
                className={cn(
                  "group relative min-w-0 overflow-hidden rounded-[28px] border border-dashed bg-night-2 transition-[flex-grow,border-color] duration-700 ease-out-expo",
                  on ? "grow-[3.2] border-white/25" : "grow border-line-strong",
                )}
                style={{ flexBasis: 0 }}
              >
                <Image
                  src={ph.src}
                  alt={ph.alt}
                  fill
                  sizes="(min-width:1024px) 60vw, 100vw"
                  className={cn(
                    "object-cover transition-[transform,filter] duration-1000 ease-out-expo",
                    on ? "scale-100 brightness-100" : "scale-110 brightness-[0.45] saturate-50",
                  )}
                  style={{ objectPosition: ph.focus }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />

                {/* Top row: number + icon */}
                <div className="absolute inset-x-6 top-6 flex items-center justify-between">
                  <span className="rounded-full border border-white/20 bg-ink/50 px-3 py-1 text-[0.8rem] font-semibold tabular text-white backdrop-blur">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-500",
                      on ? "bg-cta text-white" : "bg-white/10 text-white/80",
                    )}
                  >
                    <Icon name={s.icon} size={18} />
                  </span>
                </div>

                {/* Collapsed: vertical label */}
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show ${s.word}`}
                  aria-pressed={on}
                  className={cn(
                    "absolute inset-0 flex items-end justify-center pb-8 transition-opacity duration-500",
                    on ? "pointer-events-none opacity-0" : "opacity-100",
                  )}
                >
                  <span className="text-[1.6rem] font-bold tracking-[-0.02em] text-white [writing-mode:vertical-rl] rotate-180">
                    {s.word}
                  </span>
                </button>

                {/* Expanded: full content (fixed width so it never reflows while the panel grows) */}
                <div
                  className={cn(
                    "absolute bottom-0 left-0 w-[min(560px,100%)] p-8 transition-[opacity,transform] duration-700 ease-out-expo",
                    on ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-6 opacity-0",
                  )}
                >
                  <h3 id={`ddr-${s.word}`} className="text-[clamp(2.4rem,1.6rem+2.4vw,3.8rem)] font-bold leading-none tracking-[-0.035em] text-white">
                    {s.word}
                    <span className="text-signal-hover">.</span>
                  </h3>
                  <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-white/80">{s.body}</p>
                  <div className="mt-5">
                    <Points points={s.points} />
                  </div>
                </div>

                {/* Auto-advance progress */}
                {on && !reduce && (
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10">
                    <span
                      key={`${active}-${paused}-${inView}`}
                      className="block h-full origin-left bg-signal"
                      style={{
                        animation: paused || !inView ? "none" : `ddr-progress ${CYCLE_MS}ms linear forwards`,
                        transform: paused || !inView ? "scaleX(1)" : undefined,
                      }}
                    />
                  </span>
                )}
              </article>
            );
          })}
        </div>

        {/* Mobile / tablet: stacked cards */}
        <div className="mt-12 grid gap-4 md:grid-cols-3 lg:hidden">
          {steps.map((s, i) => {
            const ph = photos[s.image];
            return (
              <Reveal key={s.word} delay={i * 0.06}>
                <article className="overflow-hidden rounded-[28px] border border-dashed border-line-strong bg-night-2">
                  <div className="relative aspect-[4/3] md:aspect-[4/5]">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" style={{ objectPosition: ph.focus }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-night-2 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-ink/50 px-3 py-1 text-[0.8rem] font-semibold tabular text-white backdrop-blur">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-6 pt-2">
                    <h3 className="flex items-center gap-3 text-[2rem] font-bold tracking-[-0.03em] text-white">
                      <Icon name={s.icon} size={22} className="text-signal-hover" />
                      {s.word}
                      <span className="-ml-3 text-signal-hover">.</span>
                    </h3>
                    <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{s.body}</p>
                    <div className="mt-5">
                      <Points points={s.points} />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
