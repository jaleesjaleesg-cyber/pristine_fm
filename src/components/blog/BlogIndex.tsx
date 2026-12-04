"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { photos } from "@/content/media";
import { accreditations, contact, pricing, whatsappLink } from "@/content/site";
import type { Post } from "@/content/posts";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import { QuoteCta } from "@/components/sections/shared";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

export type BlogPostSummary = Omit<Post, "html"> & { date: string };

const WRAP_EDITORIAL = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
const WRAP_SWISS = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
const CORPORATE_HEADING =
  "font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] font-bold tracking-[-0.025em]";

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
            <Reveal delay={0.3} className="lg:col-span-5">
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
   Theme 2: Minimal (Warm Alabaster Literary Journal)
   ────────────────────────────────────────────────────────────────────────── */

function MinimalBlogIndex({ posts }: { posts: BlogPostSummary[] }) {
  const { cats, cat, setCat, featured, rest, countFor } = useBlogFilters(posts);
  if (!featured) return null;
  const featuredPhoto = photos[featured.cover];

  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
      {/* Serene Literary Journal Masthead */}
      <header className="border-b border-[#E6E4DE] bg-[#FAF9F6] pb-12 pt-10 lg:pb-16 lg:pt-14">
        <div className={WRAP_EDITORIAL}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#5C5C5C]">
              <li>
                <Link href="/" className="transition-colors hover:text-[#171717]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#171717]">
                Blog &amp; News
              </li>
            </ol>
          </nav>

          <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#5C5C5C]">
                Operations Journal · Practical UK Buyer Guides
              </p>
              <h1
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2.5rem,1.4rem+3.4vw,4.3rem)] leading-[1.05] text-balance text-[#171717]",
                )}
              >
                Security Blog &amp; News
              </h1>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[#E6E4DE] lg:pl-8">
              <p className="text-[1.02rem] leading-[1.72] text-[#4A4A4A]">{INTRO_COPY}</p>
              <p className="mt-4 font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                {posts.length} published guides · Written by Pristine FM operations
              </p>
            </div>
          </div>

          {/* Clean Category Underline Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter by category"
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-[#E6E4DE] pt-2"
          >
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
                    "relative -mb-px border-b-2 py-3 text-[0.94rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]",
                    on
                      ? "border-[#171717] font-semibold text-[#171717]"
                      : "border-transparent font-normal text-[#5C5C5C] hover:border-[#D6D3CB] hover:text-[#171717]",
                  )}
                >
                  {c}
                  <span className="ml-2 font-mono text-[0.75rem] tabular text-[#5C5C5C]">{countFor(c)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Featured Story + Hairline-Divided Literary Reading Index */}
      <section className="bg-[#FAF9F6] py-14 lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <AnimatePresence mode="wait">
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Featured Horizontal White Editorial Story Card */}
              <Link
                href={`/${featured.slug}/`}
                className="group grid overflow-hidden rounded-xl border border-[#E6E4DE] bg-[#FFFFFF] transition-colors hover:border-[#B8B4AA] lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F3F1EC] lg:col-span-7 lg:aspect-auto lg:min-h-[410px]">
                  <Image
                    src={featuredPhoto.src}
                    alt=""
                    fill
                    preload
                    sizes="(min-width:1024px) 58vw, 100vw"
                    className="object-cover [filter:saturate(0.86)_contrast(1.03)] transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
                    style={{ objectPosition: featuredPhoto.focus }}
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5 lg:p-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                      <span className="rounded border border-[#E6E4DE] bg-[#F3F1EC] px-2.5 py-0.5 font-medium text-[#171717]">
                        Featured
                      </span>
                      <span>{featured.category}</span>
                    </div>
                    <h2
                      className={cn(
                        SERIF,
                        "mt-5 text-[clamp(1.65rem,1.25rem+1.3vw,2.35rem)] leading-[1.12] text-[#171717] transition-colors group-hover:text-[#4A4A4A]",
                      )}
                    >
                      {featured.title}
                    </h2>
                    {featured.description && (
                      <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#4A4A4A]">{featured.description}</p>
                    )}
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-[#E6E4DE] pt-5">
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                      {featured.date}
                      {featured.readMinutes ? ` · ${featured.readMinutes} min read` : ""}
                    </span>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#171717] underline-offset-4 group-hover:underline">
                      Read story <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>

              {/* Hairline-Divided Literary Reading Index */}
              {rest.length > 0 && (
                <div className="mt-14">
                  <div className="flex items-baseline justify-between border-b border-[#E6E4DE] pb-4">
                    <h2 className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.11em] text-[#5C5C5C]">
                      Reading index · {cat === "All" ? "All published guides" : cat}
                    </h2>
                    <span className="font-mono text-[0.72rem] tabular text-[#5C5C5C]">{rest.length} entries</span>
                  </div>

                  <ul className="divide-y divide-[#E6E4DE] border-b border-[#E6E4DE]">
                    {rest.map((p, idx) => {
                      const ph = photos[p.cover];
                      return (
                        <li key={p.slug}>
                          <Link
                            href={`/${p.slug}/`}
                            className="group grid items-center gap-6 py-7 transition-colors hover:bg-[#FFFFFF]/70 md:grid-cols-12 md:px-3"
                          >
                            <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[#E6E4DE] bg-[#F3F1EC] md:col-span-3">
                              <Image
                                src={ph.src}
                                alt=""
                                fill
                                sizes="(min-width:768px) 25vw, 100vw"
                                className="object-cover [filter:saturate(0.86)_contrast(1.02)] transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                                style={{ objectPosition: ph.focus }}
                              />
                            </div>
                            <div className="md:col-span-6">
                              <p className="font-mono text-[0.7rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                                <span className="tabular">{String(idx + 2).padStart(2, "0")}</span>
                                <span className="mx-2 text-[#D6D3CB]" aria-hidden="true">
                                  ·
                                </span>
                                {p.category}
                              </p>
                              <h3
                                className={cn(
                                  SERIF,
                                  "mt-2 text-[clamp(1.3rem,1.1rem+0.6vw,1.65rem)] leading-[1.2] text-[#171717] transition-colors group-hover:text-[#4A4A4A]",
                                )}
                              >
                                {p.title}
                              </h3>
                              {p.description && (
                                <p className="mt-2.5 line-clamp-2 text-[0.94rem] leading-[1.68] text-[#4A4A4A]">
                                  {p.description}
                                </p>
                              )}
                            </div>
                            <div className="flex items-center justify-between gap-4 md:col-span-3 md:flex-col md:items-end md:text-right">
                              <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
                                {p.date}
                                {p.readMinutes ? ` · ${p.readMinutes} min` : ""}
                              </p>
                              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171717] underline-offset-4 group-hover:underline">
                                Read guide{" "}
                                <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
                              </span>
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Quiet White Consultation Card on Warm Stone Ground */}
      <section className="border-t border-[#E6E4DE] bg-[#F3F1EC] py-16 lg:py-24">
        <div className={WRAP_EDITORIAL}>
          <div className="grid items-center gap-10 rounded-xl border border-[#E6E4DE] bg-[#FFFFFF] p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.11em] text-[#5C5C5C]">
                Free site risk assessment check · Quote within 48 hours
              </p>
              <h2 className={cn(SERIF, "mt-4 text-[clamp(1.9rem,1.3rem+1.8vw,2.85rem)] leading-[1.1] text-[#171717]")}>
                Need a site covered tonight or planning ahead?
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.7] text-[#4A4A4A]">
                Speak directly with our 24/7 UK control room or arrange a complimentary site assessment for K9 patrol
                dogs, static guarding or fire safety cover.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch">
              <Link
                href="/get-a-quote/"
                data-surface="dark"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#171717] px-6 text-[0.94rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]"
              >
                Request a site quote <Icon name="arrowRight" size={16} />
              </Link>
              <a
                href={contact.phone.href}
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-[#D6D3CB] bg-[#FAF9F6] px-6 text-[0.94rem] font-medium tabular text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F3F1EC]"
              >
                <Icon name="phone" size={15} className="text-[#4A4A4A]" />
                24/7 Control Room · {contact.phone.display}
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center justify-center gap-2 text-sm font-medium text-[#4A4A4A] underline-offset-4 transition-colors hover:text-[#171717] hover:underline"
              >
                <Icon name="whatsapp" size={16} className="text-[#15803d]" /> Or message operations on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 3: Corporate (British Institutional Navy Briefing Hub)
   ────────────────────────────────────────────────────────────────────────── */

function CorporateBlogIndex({ posts }: { posts: BlogPostSummary[] }) {
  const { cats, cat, setCat, featured, rest, countFor } = useBlogFilters(posts);
  if (!featured) return null;
  const featuredPhoto = photos[featured.cover];

  return (
    <div className="bg-[#F4F6F9] text-[#3D4C61] antialiased selection:bg-[#0F1F36] selection:text-[#FFFFFF]">
      {/* Deep British Navy Institutional Briefing Header */}
      <header data-surface="dark" className="bg-[#0F1F36] py-12 text-[#FFFFFF] lg:py-16">
        <div className={WRAP_EDITORIAL}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#CBD5E1]">
              <li>
                <Link href="/" className="transition-colors hover:text-[#FFFFFF]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#FFFFFF]">
                Blog &amp; News
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#B91C1C]" />
                <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#CBD5E1]">
                  Operations Briefing Hub · UK Site Security Guidance
                </p>
              </div>
              <h1
                className={cn(
                  CORPORATE_HEADING,
                  "mt-4 text-[clamp(2.25rem,1.4rem+2.8vw,3.65rem)] leading-[1.06] text-[#FFFFFF]",
                )}
              >
                Security Blog &amp; News
              </h1>
              <p className="mt-4 max-w-2xl text-[1.02rem] leading-[1.68] text-[#CBD5E1]">{INTRO_COPY}</p>
            </div>
            <div className="rounded-lg border border-white/15 bg-white/[0.05] p-5 lg:col-span-4">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#CBD5E1]">Publication standards</p>
              <dl className="mt-3 grid grid-cols-2 gap-4 border-t border-white/15 pt-3 text-sm">
                <div>
                  <dt className="text-[#CBD5E1]">Published briefs</dt>
                  <dd className="mt-0.5 font-mono text-lg font-semibold tabular text-[#FFFFFF]">{posts.length}</dd>
                </div>
                <div>
                  <dt className="text-[#CBD5E1]">Control room</dt>
                  <dd className="mt-0.5">
                    <a
                      href={contact.phone.href}
                      className="font-mono text-base font-semibold tabular text-[#FFFFFF] underline-offset-4 hover:underline"
                    >
                      {contact.phone.display}
                    </a>
                  </dd>
                </div>
              </dl>
              <p className="mt-3 border-t border-white/15 pt-3 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#CBD5E1]">
                SIA Approved Contractor · NASDU {accreditations.nasdu.membership}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Cool Slate Body with Structured White Briefing Cards */}
      <section className="py-12 lg:py-16">
        <div className={WRAP_EDITORIAL}>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-3">
            <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2">
              {cats.map((c) => {
                const on = cat === c;
                return (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    data-surface={on ? "dark" : undefined}
                    onClick={() => setCat(c)}
                    className={cn(
                      "rounded-md border px-4 py-2 text-sm font-semibold transition-colors",
                      on
                        ? "border-[#0F1F36] bg-[#0F1F36] text-[#FFFFFF]"
                        : "border-[#DCE3EC] bg-[#F4F6F9] text-[#3D4C61] hover:border-[#0F1F36] hover:text-[#0F1F36]",
                    )}
                  >
                    {c}
                    <span className={cn("ml-2 font-mono text-xs tabular", on ? "text-[#CBD5E1]" : "text-[#4E5E75]")}>
                      {countFor(c)}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="hidden pr-2 font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#4E5E75] md:block">
              Showing {countFor(cat)} {countFor(cat) === 1 ? "briefing" : "briefings"}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Featured Corporate Briefing Card */}
              <Link
                href={`/${featured.slug}/`}
                className="group mt-8 grid overflow-hidden rounded-lg border border-[#DCE3EC] border-t-[3px] border-t-[#0F1F36] bg-[#FFFFFF] shadow-[0_2px_12px_-4px_rgba(15,31,54,0.06)] transition-colors hover:border-[#94A3B8] lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E8EEF5] lg:col-span-6 lg:aspect-auto lg:min-h-[390px]">
                  <Image
                    src={featuredPhoto.src}
                    alt=""
                    fill
                    preload
                    sizes="(min-width:1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                    style={{ objectPosition: featuredPhoto.focus }}
                  />
                </div>
                <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#B91C1C]">
                        <span className="h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                        Latest Briefing
                      </span>
                      <span className="rounded border border-[#DCE3EC] bg-[#F4F6F9] px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#0F1F36]">
                        {featured.category}
                      </span>
                    </div>
                    <h2
                      className={cn(
                        CORPORATE_HEADING,
                        "mt-4 text-[clamp(1.55rem,1.2rem+1.1vw,2.15rem)] leading-[1.16] text-[#0F1F36] transition-colors group-hover:text-[#1B3254]",
                      )}
                    >
                      {featured.title}
                    </h2>
                    {featured.description && (
                      <p className="mt-4 text-[0.98rem] leading-[1.68] text-[#3D4C61]">{featured.description}</p>
                    )}
                  </div>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE3EC] pt-5">
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-[#4E5E75]">
                      {featured.date}
                      {featured.readMinutes ? ` · ${featured.readMinutes} min read` : ""}
                    </span>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F1F36]">
                      Read briefing <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>

              {/* 3-Column Corporate Briefing Cards */}
              <ul className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((p) => {
                  const ph = photos[p.cover];
                  return (
                    <li key={p.slug}>
                      <Link
                        href={`/${p.slug}/`}
                        className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#DCE3EC] border-t-[3px] border-t-[#0F1F36] bg-[#FFFFFF] transition-colors hover:border-[#94A3B8]"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#E8EEF5]">
                          <Image
                            src={ph.src}
                            alt=""
                            fill
                            sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                            style={{ objectPosition: ph.focus }}
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-6">
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded border border-[#DCE3EC] bg-[#F4F6F9] px-2 py-0.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.07em] text-[#0F1F36]">
                              {p.category}
                            </span>
                            {p.readMinutes && (
                              <span className="font-mono text-[0.68rem] text-[#4E5E75]">{p.readMinutes} min read</span>
                            )}
                          </div>
                          <h3
                            className={cn(
                              CORPORATE_HEADING,
                              "mt-3.5 text-[1.15rem] leading-[1.28] text-[#0F1F36] transition-colors group-hover:text-[#1B3254]",
                            )}
                          >
                            {p.title}
                          </h3>
                          {p.description && (
                            <p className="mt-2.5 line-clamp-3 text-[0.9rem] leading-[1.64] text-[#3D4C61]">{p.description}</p>
                          )}
                          <div className="mt-auto flex items-center justify-between border-t border-[#DCE3EC] pt-4 text-xs">
                            <span className="font-mono text-[#4E5E75]">{p.date}</span>
                            <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F1F36]">
                              Read briefing{" "}
                              <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </AnimatePresence>

          {/* Corporate Consultation Bar */}
          <div
            data-surface="dark"
            className="mt-14 overflow-hidden rounded-lg border-t-[3px] border-t-[#B91C1C] bg-[#0F1F36] p-8 text-[#FFFFFF] md:p-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.11em] text-[#CBD5E1]">
                  24/7 UK Control Room · Free Site Risk Assessment
                </p>
                <h2 className={cn(CORPORATE_HEADING, "mt-3 text-[clamp(1.6rem,1.2rem+1.3vw,2.3rem)] text-[#FFFFFF]")}>
                  Need immediate site cover or a written tender quote?
                </h2>
                <p className="mt-3 max-w-xl text-[0.96rem] leading-[1.65] text-[#CBD5E1]">
                  Guards from {pricing.guard.from}/hr and NASDU Level 2 patrol dog teams from {pricing.dog.from}/hr.
                  Tailored written quotation delivered within 48 hours.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <Link
                  href="/get-a-quote/"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#FFFFFF] px-6 text-[0.94rem] font-semibold text-[#0F1F36] transition-colors hover:bg-[#E8EEF5]"
                >
                  Request a tailored quote <Icon name="arrowRight" size={16} />
                </Link>
                <a
                  href={contact.phone.href}
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-white/30 bg-white/[0.06] px-5 font-mono text-[0.9rem] font-semibold tabular text-[#FFFFFF] transition-colors hover:border-white hover:bg-white/[0.12]"
                >
                  <Icon name="phone" size={15} />
                  {contact.phone.display}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 4: Swiss (Stark Pure-White Collapsed-1px Architectural Publication)
   ────────────────────────────────────────────────────────────────────────── */

function SwissBlogIndex({ posts }: { posts: BlogPostSummary[] }) {
  const { cats, cat, setCat, featured, rest, countFor } = useBlogFilters(posts);
  if (!featured) return null;
  const featuredPhoto = photos[featured.cover];

  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      {/* 3-Cell Hairline Masthead + Display H1 */}
      <header className="border-b border-[#E2E2E2] bg-[#FFFFFF] pb-10 pt-8 lg:pb-14 lg:pt-12">
        <div className={WRAP_SWISS}>
          <div className="grid grid-cols-1 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 py-2.5 sm:pr-5">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              <span className="text-[#0A0A0A]">01 / BRIEFINGS</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-center sm:px-5">
              <span>ARCHIVE · {String(posts.length).padStart(2, "0")} PUBLISHED DOCUMENTS</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-end sm:pl-5">
              <a
                href={contact.phone.href}
                className="inline-flex items-center gap-2 tabular text-[#0A0A0A] transition-colors hover:text-[#C81E1E]"
              >
                <span className="text-[#525252]">CONTROL ROOM ·</span>
                <span>{contact.phone.display}</span>
              </a>
            </div>
          </div>

          <nav aria-label="Breadcrumb" className="mt-6">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#525252]">
              <li>
                <Link href="/" className="hover:text-[#0A0A0A]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#0A0A0A]">
                Blog &amp; News
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-8 border-t border-[#E2E2E2] pt-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="text-[clamp(2.5rem,1.4rem+4vw,5.1rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[#0A0A0A]">
                Security Blog &amp; News.
              </h1>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[#E2E2E2] lg:pl-8">
              <p className="text-[0.98rem] leading-[1.68] text-[#3F3F3F]">{INTRO_COPY}</p>
            </div>
          </div>

          {/* Sharp Square Filter Buttons */}
          <div role="tablist" aria-label="Filter by category" className="mt-8 flex flex-wrap gap-2">
            {cats.map((c) => {
              const on = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  data-surface={on ? "dark" : undefined}
                  onClick={() => setCat(c)}
                  className={cn(
                    "inline-flex items-center gap-2.5 rounded-none border px-4 py-2 font-mono text-[0.74rem] font-medium uppercase tracking-[0.09em] transition-colors",
                    on
                      ? "border-[#0A0A0A] bg-[#0A0A0A] text-[#FFFFFF]"
                      : "border-[#E2E2E2] bg-[#FFFFFF] text-[#3F3F3F] hover:border-[#0A0A0A] hover:text-[#0A0A0A]",
                  )}
                >
                  {on && <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />}
                  <span>{c}</span>
                  <span className={cn("tabular", on ? "text-[#D4D4D4]" : "text-[#525252]")}>
                    {String(countFor(c)).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Featured Horizontal Hairline Split + Collapsed 1px Architectural Grid */}
      <section className="py-12 lg:py-16">
        <div className={WRAP_SWISS}>
          <AnimatePresence mode="wait">
            <motion.div
              key={cat}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Featured Horizontal Hairline Split Card */}
              <Link
                href={`/${featured.slug}/`}
                className="group grid rounded-none border border-[#E2E2E2] bg-[#FFFFFF] transition-colors hover:border-[#0A0A0A] lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F7F7F7] lg:col-span-7 lg:aspect-auto lg:min-h-[410px]">
                  <Image
                    src={featuredPhoto.src}
                    alt=""
                    fill
                    preload
                    sizes="(min-width:1024px) 58vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
                    style={{ objectPosition: featuredPhoto.focus }}
                  />
                  <span
                    data-surface="dark"
                    className="absolute bottom-0 left-0 bg-[#0A0A0A] px-3.5 py-2 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#FFFFFF]"
                  >
                    DOC 01 · LEAD BRIEFING
                  </span>
                </div>
                <div className="flex flex-col justify-between border-t border-[#E2E2E2] p-7 md:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
                  <div>
                    <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                      <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                      <span className="text-[#0A0A0A]">01</span>
                      <span aria-hidden="true">/</span>
                      <span>{featured.category}</span>
                    </p>
                    <h2 className="mt-5 text-[clamp(1.6rem,1.2rem+1.3vw,2.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0A0A0A]">
                      {featured.title}
                    </h2>
                    {featured.description && (
                      <p className="mt-4 text-[0.96rem] leading-[1.68] text-[#3F3F3F]">{featured.description}</p>
                    )}
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-[#E2E2E2] pt-5 font-mono text-[0.72rem] uppercase tracking-[0.09em]">
                    <span className="text-[#525252]">
                      DOC · {featured.date}
                      {featured.readMinutes ? ` · ${featured.readMinutes} MIN` : ""}
                    </span>
                    <span className="inline-flex items-center gap-2 font-semibold text-[#0A0A0A] group-hover:text-[#C81E1E]">
                      OPEN <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>

              {/* Collapsed 1px Architectural Grid of Numbered Guides */}
              {rest.length > 0 && (
                <ul className="mt-10 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((p, idx) => {
                    const ph = photos[p.cover];
                    const num = String(idx + 2).padStart(2, "0");
                    return (
                      <li key={p.slug} className="bg-[#FFFFFF]">
                        <Link
                          href={`/${p.slug}/`}
                          className="group flex h-full flex-col rounded-none bg-[#FFFFFF] transition-colors hover:bg-[#F7F7F7]"
                        >
                          <div className="flex items-center justify-between border-b border-[#E2E2E2] px-5 py-3 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#525252]">
                            <span className="flex items-center gap-2">
                              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                              <span className="tabular font-semibold text-[#0A0A0A]">{num}</span>
                              <span>/ {p.category}</span>
                            </span>
                            {p.readMinutes && <span className="tabular">{p.readMinutes} MIN</span>}
                          </div>
                          <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E2E2E2] bg-[#F7F7F7]">
                            <Image
                              src={ph.src}
                              alt=""
                              fill
                              sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                              className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                              style={{ objectPosition: ph.focus }}
                            />
                          </div>
                          <div className="flex flex-1 flex-col p-6">
                            <h3 className="text-[1.14rem] font-bold leading-[1.24] tracking-[-0.02em] text-[#0A0A0A]">
                              {p.title}
                            </h3>
                            {p.description && (
                              <p className="mt-3 line-clamp-3 text-[0.9rem] leading-[1.64] text-[#3F3F3F]">{p.description}</p>
                            )}
                            <div className="mt-auto flex items-center justify-between border-t border-[#E2E2E2] pt-4 font-mono text-[0.69rem] uppercase tracking-[0.09em]">
                              <span className="text-[#525252]">DOC · {p.date}</span>
                              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A0A0A] group-hover:text-[#C81E1E]">
                                READ <Icon name="arrowRight" size={13} />
                              </span>
                            </div>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Stark #0A0A0A Closing Slab */}
      <section data-surface="dark" className="border-t border-[#0A0A0A] bg-[#0A0A0A] py-16 text-[#FFFFFF] lg:py-20">
        <div className={WRAP_SWISS}>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 font-mono text-[0.72rem] uppercase tracking-[0.11em] text-[#D4D4D4]">
                <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                <span>02 / DIRECT OPERATIONS DISPATCH</span>
              </p>
              <h2 className="mt-4 text-[clamp(2rem,1.4rem+2.5vw,3.4rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#FFFFFF]">
                Need a site covered tonight?
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.68] text-[#D4D4D4]">
                Arrange a free site risk assessment check and written quotation within 48 hours, or call the 24/7 UK
                control room for immediate deployment.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link
                href="/get-a-quote/"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-none bg-[#FFFFFF] px-6 text-[0.92rem] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5]"
              >
                Request quote <Icon name="arrowRight" size={15} />
              </Link>
              <a
                href={contact.phone.href}
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-none border border-white/35 bg-transparent px-5 font-mono text-[0.88rem] font-medium tabular text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-white/10"
              >
                <Icon name="phone" size={15} />
                {contact.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 5: Heritage (Deep British Pine, Warm Linen & Muted Brass)
   ────────────────────────────────────────────────────────────────────────── */

function HeritageBlogIndex({ posts }: { posts: BlogPostSummary[] }) {
  const { cats, cat, setCat, featured, rest, countFor } = useBlogFilters(posts);
  if (!featured) return null;
  const featuredPhoto = photos[featured.cover];

  return (
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
      {/* Deep British Pine Journal Banner */}
      <header data-surface="dark" className="bg-[#162420] py-14 text-[#FCFBFA] lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#B7C4BE]">
              <li>
                <Link href="/" className="transition-colors hover:text-[#FCFBFA]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#FCFBFA]">
                Blog &amp; News
              </li>
            </ol>
          </nav>

          <div className="mt-9 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]/80" />
                <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]">
                  Operations Journal · Practical Buyer Guides
                </p>
              </div>
              <h1
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.5rem,1.4rem+3.4vw,4.3rem)] leading-[1.05] text-[#FCFBFA]",
                )}
              >
                Security Blog &amp; News
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[1.02rem] leading-[1.72] text-[#D4DCD8]">{INTRO_COPY}</p>
              <p className="mt-5 border-t border-white/15 pt-4 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#B7C4BE]">
                {posts.length} guides · SIA Approved Contractor · NASDU {accreditations.nasdu.membership}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Warm Linen Body with Composed Ivory Cards */}
      <section className="bg-[#F5F3EE] py-14 lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2.5">
            {cats.map((c) => {
              const on = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  data-surface={on ? "dark" : undefined}
                  onClick={() => setCat(c)}
                  className={cn(
                    "rounded-md border px-4 py-2 text-sm font-medium transition-colors",
                    on
                      ? "border-[#162420] bg-[#162420] text-[#FCFBFA]"
                      : "border-[#E0DDD4] bg-[#FCFBFA] text-[#4A524F] hover:border-[#162420] hover:text-[#1A1E1D]",
                  )}
                >
                  {c}
                  <span className={cn("ml-2 font-mono text-xs tabular", on ? "text-[#C5A87A]" : "text-[#57605D]")}>
                    {countFor(c)}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Composed Ivory Featured Guide */}
              <Link
                href={`/${featured.slug}/`}
                className="group mt-9 grid overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] transition-colors hover:border-[#9A7B4F] lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#ECE9E0] lg:col-span-6 lg:aspect-auto lg:min-h-[410px]">
                  <Image
                    src={featuredPhoto.src}
                    alt=""
                    fill
                    preload
                    sizes="(min-width:1024px) 50vw, 100vw"
                    className="object-cover [filter:saturate(0.88)_contrast(1.03)] transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                    style={{ objectPosition: featuredPhoto.focus }}
                  />
                </div>
                <div className="flex flex-col justify-between p-8 md:p-12 lg:col-span-6">
                  <div>
                    <span aria-hidden="true" className="block h-[2px] w-8 bg-[#9A7B4F]" />
                    <p className="mt-4 font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#755B34]">
                      Featured Guide · {featured.category}
                    </p>
                    <h2
                      className={cn(
                        SERIF,
                        "mt-4 text-[clamp(1.7rem,1.25rem+1.3vw,2.45rem)] leading-[1.12] text-[#1A1E1D] transition-colors group-hover:text-[#162420]",
                      )}
                    >
                      {featured.title}
                    </h2>
                    {featured.description && (
                      <p className="mt-4 text-[0.99rem] leading-[1.72] text-[#4A524F]">{featured.description}</p>
                    )}
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-[#E0DDD4] pt-5">
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-[#57605D]">
                      {featured.date}
                      {featured.readMinutes ? ` · ${featured.readMinutes} min read` : ""}
                    </span>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#162420]">
                      Read guide <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>

              {/* 3-Column Ivory Cards with Muted Brass Accents */}
              <ul className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((p) => {
                  const ph = photos[p.cover];
                  return (
                    <li key={p.slug}>
                      <Link
                        href={`/${p.slug}/`}
                        className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] transition-colors hover:border-[#9A7B4F]"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#ECE9E0]">
                          <Image
                            src={ph.src}
                            alt=""
                            fill
                            sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                            className="object-cover [filter:saturate(0.88)_contrast(1.02)] transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                            style={{ objectPosition: ph.focus }}
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-6">
                          <span aria-hidden="true" className="block h-[2px] w-6 bg-[#9A7B4F]" />
                          <p className="mt-3.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.09em] text-[#755B34]">
                            {p.category}
                          </p>
                          <h3
                            className={cn(
                              SERIF,
                              "mt-2.5 text-[1.32rem] leading-[1.22] text-[#1A1E1D] transition-colors group-hover:text-[#4A524F]",
                            )}
                          >
                            {p.title}
                          </h3>
                          {p.description && (
                            <p className="mt-3 line-clamp-3 text-[0.92rem] leading-[1.68] text-[#4A524F]">{p.description}</p>
                          )}
                          <div className="mt-auto flex items-center justify-between border-t border-[#E0DDD4] pt-4">
                            <span className="font-mono text-[0.7rem] text-[#57605D]">
                              {p.date}
                              {p.readMinutes ? ` · ${p.readMinutes} min` : ""}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162420]">
                              Read guide{" "}
                              <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </AnimatePresence>

          {/* Composed Ivory Closing Consultation Card */}
          <div className="mt-16 overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-8 sm:p-12">
            <span aria-hidden="true" className="block h-[2px] w-10 bg-[#9A7B4F]" />
            <div className="mt-5 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#755B34]">
                  Complimentary Site Risk Assessment · 48-Hour Quotation
                </p>
                <h2 className={cn(SERIF, "mt-3 text-[clamp(1.9rem,1.3rem+1.8vw,2.8rem)] leading-[1.1] text-[#1A1E1D]")}>
                  Arrange dependable cover for your site.
                </h2>
                <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.72] text-[#4A524F]">
                  Whether you require an urgent overnight K9 patrol dog team or planned manned guarding across a
                  commercial estate, our 24/7 UK control room is ready to assist.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-5">
                <Link
                  href="/get-a-quote/"
                  data-surface="dark"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#162420] px-6 text-[0.94rem] font-medium text-[#FCFBFA] transition-colors hover:bg-[#213630]"
                >
                  Arrange a site quote <Icon name="arrowRight" size={16} />
                </Link>
                <a
                  href={contact.phone.href}
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-[#CCC7BA] bg-[#F5F3EE] px-6 text-[0.94rem] font-medium tabular text-[#162420] transition-colors hover:border-[#162420]"
                >
                  <Icon name="phone" size={15} className="text-[#755B34]" />
                  Call 24/7 · {contact.phone.display}
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center justify-center gap-2 text-sm font-medium text-[#4A524F] underline-offset-4 transition-colors hover:text-[#162420] hover:underline"
                >
                  <Icon name="whatsapp" size={16} className="text-[#15803d]" /> Message control room on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme Dispatcher
   ────────────────────────────────────────────────────────────────────────── */

export function BlogIndex({ posts }: { posts: BlogPostSummary[] }) {
  const { theme } = useSiteTheme();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(BREADCRUMB_ITEMS)} />
      {theme === "2" ? (
        <MinimalBlogIndex posts={posts} />
      ) : theme === "3" ? (
        <CorporateBlogIndex posts={posts} />
      ) : theme === "4" ? (
        <SwissBlogIndex posts={posts} />
      ) : theme === "5" ? (
        <HeritageBlogIndex posts={posts} />
      ) : (
        <ClassicBlogIndex posts={posts} />
      )}
    </>
  );
}
