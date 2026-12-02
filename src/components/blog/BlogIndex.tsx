"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { photos } from "@/content/media";
import { Icon } from "@/components/ui/Icon";
import { PostCardClient } from "./PostCardClient";
import type { Post } from "@/content/posts";

type Lite = Omit<Post, "html"> & { date: string };

export function BlogIndex({ posts }: { posts: Lite[] }) {
  const cats = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  const [featured, ...rest] = list;
  const ph = photos[featured.cover];

  return (
    <>
      <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              cat === c ? "border-signal bg-signal text-white" : "border-line-strong text-muted hover:border-white/40 hover:text-white",
            )}
          >
            {c}
            <span className="ml-2 tabular opacity-60">{c === "All" ? posts.length : posts.filter((p) => p.category === c).length}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={cat} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <Link
            href={`/${featured.slug}/`}
            className="group mt-10 grid overflow-hidden rounded-2xl border border-line bg-night-2 transition-colors hover:border-line-strong lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={ph.src}
                alt=""
                fill
                priority
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                style={{ objectPosition: ph.focus }}
              />
            </div>
            <div className="flex flex-col justify-center p-7 md:p-12">
              <p className="flex flex-wrap items-center gap-3 text-sm text-faint">
                <span className="rounded-full bg-signal px-3 py-1 font-label text-[0.62rem] text-white">Latest</span>
                {featured.category} · {featured.date}
                {featured.readMinutes ? ` · ${featured.readMinutes} min read` : ""}
              </p>
              <h2 className="mt-5 font-display text-[clamp(1.7rem,1.2rem+1.6vw,2.6rem)] leading-tight text-white transition-colors group-hover:text-steel-light">
                {featured.title}
              </h2>
              {featured.description && <p className="mt-4 text-lg leading-relaxed text-muted">{featured.description}</p>}
              <span className="mt-8 inline-flex items-center gap-2 font-semibold text-white">
                Read guide <Icon name="arrowRight" size={18} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <motion.li
                key={p.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.06 }}
              >
                <PostCardClient post={p} />
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
