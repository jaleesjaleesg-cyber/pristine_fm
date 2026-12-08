"use client";

import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/media";
import { accreditations, contact, pricing, whatsappLink } from "@/content/site";
import type { Post } from "@/content/posts";
import type { BlogPostSummary } from "./BlogIndex";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Icon } from "@/components/ui/Icon";

export type ArticleData = Post & { date: string };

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
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <Image
            src={ph.src}
            alt={ph.alt}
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
            <Reveal immediate delay={0.25}>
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
   Theme Dispatcher
   ────────────────────────────────────────────────────────────────────────── */

export function ArticleView({ post, related }: { post: ArticleData; related: BlogPostSummary[] }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog & News", path: "/blogs/" },
          { name: post.title, path: `/${post.slug}/` },
        ])}
      />
      <ClassicArticle post={post} related={related} />
    </>
  );
}
