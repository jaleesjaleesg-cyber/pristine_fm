"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { photos } from "@/content/media";
import type { Post } from "@/content/posts";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import { QuoteCta } from "@/components/sections/shared";

export type BlogPostSummary = Omit<Post, "html"> & { date: string };

const INTRO_COPY =
  "Practical UK site security guides from the Pristine FM operations team: K9 patrol dogs, construction site security, Guard Dogs Act compliance, vacant property and waking watch.";

const BREADCRUMB_ITEMS = [
  { name: "Home", path: "/" },
  { name: "Blog & News", path: "/blogs/" },
];

function useBlogFilters(posts: BlogPostSummary[]) {
  const cats = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  const [featured, ...rest] = list;
  const countFor = (c: string) => (c === "All" ? posts.length : posts.filter((p) => p.category === c).length);
  return { cats, cat, setCat, list, featured, rest, countFor };
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic (Obsidian Dark + Crimson CTAs)
   ────────────────────────────────────────────────────────────────────────── */

function ClassicBlogIndex({ posts }: { posts: BlogPostSummary[] }) {
  const { cats, cat, setCat, featured, rest, countFor } = useBlogFilters(posts);
  if (!featured) return null;
  const featuredPhoto = photos[featured.cover];

  return (
    <>
      <section className="relative overflow-hidden bg-night pb-20 md:pb-28">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,#000,transparent_60%)]"
        />
        <div className="wrap relative pt-[calc(var(--header-h)+40px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+56px)]">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-label text-[#a8a8a8]">
              <li className="flex items-center gap-2">
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <span aria-current="page" className="text-white">
                  Blog &amp; News
                </span>
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>Practical buyer guides</Eyebrow>
              <h1 className="mt-6 font-display text-[clamp(2.6rem,1.5rem+4.6vw,5.4rem)] text-white">
                <SplitWords text="Security Blog & News" immediate delay={0.1} />
              </h1>
            </div>
            <Reveal immediate delay={0.3} className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-[#b5b5b5]">{INTRO_COPY}</p>
            </Reveal>
          </div>

          <div className="mt-14">
            <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2">
              {cats.map((c) => {
                const on = cat === c;
                return (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setCat(c)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      on
                        ? "border-cta bg-cta text-white"
                        : "border-line-strong bg-night-2 text-[#c2c2c2] hover:border-white/40 hover:text-white",
                    )}
                  >
                    {c}
                    <span className="ml-2 tabular opacity-80">{countFor(c)}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Link
                  href={`/${featured.slug}/`}
                  className="group mt-10 grid overflow-hidden rounded-2xl border border-line bg-night-2 transition-colors hover:border-line-strong lg:grid-cols-2"
                >
                  <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[400px]">
                    <Image
                      src={featuredPhoto.src}
                      alt=""
                      fill
                      preload
                      sizes="(min-width:1024px) 50vw, 100vw"
                      className="photo-grade photo-grade-hover object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                      style={{ objectPosition: featuredPhoto.focus }}
                    />
                  </div>
                  <div className="flex flex-col justify-center p-7 md:p-12">
                    <p className="flex flex-wrap items-center gap-3 text-sm text-[#b3b3b3]">
                      <span className="rounded-full bg-cta px-3 py-1 font-label text-[0.64rem] text-white">Latest</span>
                      <span>
                        {featured.category} · {featured.date}
                        {featured.readMinutes ? ` · ${featured.readMinutes} min read` : ""}
                      </span>
                    </p>
                    <h2 className="mt-5 font-display text-[clamp(1.7rem,1.2rem+1.6vw,2.6rem)] leading-tight text-white transition-colors group-hover:text-steel-light">
                      {featured.title}
                    </h2>
                    {featured.description && (
                      <p className="mt-4 text-[1.03rem] leading-relaxed text-[#b3b3b3]">{featured.description}</p>
                    )}
                    <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white">
                      Read guide <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>

                <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((p, i) => {
                    const ph = photos[p.cover];
                    return (
                      <motion.li
                        key={p.slug}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.05 }}
                      >
                        <Link
                          href={`/${p.slug}/`}
                          className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-night-2 transition-colors hover:border-line-strong"
                        >
                          <div className="relative aspect-[16/10] overflow-hidden">
                            <Image
                              src={ph.src}
                              alt=""
                              fill
                              sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                              className="photo-grade photo-grade-hover object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                              style={{ objectPosition: ph.focus }}
                            />
                            <span className="absolute inset-0 bg-gradient-to-t from-night-2/85 via-transparent to-transparent" />
                            <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 font-label text-[0.62rem] text-white backdrop-blur">
                              {p.category}
                            </span>
                          </div>
                          <div className="flex flex-1 flex-col p-6">
                            <p className="font-label text-[0.68rem] text-[#b3b3b3]">
                              {p.date}
                              {p.readMinutes ? ` · ${p.readMinutes} min read` : ""}
                            </p>
                            <h3 className="mt-3 text-lg font-bold leading-snug text-white transition-colors group-hover:text-steel-light">
                              {p.title}
                            </h3>
                            {p.description && (
                              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#b3b3b3]">{p.description}</p>
                            )}
                            <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-white">
                              Read guide{" "}
                              <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
                            </span>
                          </div>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <QuoteCta title="Need a site covered tonight?" image="dogUnitDusk" />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme Dispatcher
   ────────────────────────────────────────────────────────────────────────── */

export function BlogIndex({ posts }: { posts: BlogPostSummary[] }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(BREADCRUMB_ITEMS)} />
      <ClassicBlogIndex posts={posts} />
    </>
  );
}
