"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, DESKTOP_MOTION, connectScrollTrigger } from "@/lib/gsap";
import { photos } from "@/content/media";
import { ButtonLink } from "@/components/home/classic/Button";
import { Eyebrow } from "@/components/home/classic/Section";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";

const capabilities = [
  "Perimeter patrols",
  "Plant & fuel compounds",
  "Lock-up checks",
  "Overnight cover",
  "Vacant property",
  "Guarding support",
];

export function CinematicBand() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const disconnect = connectScrollTrigger();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const frame = el.querySelector("[data-frame]");
      const img = el.querySelector("[data-img]");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 85%", end: "center 45%", scrub: 0.6 },
      });
      tl.fromTo(frame, { clipPath: "inset(14% 10% 14% 10% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" }, 0);
      tl.fromTo(img, { scale: 1.25 }, { scale: 1, ease: "none" }, 0);
      return () => tl.scrollTrigger?.kill();
    });
    mm.add(DESKTOP_MOTION, () => {
      const t = gsap.to(el.querySelector("[data-caption]"), {
        yPercent: -30,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
      return () => t.scrollTrigger?.kill();
    });
    return () => {
      mm.revert();
      disconnect();
    };
  }, []);

  const ph = photos.handlerNightBond;

  return (
    <section ref={root} aria-labelledby="band-title" className="relative bg-night">
      <div data-frame className="relative h-[85svh] min-h-[560px] overflow-hidden [clip-path:inset(0)]">
        <div data-img className="absolute inset-0 will-change-transform">
          <Image src={ph.src} alt={ph.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: "50% 40%" }} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-night via-ink/40 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />
        <div data-caption className="wrap absolute inset-x-0 bottom-[12%]">
          <p className="font-label-classic text-steel-light">One K9 service</p>
          <p className="mt-4 max-w-3xl font-display-classic text-[clamp(2.2rem,1.2rem+4.4vw,5.4rem)] leading-[0.95] tracking-[-0.035em] text-white">
            Cover built around your site.
          </p>
        </div>
      </div>

      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal y={12}>
            <Eyebrow index="02">Dog handling</Eyebrow>
          </Reveal>
          <h2 id="band-title" className="mt-5 font-display-classic text-[clamp(2.1rem,1.3rem+3.2vw,3.9rem)] text-balance text-white">
            <SplitWords text="Professional dog handling. Practical site protection." />
          </h2>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-muted">
              Our trained patrol dogs, worked by SIA licensed handlers holding the NASDU Level 2 Award for Security Dog
              Handlers, cover fence lines, compounds and access points. Each team works to the risks, layout and operating
              hours of your site.
            </p>
          </Reveal>
          <Stagger as="ul" className="mt-8 grid grid-cols-2 gap-x-6 border-t border-line">
            {capabilities.map((c) => (
              <StaggerItem as="li" key={c} className="flex items-center gap-3 border-b border-line py-4 text-white">
                <Icon name="check" size={18} className="text-signal" /> {c}
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2} className="mt-9">
            <ButtonLink href="/k9-security/" arrow>
              Explore K9 security
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
