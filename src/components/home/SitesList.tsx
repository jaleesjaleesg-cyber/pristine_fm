"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useRef, useState, type PointerEvent } from "react";
import { photos, type PhotoKey } from "@/content/media";
import { SectionHeading } from "@/components/home/classic/Section";
import { Icon } from "@/components/ui/Icon";

const sites: { title: string; body: string; href: string; image: PhotoKey }[] = [
  { title: "Construction sites", body: "Overnight, weekend and holiday-shutdown cover protecting excavators, generators, fuel bowsers, copper cable and site cabins.", href: "/construction-site-security/", image: "dogUnitDusk" },
  { title: "Industrial & logistics yards", body: "Foot patrols across distribution hubs, loading bays, parked HGV trailers, container yards and perimeter fencing.", href: "/manned-guarding/", image: "patrolVanGate" },
  { title: "Vacant commercial units", body: "Visible boundary patrols and logged external inspections around empty warehouses, offices, pubs and redevelopment sites.", href: "/vacant-property-security/", image: "dogUnitNissan" },
  { title: "Commercial estates", body: "Out-of-hours perimeter, service-yard and car-park patrols across business parks and multi-tenant industrial estates.", href: "/commercial-property-security/", image: "dogUnitAudi" },
  { title: "Utility & solar sites", body: "Wide-area perimeter patrols for solar farms, substations, water works, telecoms sites and rural enabling-works boundaries.", href: "/patrol-dogs/", image: "dogUnitVan" },
  { title: "Retail parks & dealerships", body: "High-visibility night patrols protecting vehicle forecourts, storage compounds, retail units and service yards.", href: "/static-site-security/", image: "handlerStreet" },
];

export function SitesList() {
  const [active, setActive] = useState<number | null>(null);
  const area = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = area.current!.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <section aria-labelledby="sites-title" className="relative bg-bone py-20 text-graphite md:py-28 lg:py-32">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="sites-title"
            tone="light"
            eyebrow="Industries & sites"
            index="06"
            title="Sites we protect"
            className="lg:col-span-7"
          />
          <p className="text-lg leading-relaxed text-graphite-muted lg:col-span-5">
            Canine security is most effective on large, isolated, high-risk or out-of-hours sites where physical perimeter
            cover and rapid detection matter.
          </p>
        </div>

        <div ref={area} onPointerMove={onMove} onPointerLeave={() => setActive(null)} className="relative mt-14">
          <ul className="border-t border-graphite/15">
            {sites.map((s, i) => (
              <li key={s.title} className="border-b border-graphite/15">
                <Link
                  href={s.href}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid items-center gap-3 py-7 md:grid-cols-[80px_1fr_1.2fr_48px] md:gap-8 md:py-9"
                >
                  <span className="font-label-classic tabular text-graphite-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display-classic text-[clamp(1.6rem,1.1rem+1.8vw,2.6rem)] leading-none transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-signal">
                    {s.title}
                  </span>
                  <span className="text-[0.98rem] leading-relaxed text-graphite-muted">{s.body}</span>
                  <span className="hidden h-12 w-12 items-center justify-center rounded-full border border-graphite/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-white md:flex">
                    <Icon name="arrowUpRight" size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Cursor-following preview (fine pointers only) */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-10 hidden [@media(hover:hover)]:block"
            style={{ x: sx, y: sy }}
          >
            <AnimatePresence>
              {active !== null && (
                <motion.div
                  key={active}
                  className="relative -ml-[140px] -mt-[200px] h-[260px] w-[220px] overflow-hidden rounded-xl shadow-[0_40px_80px_-20px_rgb(0_0_0/0.5)]"
                  initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image
                    src={photos[sites[active].image].src}
                    alt=""
                    fill
                    sizes="220px"
                    className="object-cover"
                    style={{ objectPosition: photos[sites[active].image].focus }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
