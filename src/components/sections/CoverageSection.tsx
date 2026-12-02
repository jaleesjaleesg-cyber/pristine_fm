"use client";

import { useRef, useState } from "react";
import { useScroll } from "motion/react";
import { coverageAreas, offices } from "@/content/site";
import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { LazyCoverage } from "@/components/three/LazyCoverage";

export function CoverageSection({ index }: { index?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "center center"] });

  return (
    <section aria-labelledby="coverage-title" className="relative overflow-hidden border-t border-line bg-night py-24 md:py-32 lg:py-40">
      <div className="wrap relative grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionHeading
            id="coverage-title"
            eyebrow="UK coverage"
            index={index}
            title="Local teams. National reach."
            lede="Trained officers and handlers ready to deploy across England and Scotland, from Aberdeen to Bristol and Norwich, backed by experienced management."
          />
          <Reveal delay={0.1}>
            <ul className="mt-12 grid grid-cols-2 gap-x-6 border-t border-line sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3" aria-label="Coverage areas">
              {coverageAreas.map((a) => (
                <li key={a}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(a)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(a)}
                    onBlur={() => setActive(null)}
                    aria-pressed={active === a}
                    className={cn(
                      "flex w-full items-center gap-2.5 border-b border-line py-3 text-left text-[0.95rem] transition-colors",
                      active === a ? "text-white" : "text-muted hover:text-white",
                    )}
                  >
                    <span className={cn("h-1.5 w-1.5 shrink-0 transition-colors", active === a ? "bg-signal" : "bg-faint")} />
                    {a}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-3">
              {offices.map((o) => (
                <li key={o.city} className="bg-night p-4">
                  <p className="flex items-center gap-2 font-label text-white">
                    <span className="h-2 w-2 rotate-45 border border-white/80" aria-hidden="true" /> {o.city}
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
        <div ref={stage} className="lg:col-span-7">
          <LazyCoverage active={active} onHover={setActive} progress={scrollYProgress} className="h-[560px] md:h-[640px] lg:h-[720px]" />
          <div className="mt-2 flex items-center justify-center gap-6 font-label text-faint">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 bg-signal" /> Coverage area
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rotate-45 border border-white/80" /> Office
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
