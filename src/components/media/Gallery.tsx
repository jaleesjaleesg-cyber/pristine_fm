"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { Photo } from "@/content/media";
import { Icon } from "@/components/ui/Icon";
import { getLenis } from "@/components/providers/Providers";

export type GalleryItem = Photo & { caption: string; className?: string };

/** Bento grid of photos that open in an accessible, keyboard-driven lightbox. */
export function Gallery({ items, children }: { items: GalleryItem[]; children?: React.ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) return;
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const current = index !== null ? items[index] : null;

  return (
    <>
      <div className="grid grid-flow-row-dense auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
        {children}
        {items.map((it, i) => (
          <motion.button
            key={it.src}
            type="button"
            onClick={(e) => {
              lastTrigger.current = e.currentTarget;
              setIndex(i);
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.06 }}
            className={cn("group relative overflow-hidden rounded-xl bg-night-2 text-left", it.className)}
            aria-label={`Open photo: ${it.caption}`}
          >
            <Image
              src={it.src}
              alt={it.alt}
              fill
              sizes="(min-width:768px) 25vw, 50vw"
              className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
              style={{ objectPosition: it.focus }}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
            <span className="absolute bottom-3 left-3 right-12 text-sm font-medium leading-snug text-white">{it.caption}</span>
            <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
              <Icon name="expand" size={14} />
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[95] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.figure
              key={current.src}
              className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="(min-width:1024px) 70vw, 100vw"
                className="max-h-[78vh] w-auto rounded-lg object-contain"
              />
              <figcaption className="mt-4 text-center text-sm text-muted">
                {current.caption}
                <span className="ml-3 tabular text-faint">
                  {index! + 1} / {items.length}
                </span>
              </figcaption>
            </motion.figure>
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-white hover:bg-white/10"
              aria-label="Close photo viewer"
            >
              <Icon name="close" size={22} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong text-white hover:bg-white/10 md:left-6"
              aria-label="Previous photo"
            >
              <Icon name="chevronLeft" size={22} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong text-white hover:bg-white/10 md:right-6"
              aria-label="Next photo"
            >
              <Icon name="chevronRight" size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
