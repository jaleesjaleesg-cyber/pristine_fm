"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { photos } from "@/content/media";
import { accreditations, contact, pricing, whatsappLink } from "@/content/site";
import type { Post } from "@/content/posts";
import type { BlogPostSummary } from "./BlogIndex";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Icon } from "@/components/ui/Icon";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

export type ArticleData = Post & { date: string };

const WRAP_EDITORIAL = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
const WRAP_SWISS = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
const CORPORATE_HEADING =
  "font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] font-bold tracking-[-0.025em]";

function waMessage(title: string) {
  return whatsappLink(`Hello Pristine FM, I am reading "${title}" and would like to enquire about site security cover.`);
}

const credentialPoints = [
  `NASDU Member ${accreditations.nasdu.membership} · Level 2 Award handlers`,
  "Free site risk assessment check · Quote in 48h",
  `Guards from ${pricing.guard.from}/hr · Dog teams from ${pricing.dog.from}/hr`,
  "BS 7858 Vetted & insured",
] as const;

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic (Obsidian Header + Crisp White Daylight Reading Canvas)
   ────────────────────────────────────────────────────────────────────────── */

function ClassicArticle({ post, related }: { post: ArticleData; related: BlogPostSummary[] }) {
  const ph = photos[post.cover];

  return (
    <>
      <header className="relative isolate overflow-hidden bg-ink pb-16 md:pb-24">
        <div className="absolute inset-0 -z-10">
          <Image
            src={ph.src}
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover opacity-30"
            style={{ objectPosition: ph.focus }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/60" />
        </div>

        <div className="wrap pt-[calc(var(--header-h)+40px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+56px)]">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-label text-[#b3b3b3]">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blogs/" className="transition-colors hover:text-white">
                  Blog &amp; News
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                {post.title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 max-w-4xl">
            <p className="flex flex-wrap items-center gap-3 text-sm text-[#c7c7c7]">
              <span className="rounded-full bg-cta px-3 py-1 font-label text-[0.64rem] text-white">{post.category}</span>
              <time dateTime={post.published ?? undefined}>{post.date}</time>
              {post.readMinutes && <span>· {post.readMinutes} min read</span>}
            </p>
            <h1 className="mt-6 font-display text-[clamp(2rem,1.3rem+3vw,4rem)] leading-[1.03] text-white">
              <SplitWords text={post.title} immediate stagger={0.025} />
            </h1>
            <Reveal delay={0.25}>
              <p className="mt-6 flex items-center gap-3 text-[#c7c7c7]">
                <Image src="/brand/shield.png" alt="" width={240} height={280} className="h-7 w-auto" />
                By Pristine FM operations team
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      <div className="bg-bone">
        <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-12">
          <article
            id="article-body"
            className="article min-w-0 lg:col-span-8"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-white/10 bg-graphite p-6 text-white">
                <p className="flex items-center gap-2 font-label text-[#d9d9d9]">
                  <span className="h-2 w-2 animate-[blink_1.4s_steps(2)_infinite] rounded-full bg-signal" />
                  24/7 UK control room
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#c2c2c2]">
                  Urgent cover tonight or planned tender? Speak directly with operations.
                </p>
                <a
                  href={contact.phone.href}
                  className="mt-4 block font-display text-3xl tabular text-white transition-colors hover:text-[#e6e6e6]"
                >
                  {contact.phone.display}
                </a>
                <a
                  href={waMessage(post.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex h-11 items-center justify-center gap-2 rounded-md border border-whatsapp/55 text-sm font-semibold text-white transition-colors hover:bg-whatsapp/10"
                >
                  <Icon name="whatsapp" size={18} className="text-whatsapp" /> Message on WhatsApp
                </a>
              </div>

              <div className="form-dark rounded-2xl border border-white/10 bg-night p-6 text-white">
                <p className="font-display text-xl text-white">Get a site quote</p>
                <p className="mt-1 text-sm text-[#c2c2c2]">
                  Free site risk assessment check &amp; tailored quote within 48h.
                </p>
                <EnquiryForm variant="quick" className="mt-5" id="post-form" />
              </div>

              <ul className="space-y-2.5 rounded-2xl border border-graphite/12 bg-white p-6 text-sm text-graphite">
                <li className="flex gap-2.5">
                  <Icon name="check" size={16} className="mt-0.5 shrink-0 text-graphite" />
                  <span>
                    SIA Approved Contractor ·{" "}
                    <a
                      href={accreditations.sia.registerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-graphite underline underline-offset-2"
                    >
                      Live register
                    </a>
                  </span>
                </li>
                {credentialPoints.map((pt) => (
                  <li key={pt} className="flex gap-2.5">
                    <Icon name="check" size={16} className="mt-0.5 shrink-0 text-graphite" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      {/* Classic Dark Related Guides */}
      <section aria-labelledby="related-guides-title" className="border-t border-line bg-ink py-20 text-white">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="flex items-center gap-3 font-label text-[#b3b3b3]">
                <span className="h-px w-6 bg-signal" aria-hidden="true" />
                Practical buyer guides
              </p>
              <h2 id="related-guides-title" className="mt-4 font-display text-[clamp(2rem,1.4rem+2.2vw,3rem)] text-white">
                Related security guides
              </h2>
            </div>
            <Link
              href="/blogs/"
              className="inline-flex h-10 items-center gap-2 rounded-sm border border-line-strong px-4 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/[0.04]"
            >
              All Blog &amp; News <Icon name="arrowRight" size={15} />
            </Link>
          </div>

          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {related.map((p) => {
              const rph = photos[p.cover];
              return (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}/`}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-night-2 transition-colors hover:border-line-strong"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={rph.src}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 33vw, 100vw"
                        className="photo-grade photo-grade-hover object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                        style={{ objectPosition: rph.focus }}
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-2.5 py-1 font-label text-[0.62rem] text-white">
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
                        Read guide <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 2: Minimal (Warm Alabaster Literary Journal — Quiet White Cards Only)
   ────────────────────────────────────────────────────────────────────────── */

function MinimalArticle({ post, related }: { post: ArticleData; related: BlogPostSummary[] }) {
  const ph = photos[post.cover];

  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
      {/* Bright Warm-Alabaster Editorial Masthead */}
      <header className="border-b border-[#E6E4DE] bg-[#FAF9F6] pb-12 pt-10 lg:pb-16 lg:pt-14">
        <div className={WRAP_EDITORIAL}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
              <li>
                <Link href="/" className="transition-colors hover:text-[#171717]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blogs/" className="transition-colors hover:text-[#171717]">
                  Blog &amp; News
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#171717]">
                {post.title}
              </li>
            </ol>
          </nav>

          <div className="mt-9 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
              <span className="rounded border border-[#E6E4DE] bg-[#F3F1EC] px-2.5 py-1 font-medium text-[#171717]">
                {post.category}
              </span>
              <time dateTime={post.published ?? undefined}>{post.date}</time>
              {post.readMinutes && <span>· {post.readMinutes} min read</span>}
            </div>

            <h1
              className={cn(
                SERIF,
                "mt-6 text-[clamp(2.1rem,1.35rem+2.8vw,3.75rem)] leading-[1.07] text-balance text-[#171717]",
              )}
            >
              {post.title}
            </h1>

            <p className="mt-6 flex items-center gap-3 text-[0.94rem] text-[#4A4A4A]">
              <Image src="/brand/shield.png" alt="" width={240} height={280} className="h-6 w-auto" />
              <span>By Pristine FM operations team</span>
            </p>
          </div>

          <figure className="mt-10 max-w-4xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-[#E6E4DE] bg-[#F3F1EC]">
              <Image
                src={ph.src}
                alt={ph.alt}
                fill
                preload
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover [filter:saturate(0.86)_contrast(1.03)]"
                style={{ objectPosition: ph.focus }}
              />
            </div>
            <figcaption className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#5C5C5C]">
              {ph.alt}
            </figcaption>
          </figure>
        </div>
      </header>

      {/* Reading Canvas + Quiet White Hairline Sidebar Cards (NO dark boxes!) */}
      <div className="bg-[#FAF9F6] py-14 lg:py-20">
        <div className={cn(WRAP_EDITORIAL, "grid gap-10 lg:grid-cols-12")}>
          <div className="min-w-0 rounded-xl border border-[#E6E4DE] bg-[#FFFFFF] p-7 sm:p-10 md:p-12 lg:col-span-8">
            <article
              id="article-body"
              className="article max-w-none [&_h2]:font-editorial [&_h2]:font-normal [&_h2]:tracking-[-0.02em] [&_h2]:text-[#171717]"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-24">
              {/* Quiet White 24/7 Control Room Card */}
              <div className="rounded-xl border border-[#E6E4DE] bg-[#FFFFFF] p-6">
                <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-[#5C5C5C]">
                  <span className="h-2 w-2 rounded-full bg-[#15803d]" aria-hidden="true" />
                  24/7 UK control room
                </p>
                <p className="mt-3 text-[0.94rem] leading-relaxed text-[#4A4A4A]">
                  Urgent cover tonight or a planned tender? Speak directly with our operations team.
                </p>
                <a
                  href={contact.phone.href}
                  className={cn(
                    SERIF,
                    "mt-4 block text-[2rem] leading-none tabular text-[#171717] transition-colors hover:text-[#4A4A4A]",
                  )}
                >
                  {contact.phone.display}
                </a>
                <a
                  href={waMessage(post.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex h-11 items-center justify-center gap-2 rounded-md border border-[#D6D3CB] bg-[#FAF9F6] text-sm font-medium text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F3F1EC]"
                >
                  <Icon name="whatsapp" size={17} className="text-[#15803d]" /> Message on WhatsApp
                </a>
              </div>

              {/* Quiet White Quick Quote Card */}
              <div className="rounded-xl border border-[#E6E4DE] bg-[#FFFFFF] p-6">
                <p className={cn(SERIF, "text-[1.6rem] leading-tight text-[#171717]")}>Get a site quote</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A4A4A]">
                  Free site risk assessment check &amp; tailored quote within 48h.
                </p>
                <EnquiryForm variant="quick" className="mt-5" id="post-form" />
              </div>

              {/* Quiet White Verified Credentials Card */}
              <div className="rounded-xl border border-[#E6E4DE] bg-[#FFFFFF] p-6">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#5C5C5C]">Verified standards</p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#4A4A4A]">
                  <li className="flex gap-2.5">
                    <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#171717]" />
                    <span>
                      SIA Approved Contractor ·{" "}
                      <a
                        href={accreditations.sia.registerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#171717] underline underline-offset-2"
                      >
                        Live register
                      </a>
                    </span>
                  </li>
                  {credentialPoints.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#171717]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Related Guides Hairline List on Warm Stone */}
      <section aria-labelledby="related-guides-title" className="border-t border-[#E6E4DE] bg-[#F3F1EC] py-16 lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.11em] text-[#5C5C5C]">Continue reading</p>
              <h2 id="related-guides-title" className={cn(SERIF, "mt-3 text-[clamp(1.8rem,1.2rem+1.6vw,2.6rem)] text-[#171717]")}>
                Related security guides
              </h2>
            </div>
            <Link
              href="/blogs/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#171717] underline underline-offset-4 hover:text-[#4A4A4A]"
            >
              View all guides <Icon name="arrowRight" size={15} />
            </Link>
          </div>

          <ul className="mt-9 divide-y divide-[#E6E4DE] overflow-hidden rounded-xl border border-[#E6E4DE] bg-[#FFFFFF]">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}/`}
                  className="group grid items-center gap-4 px-6 py-6 transition-colors hover:bg-[#FAF9F6] sm:px-8 md:grid-cols-12"
                >
                  <div className="md:col-span-8">
                    <p className="font-mono text-[0.7rem] uppercase tracking-[0.09em] text-[#5C5C5C]">
                      {p.category} · {p.date}
                      {p.readMinutes ? ` · ${p.readMinutes} min read` : ""}
                    </p>
                    <h3 className={cn(SERIF, "mt-2 text-[1.35rem] leading-snug text-[#171717] group-hover:text-[#4A4A4A]")}>
                      {p.title}
                    </h3>
                  </div>
                  <div className="flex md:col-span-4 md:justify-end">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#171717] underline-offset-4 group-hover:underline">
                      Read guide <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 3: Corporate (Deep Navy Header Banner + Slate/White Briefing Layout)
   ────────────────────────────────────────────────────────────────────────── */

function CorporateArticle({ post, related }: { post: ArticleData; related: BlogPostSummary[] }) {
  const ph = photos[post.cover];

  return (
    <div className="bg-[#F4F6F9] text-[#3D4C61] antialiased selection:bg-[#0F1F36] selection:text-[#FFFFFF]">
      {/* Deep British Navy Article Header Banner with Right-Side Framed Photo */}
      <header data-surface="dark" className="bg-[#0F1F36] py-12 text-[#FFFFFF] lg:py-16">
        <div className={WRAP_EDITORIAL}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#CBD5E1]">
              <li>
                <Link href="/" className="transition-colors hover:text-[#FFFFFF]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blogs/" className="transition-colors hover:text-[#FFFFFF]">
                  Blog &amp; News
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#FFFFFF]">
                {post.title}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#B91C1C]" />
                <span className="rounded border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#FFFFFF]">
                  {post.category}
                </span>
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-[#CBD5E1]">
                  <time dateTime={post.published ?? undefined}>{post.date}</time>
                  {post.readMinutes ? ` · ${post.readMinutes} min read` : ""}
                </span>
              </div>

              <h1
                className={cn(
                  CORPORATE_HEADING,
                  "mt-5 text-[clamp(1.95rem,1.3rem+2.3vw,3.15rem)] leading-[1.1] text-[#FFFFFF]",
                )}
              >
                {post.title}
              </h1>

              {post.description && (
                <p className="mt-4 max-w-2xl text-[1rem] leading-[1.66] text-[#CBD5E1]">{post.description}</p>
              )}

              <p className="mt-6 flex items-center gap-3 border-t border-white/15 pt-5 text-sm text-[#CBD5E1]">
                <Image src="/brand/shield.png" alt="" width={240} height={280} className="h-6 w-auto" />
                <span>Prepared by the Pristine FM UK operations team</span>
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/15 bg-[#1B3254]">
                  <Image
                    src={ph.src}
                    alt={ph.alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: ph.focus }}
                  />
                </div>
                <figcaption className="mt-2.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#CBD5E1]">
                  Operations field photograph · Pristine FM
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </header>

      {/* Cool Slate Body with White Reading Canvas & Executive Navy Control Card */}
      <div className="py-12 lg:py-16">
        <div className={cn(WRAP_EDITORIAL, "grid gap-10 lg:grid-cols-12")}>
          <div className="min-w-0 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-7 sm:p-10 md:p-12 lg:col-span-8">
            <article
              id="article-body"
              className="article max-w-none [&_h2]:font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] [&_h2]:text-[#0F1F36]"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-24">
              {/* Deep British Navy 24/7 Control Room Card */}
              <div
                data-surface="dark"
                className="rounded-lg border-t-[3px] border-t-[#B91C1C] bg-[#0F1F36] p-6 text-[#FFFFFF]"
              >
                <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-[#CBD5E1]">
                  <span className="h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                  24/7 UK Control Room
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  Urgent cover tonight or planned commercial tender? Speak directly with operations.
                </p>
                <a
                  href={contact.phone.href}
                  className={cn(
                    CORPORATE_HEADING,
                    "mt-4 block text-[1.85rem] tabular text-[#FFFFFF] transition-colors hover:text-[#CBD5E1]",
                  )}
                >
                  {contact.phone.display}
                </a>
                <a
                  href={waMessage(post.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex h-11 items-center justify-center gap-2 rounded-md border border-white/25 bg-white/[0.06] text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-white hover:bg-white/[0.12]"
                >
                  <Icon name="whatsapp" size={17} className="text-[#4ade80]" /> Message on WhatsApp
                </a>
              </div>

              {/* White Quick-Quote Card */}
              <div className="rounded-lg border border-[#DCE3EC] border-t-[3px] border-t-[#0F1F36] bg-[#FFFFFF] p-6">
                <p className={cn(CORPORATE_HEADING, "text-[1.28rem] text-[#0F1F36]")}>Request a site quote</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3D4C61]">
                  Free site risk assessment check &amp; tailored written quote within 48h.
                </p>
                <EnquiryForm variant="quick" className="mt-5" id="post-form" />
              </div>

              {/* White Verification & Standards Card */}
              <div className="rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-6">
                <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#4E5E75]">
                  Accreditation &amp; compliance
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#3D4C61]">
                  <li className="flex gap-2.5">
                    <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#0F1F36]" />
                    <span>
                      SIA Approved Contractor ·{" "}
                      <a
                        href={accreditations.sia.registerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#0F1F36] underline underline-offset-2"
                      >
                        Live register
                      </a>
                    </span>
                  </li>
                  {credentialPoints.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#0F1F36]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Related Corporate Briefings */}
      <section aria-labelledby="related-guides-title" className="border-t border-[#DCE3EC] bg-[#FFFFFF] py-16">
        <div className={WRAP_EDITORIAL}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-[2px] w-6 bg-[#B91C1C]" />
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#4E5E75]">Related briefings</p>
              </div>
              <h2
                id="related-guides-title"
                className={cn(CORPORATE_HEADING, "mt-3 text-[clamp(1.6rem,1.2rem+1.4vw,2.25rem)] text-[#0F1F36]")}
              >
                Further operations &amp; compliance guides
              </h2>
            </div>
            <Link
              href="/blogs/"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#DCE3EC] bg-[#F4F6F9] px-4 text-sm font-semibold text-[#0F1F36] transition-colors hover:border-[#0F1F36]"
            >
              All Blog &amp; News <Icon name="arrowRight" size={15} />
            </Link>
          </div>

          <ul className="mt-9 grid gap-6 md:grid-cols-3">
            {related.map((p) => {
              const rph = photos[p.cover];
              return (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}/`}
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#DCE3EC] border-t-[3px] border-t-[#0F1F36] bg-[#FFFFFF] transition-colors hover:border-[#94A3B8]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#E8EEF5]">
                      <Image
                        src={rph.src}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                        style={{ objectPosition: rph.focus }}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#4E5E75]">
                        {p.category} · {p.date}
                      </p>
                      <h3 className={cn(CORPORATE_HEADING, "mt-3 text-[1.1rem] leading-snug text-[#0F1F36]")}>
                        {p.title}
                      </h3>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[#0F1F36]">
                        Read briefing <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 4: Swiss (Stark Pure-White Hairline Masthead & Square Cells)
   ────────────────────────────────────────────────────────────────────────── */

function SwissArticle({ post, related }: { post: ArticleData; related: BlogPostSummary[] }) {
  const ph = photos[post.cover];

  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      {/* Swiss Masthead + Hairline Metadata Strip + Sharp 16/9 Photo with FIG 01 */}
      <header className="border-b border-[#E2E2E2] bg-[#FFFFFF] pb-10 pt-8 lg:pb-14 lg:pt-12">
        <div className={WRAP_SWISS}>
          <div className="grid grid-cols-1 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 py-2.5 sm:pr-5">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              <span className="text-[#0A0A0A]">{post.category}</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-center sm:px-5">
              <time dateTime={post.published ?? undefined}>
                DOC · {post.date}
                {post.readMinutes ? ` · ${post.readMinutes} MIN READ` : ""}
              </time>
            </div>
            <div className="flex items-center py-2.5 sm:justify-end sm:pl-5">
              <span>AUTHOR · PRISTINE FM OPERATIONS</span>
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
              <li>
                <Link href="/blogs/" className="hover:text-[#0A0A0A]">
                  Blog &amp; News
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#0A0A0A]">
                {post.title}
              </li>
            </ol>
          </nav>

          <h1 className="mt-6 max-w-5xl text-[clamp(2.1rem,1.3rem+3.2vw,4.1rem)] font-bold leading-[0.98] tracking-[-0.038em] text-[#0A0A0A]">
            {post.title}
          </h1>

          <figure className="mt-9 max-w-5xl border border-[#E2E2E2] bg-[#FFFFFF]">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#F7F7F7]">
              <Image
                src={ph.src}
                alt={ph.alt}
                fill
                preload
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
                style={{ objectPosition: ph.focus }}
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E2E2] bg-[#F7F7F7] px-4 py-2.5 font-mono text-[0.69rem] uppercase tracking-[0.09em] text-[#525252]">
              <span>
                <strong className="font-semibold text-[#0A0A0A]">FIG 01</strong> · {ph.alt}
              </span>
              <span className="tabular text-[#525252]">PRISTINE FM ARCHIVE</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* Vertical 1px Hairline Split: Article Prose | Sharp Square Sidebar Cells */}
      <div className="bg-[#FFFFFF]">
        <div className={cn(WRAP_SWISS, "grid lg:grid-cols-12")}>
          <div className="min-w-0 py-12 lg:col-span-8 lg:border-r lg:border-[#E2E2E2] lg:py-16 lg:pr-12">
            <article
              id="article-body"
              className="article max-w-none"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          </div>

          <aside className="pb-14 pt-4 lg:col-span-4 lg:py-16 lg:pl-10">
            <div className="space-y-6 lg:sticky lg:top-24">
              {/* Stark #0A0A0A Control Room Cell */}
              <div data-surface="dark" className="rounded-none border border-[#0A0A0A] bg-[#0A0A0A] p-6 text-[#FFFFFF]">
                <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#D4D4D4]">
                  <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                  01 / 24/7 UK CONTROL ROOM
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#D4D4D4]">
                  Urgent cover tonight or planned tender? Speak directly with operations.
                </p>
                <a
                  href={contact.phone.href}
                  className="mt-4 block font-mono text-[1.85rem] font-bold tracking-[-0.02em] tabular text-[#FFFFFF] transition-colors hover:text-[#D4D4D4]"
                >
                  {contact.phone.display}
                </a>
                <a
                  href={waMessage(post.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex h-11 items-center justify-center gap-2 rounded-none border border-white/35 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-white/10"
                >
                  <Icon name="whatsapp" size={16} className="text-[#4ade80]" /> Message on WhatsApp
                </a>
              </div>

              {/* Sharp Square Quick-Quote Cell */}
              <div className="rounded-none border border-[#E2E2E2] bg-[#FFFFFF] p-6">
                <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                  <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                  02 / SITE QUOTE
                </p>
                <p className="mt-3 text-[1.25rem] font-bold tracking-[-0.02em] text-[#0A0A0A]">Get a site quote</p>
                <p className="mt-1 text-sm text-[#3F3F3F]">
                  Free site risk assessment check &amp; tailored quote within 48h.
                </p>
                <EnquiryForm variant="quick" className="mt-5" id="post-form" />
              </div>

              {/* Sharp Square Credentials Cell */}
              <div className="rounded-none border border-[#E2E2E2] bg-[#F7F7F7] p-6">
                <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                  03 / VERIFIED STANDARDS
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#3F3F3F]">
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0A0A0A]" aria-hidden="true" />
                    <span>
                      SIA Approved Contractor ·{" "}
                      <a
                        href={accreditations.sia.registerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#0A0A0A] underline underline-offset-2"
                      >
                        Live register
                      </a>
                    </span>
                  </li>
                  {credentialPoints.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0A0A0A]" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Collapsed 1px Architectural Related Documents Grid */}
      <section aria-labelledby="related-guides-title" className="border-t border-[#E2E2E2] bg-[#FFFFFF] py-16">
        <div className={WRAP_SWISS}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.11em] text-[#525252]">
                <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                04 / RELATED DOCUMENTS
              </p>
              <h2 id="related-guides-title" className="mt-3 text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)] font-bold tracking-[-0.03em] text-[#0A0A0A]">
                Related security guides
              </h2>
            </div>
            <Link
              href="/blogs/"
              className="inline-flex h-10 items-center gap-2 rounded-none border border-[#0A0A0A] px-4 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF]"
            >
              ALL BRIEFINGS <Icon name="arrowRight" size={14} />
            </Link>
          </div>

          <ul className="mt-8 grid gap-px border border-[#E2E2E2] bg-[#E2E2E2] md:grid-cols-3">
            {related.map((p, idx) => (
              <li key={p.slug} className="bg-[#FFFFFF]">
                <Link
                  href={`/${p.slug}/`}
                  className="group flex h-full flex-col justify-between p-6 transition-colors hover:bg-[#F7F7F7]"
                >
                  <div>
                    <p className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#525252]">
                      <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                      <span className="tabular font-semibold text-[#0A0A0A]">{String(idx + 1).padStart(2, "0")}</span>
                      <span>/ {p.category}</span>
                    </p>
                    <h3 className="mt-4 text-[1.15rem] font-bold leading-snug tracking-[-0.02em] text-[#0A0A0A]">
                      {p.title}
                    </h3>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#E2E2E2] pt-4 font-mono text-[0.68rem] uppercase tracking-[0.09em]">
                    <span className="text-[#525252]">DOC · {p.date}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A0A0A] group-hover:text-[#C81E1E]">
                      OPEN <Icon name="arrowRight" size={13} />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 5: Heritage (Deep British Pine Header + Warm Linen & Ivory Canvas)
   ────────────────────────────────────────────────────────────────────────── */

function HeritageArticle({ post, related }: { post: ArticleData; related: BlogPostSummary[] }) {
  const ph = photos[post.cover];

  return (
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
      {/* Deep British Pine Editorial Header Banner */}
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
              <li>
                <Link href="/blogs/" className="transition-colors hover:text-[#FCFBFA]">
                  Blog &amp; News
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#FCFBFA]">
                {post.title}
              </li>
            </ol>
          </nav>

          <div className="mt-9 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]/80" />
                <span className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]">
                  {post.category}
                </span>
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.09em] text-[#B7C4BE]">
                  · <time dateTime={post.published ?? undefined}>{post.date}</time>
                  {post.readMinutes ? ` · ${post.readMinutes} min read` : ""}
                </span>
              </div>

              <h1
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.1rem,1.35rem+2.7vw,3.65rem)] leading-[1.07] text-[#FCFBFA]",
                )}
              >
                {post.title}
              </h1>

              <p className="mt-6 flex items-center gap-3 text-[0.94rem] text-[#D4DCD8]">
                <Image src="/brand/shield.png" alt="" width={240} height={280} className="h-6 w-auto" />
                <span>By Pristine FM operations team</span>
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/15 bg-[#1C2D28]">
                  <Image
                    src={ph.src}
                    alt={ph.alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover [filter:saturate(0.88)_contrast(1.03)]"
                    style={{ objectPosition: ph.focus }}
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#B7C4BE]">
                  Field deployment · Pristine FM UK
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </header>

      {/* Warm Linen Ground + Ivory Reading Canvas + Pine Control Card */}
      <div className="bg-[#F5F3EE] py-14 lg:py-20">
        <div className={cn(WRAP_EDITORIAL, "grid gap-10 lg:grid-cols-12")}>
          <div className="min-w-0 rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-7 sm:p-10 md:p-12 lg:col-span-8">
            <article
              id="article-body"
              className="article max-w-none [&_h2]:font-editorial [&_h2]:font-normal [&_h2]:tracking-[-0.02em] [&_h2]:text-[#1A1E1D]"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-24">
              {/* Deep British Pine 24/7 Control Room Card */}
              <div data-surface="dark" className="rounded-lg bg-[#162420] p-6 text-[#FCFBFA]">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-px w-5 bg-[#C5A87A]" />
                  <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]">
                    24/7 UK Control Room
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#D4DCD8]">
                  Urgent cover tonight or a planned tender? Speak directly with our operations team.
                </p>
                <a
                  href={contact.phone.href}
                  className={cn(
                    SERIF,
                    "mt-4 block text-[2rem] leading-none tabular text-[#FCFBFA] transition-colors hover:text-[#C5A87A]",
                  )}
                >
                  {contact.phone.display}
                </a>
                <a
                  href={waMessage(post.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex h-11 items-center justify-center gap-2 rounded-md border border-white/25 bg-white/[0.05] text-sm font-medium text-[#FCFBFA] transition-colors hover:border-[#C5A87A] hover:bg-white/[0.1]"
                >
                  <Icon name="whatsapp" size={17} className="text-[#86efac]" /> Message on WhatsApp
                </a>
              </div>

              {/* Composed Ivory Quick-Quote Card */}
              <div className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-6">
                <span aria-hidden="true" className="block h-[2px] w-7 bg-[#9A7B4F]" />
                <p className={cn(SERIF, "mt-3.5 text-[1.6rem] leading-tight text-[#1A1E1D]")}>Get a site quote</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A524F]">
                  Free site risk assessment check &amp; tailored quote within 48h.
                </p>
                <EnquiryForm variant="quick" className="mt-5" id="post-form" />
              </div>

              {/* Composed Ivory Credentials Card */}
              <div className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-6">
                <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-[#755B34]">
                  Verified standards
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#4A524F]">
                  <li className="flex gap-2.5">
                    <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#162420]" />
                    <span>
                      SIA Approved Contractor ·{" "}
                      <a
                        href={accreditations.sia.registerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#162420] underline underline-offset-2"
                      >
                        Live register
                      </a>
                    </span>
                  </li>
                  {credentialPoints.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#162420]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Composed Ivory Related Guides Band */}
      <section aria-labelledby="related-guides-title" className="border-t border-[#E0DDD4] bg-[#ECE9E0] py-16 lg:py-20">
        <div className={WRAP_EDITORIAL}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#755B34]">
                Further reading
              </p>
              <h2 id="related-guides-title" className={cn(SERIF, "mt-3 text-[clamp(1.8rem,1.2rem+1.6vw,2.6rem)] text-[#1A1E1D]")}>
                Related security guides
              </h2>
            </div>
            <Link
              href="/blogs/"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#CCC7BA] bg-[#FCFBFA] px-4 text-sm font-medium text-[#162420] transition-colors hover:border-[#162420]"
            >
              All Blog &amp; News <Icon name="arrowRight" size={15} />
            </Link>
          </div>

          <ul className="mt-9 grid gap-6 md:grid-cols-3">
            {related.map((p) => {
              const rph = photos[p.cover];
              return (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}/`}
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] transition-colors hover:border-[#9A7B4F]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#ECE9E0]">
                      <Image
                        src={rph.src}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 33vw, 100vw"
                        className="object-cover [filter:saturate(0.88)_contrast(1.02)] transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                        style={{ objectPosition: rph.focus }}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span aria-hidden="true" className="block h-[2px] w-6 bg-[#9A7B4F]" />
                      <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#755B34]">
                        {p.category}
                      </p>
                      <h3 className={cn(SERIF, "mt-2 text-[1.28rem] leading-snug text-[#1A1E1D]")}>{p.title}</h3>
                      <div className="mt-auto flex items-center justify-between border-t border-[#E0DDD4] pt-4">
                        <span className="font-mono text-[0.7rem] text-[#57605D]">{p.date}</span>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162420]">
                          Read guide <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme Dispatcher
   ────────────────────────────────────────────────────────────────────────── */

export function ArticleView({ post, related }: { post: ArticleData; related: BlogPostSummary[] }) {
  const { theme } = useSiteTheme();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog & News", path: "/blogs/" },
          { name: post.title, path: `/${post.slug}/` },
        ])}
      />
      {theme === "2" ? (
        <MinimalArticle post={post} related={related} />
      ) : theme === "3" ? (
        <CorporateArticle post={post} related={related} />
      ) : theme === "4" ? (
        <SwissArticle post={post} related={related} />
      ) : theme === "5" ? (
        <HeritageArticle post={post} related={related} />
      ) : (
        <ClassicArticle post={post} related={related} />
      )}
    </>
  );
}
