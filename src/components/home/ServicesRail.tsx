"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { photos, type PhotoKey } from "@/content/media";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

export type RailItem = { href: string; title: string; summary: string; image: PhotoKey; tag: string };

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Service index: a filterable list of every service. On desktop, hovering or
 * focusing a row swaps the sticky preview card beside it; on touch, each row
 * carries its own thumbnail and summary.
 */
export function ServicesRail({ items }: { items: RailItem[] }) {
  const tags = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.tag)))], [items]);
  const [tag, setTag] = useState("All");
  const shown = tag === "All" ? items : items.filter((i) => i.tag === tag);
  const [activeHref, setActiveHref] = useState(items[0]?.href);
  const active = shown.find((i) => i.href === activeHref) ?? shown[0];
  const activeIndex = items.indexOf(active);

  const pick = (t: string) => {
    setTag(t);
    const first = t === "All" ? items[0] : items.find((i) => i.tag === t);
    if (first) setActiveHref(first.href);
  };

  return (
    <section aria-labelledby="rail-title" className="relative overflow-hidden bg-ink py-20 md:py-28">

      <div className="wrap relative">
        {/* Heading + filters */}
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal y={16} className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-dashed border-line-strong py-1.5 pl-3 pr-4 text-[0.85rem] font-medium text-muted">
              <Icon name="shield" size={15} className="text-signal-hover" />
              Beyond the dogs
            </p>
            <h2 id="rail-title" className="mt-6 text-[clamp(2.2rem,1.3rem+3.2vw,4.2rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white">
              Every kind of site, <span className="text-signal-hover">covered</span>
            </h2>
          </Reveal>

          <Reveal y={16} delay={0.1} className="flex flex-wrap items-center gap-3">
            <div role="group" aria-label="Filter services" className="flex flex-wrap gap-1 rounded-full border border-line-strong bg-night p-1">
              {tags.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={tag === t}
                  onClick={() => pick(t)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[0.82rem] font-semibold transition-colors duration-300",
                    tag === t ? "text-ink" : "text-muted hover:text-white",
                  )}
                >
                  {tag === t && (
                    <motion.span layoutId="rail-filter" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  )}
                  <span className="relative">{t}</span>
                </button>
              ))}
            </div>
            <Link
              href="/services/"
              className="group inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[0.88rem] font-semibold text-white transition-colors hover:border-white/50"
            >
              All services
              <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Index */}
          <ul className="border-t border-dashed border-line-strong lg:col-span-7">
            <AnimatePresence initial={false} mode="popLayout">
              {shown.map((it) => {
                const ph = photos[it.image];
                const on = it.href === active?.href;
                const n = items.indexOf(it) + 1;
                return (
                  <motion.li
                    key={it.href}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="border-b border-dashed border-line-strong"
                  >
                    <Link
                      href={it.href}
                      onMouseEnter={() => setActiveHref(it.href)}
                      onFocus={() => setActiveHref(it.href)}
                      className={cn(
                        "group relative flex items-center gap-4 rounded-2xl px-3 py-4 transition-colors duration-300 sm:gap-6 sm:px-4 sm:py-5",
                        on && "lg:bg-white/[0.035]",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute left-0 top-1/2 hidden h-8 w-[3px] -translate-y-1/2 rounded-full bg-signal transition-[opacity,transform] duration-300 lg:block",
                          on ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0",
                        )}
                      />
                      <span className="hidden w-7 shrink-0 text-[0.82rem] font-semibold tabular text-faint sm:block">
                        {String(n).padStart(2, "0")}
                      </span>

                      {/* Touch: thumbnail */}
                      <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl lg:hidden">
                        <Image src={ph.src} alt="" fill sizes="64px" className="object-cover" style={{ objectPosition: ph.focus }} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            "block text-[1.3rem] font-bold leading-tight tracking-[-0.02em] transition-[color,transform] duration-500 ease-out-expo sm:text-[1.6rem]",
                            on ? "text-white lg:translate-x-1.5" : "text-white lg:text-white/55",
                          )}
                        >
                          {it.title}
                        </span>
                        <span className="mt-1 line-clamp-2 block text-[0.88rem] leading-snug text-muted lg:hidden">{it.summary}</span>
                      </span>

                      <span className="hidden rounded-full border border-white/15 px-3 py-1 text-[0.75rem] font-medium text-muted sm:block">
                        {it.tag}
                      </span>
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out-expo",
                          on ? "border-signal bg-signal text-white lg:rotate-45" : "border-white/15 text-white/70",
                        )}
                      >
                        <Icon name="arrowUpRight" size={17} />
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>

          {/* Desktop preview */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(var(--header-h)+var(--topbar-h)+28px)]">
              {active && (
                <Link
                  href={active.href}
                  className="group relative block aspect-[4/5] max-h-[calc(100svh-var(--header-h)-var(--topbar-h)-80px)] w-full overflow-hidden rounded-[28px] border border-white/10 bg-night-2"
                >
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={active.href}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: EASE }}
                    >
                      <Image
                        src={photos[active.image].src}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 40vw, 0px"
                        className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                        style={{ objectPosition: photos[active.image].focus }}
                      />
                    </motion.div>
                  </AnimatePresence>
                  <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />

                  <span className="absolute inset-x-6 top-6 flex items-center justify-between">
                    <span className="rounded-full border border-white/20 bg-ink/50 px-3 py-1 text-[0.78rem] font-medium text-white backdrop-blur">
                      {active.tag}
                    </span>
                    <span className="text-[0.82rem] font-semibold tabular text-white/70">
                      {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                    </span>
                  </span>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={active.href}
                      className="absolute inset-x-0 bottom-0 block p-7"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      <span className="block text-[2rem] font-bold leading-tight tracking-[-0.025em] text-white">{active.title}</span>
                      <span className="mt-3 block max-w-md text-[0.98rem] leading-relaxed text-white/75">{active.summary}</span>
                      <span className="mt-6 inline-flex h-12 items-center gap-3 rounded-full bg-white pl-5 pr-1.5 text-[0.9rem] font-semibold text-ink">
                        Find out more
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-signal text-white transition-transform duration-300 group-hover:translate-x-0.5">
                          <Icon name="arrowRight" size={16} />
                        </span>
                      </span>
                    </motion.span>
                  </AnimatePresence>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
