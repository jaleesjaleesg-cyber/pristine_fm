"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { coverageAreas, offices } from "@/content/site";
import { cn } from "@/lib/cn";
import { CoverageMap } from "@/components/sections/CoverageMap";
import { SectionHeading } from "@/components/home/classic/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";

export function CoverageSection({ index }: { index?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: mapRef, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [48, 8]);
  const rotateZ = useTransform(scrollYProgress, [0, 1], [-8, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  return (
    <section aria-labelledby="coverage-title" className="relative overflow-hidden bg-ink py-20 md:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(42_106_152/0.18),transparent_65%)]"
      />
      <div className="wrap relative grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <SectionHeading
            id="coverage-title"
            eyebrow="UK coverage"
            index={index}
            title="Local teams. National reach."
            lede="Large pools of trained officers and handlers ready to deploy across England and Scotland, from Aberdeen to Bristol and Norwich, backed by experienced management."
          />
          <Reveal delay={0.1}>
            <ul className="mt-10 grid grid-cols-2 gap-x-6 sm:grid-cols-3" aria-label="Coverage areas">
              {coverageAreas.map((a) => (
                <li key={a}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(a)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(a)}
                    onBlur={() => setActive(null)}
                    className={cn(
                      "flex w-full items-center gap-2.5 border-b border-line py-3 text-left text-[0.95rem] transition-colors",
                      active === a ? "text-white" : "text-muted",
                    )}
                  >
                    <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full transition-colors", active === a ? "bg-signal" : "bg-faint")} />
                    {a}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {offices.map((o) => (
                <li key={o.city} className="rounded-lg border border-line bg-night/60 p-4">
                  <p className="flex items-center gap-2 font-label-classic text-white">
                    <Icon name="pin" size={15} className="text-signal" /> {o.city}
                  </p>
                  <address className="mt-2 text-sm not-italic leading-relaxed text-faint">
                    {o.lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div ref={mapRef} className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:col-start-8" style={{ perspective: 1200 }}>
          <motion.div style={reduce ? undefined : { rotateX, rotateZ, scale, transformOrigin: "50% 70%" }}>
            <CoverageMap active={active} onHover={setActive} />
          </motion.div>
          <div className="mt-4 flex items-center justify-center gap-6 text-xs text-faint">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-signal" /> Coverage area
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rotate-45 border border-white/70" /> Office
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
