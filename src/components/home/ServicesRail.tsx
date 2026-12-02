"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, DESKTOP_MOTION, connectScrollTrigger } from "@/lib/gsap";
import { photos, type PhotoKey } from "@/content/media";
import { Eyebrow } from "@/components/home/classic/Section";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/home/classic/Button";

export type RailItem = { href: string; title: string; summary: string; image: PhotoKey; tag: string };

/** Horizontal service rail: pinned and scroll-driven on desktop, swipeable on touch. */
export function ServicesRail({ items }: { items: RailItem[] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    const disconnect = connectScrollTrigger();
    const mm = gsap.matchMedia();
    mm.add(DESKTOP_MOTION, () => {
      const distance = () => tr.scrollWidth - window.innerWidth + 80;
      const tween = gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el.querySelector("[data-rail-pin]"),
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => progress.current && gsap.set(progress.current, { scaleX: self.progress }),
        },
      });
      // Cards lean slightly into the direction of travel.
      const cards = gsap.utils.toArray<HTMLElement>("[data-rail-card]", tr);
      cards.forEach((c) => {
        gsap.fromTo(
          c.querySelector("[data-rail-img]"),
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: c,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });
      return () => {
        tween.scrollTrigger?.kill();
        ScrollTrigger.getAll().forEach((t) => t.vars.containerAnimation === tween && t.kill());
      };
    });
    return () => {
      mm.revert();
      disconnect();
    };
  }, []);

  return (
    <section ref={root} aria-labelledby="rail-title" className="relative bg-ink">
      <div data-rail-pin className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-20 lg:py-0">
        <div className="wrap flex flex-wrap items-end justify-between gap-6 lg:pt-[var(--header-h)]">
          <div className="max-w-2xl">
            <Eyebrow index="04">Beyond the dogs</Eyebrow>
            <h2 id="rail-title" className="mt-5 font-display-classic text-[clamp(2.1rem,1.3rem+3.2vw,3.9rem)] text-white">
              Every kind of site, covered
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <span className="hidden h-px w-40 overflow-hidden bg-line-strong lg:block" aria-hidden="true">
              <span ref={progress} className="block h-full origin-left scale-x-0 bg-signal" />
            </span>
            <ButtonLink href="/services/" variant="outline" size="sm" arrow>
              All services
            </ButtonLink>
          </div>
        </div>

        <div
          ref={track}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] pb-4 lg:w-max lg:snap-none lg:overflow-visible lg:pb-0 motion-reduce:lg:w-auto motion-reduce:lg:overflow-x-auto"
        >
          {items.map((it, i) => {
            const ph = photos[it.image];
            return (
              <Link
                key={it.href}
                href={it.href}
                data-rail-card
                className="group relative flex h-[62svh] min-h-[440px] w-[82vw] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl border border-line bg-night-2 sm:w-[46vw] lg:h-[60vh] lg:w-[30vw] xl:w-[25vw]"
              >
                <div data-rail-img className="absolute -inset-x-[10%] inset-y-0">
                  <Image
                    src={ph.src}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 30vw, 82vw"
                    className="object-cover opacity-75 transition-[opacity,transform] duration-1000 ease-out-expo group-hover:scale-105 group-hover:opacity-95"
                    style={{ objectPosition: ph.focus }}
                  />
                </div>
                <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
                <span className="absolute left-6 top-6 flex items-center gap-3">
                  <span className="font-label-classic tabular text-white/80">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rounded-full border border-white/20 bg-ink/40 px-2.5 py-1 font-label-classic text-[0.6rem] text-white/80 backdrop-blur">
                    {it.tag}
                  </span>
                </span>
                <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-ink/40 text-white backdrop-blur transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal">
                  <Icon name="arrowUpRight" size={18} />
                </span>
                <span className="relative p-6 md:p-7">
                  <span className="block font-display-classic text-[1.7rem] leading-tight text-white">{it.title}</span>
                  <span className="mt-3 block max-w-sm text-[0.95rem] leading-relaxed text-muted">{it.summary}</span>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    Find out more <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            );
          })}
          <span className="w-px shrink-0 lg:w-[10vw]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
