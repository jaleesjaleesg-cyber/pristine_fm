"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Eyebrow } from "@/components/ui/Section";
import { SplitWords, Reveal } from "@/components/motion/Reveal";

export type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  path: string;
  updated: string;
  aside?: ReactNode;
  children: ReactNode;
};

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic (Obsidian Header + Daylight White Legal Canvas)
   ────────────────────────────────────────────────────────────────────────── */

function ClassicLegalPage({ eyebrow, title, intro, updated, aside, children }: LegalPageProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-night pb-14 text-text md:pb-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]"
        />
        <div className="wrap relative pt-[calc(var(--header-h)+36px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+52px)]">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-label text-[#b3b3b3]">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                {title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 max-w-4xl">
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            <h1 className="mt-6 font-display text-[clamp(2.6rem,1.5rem+4.6vw,5rem)] text-white">
              <SplitWords text={title} immediate delay={0.08} />
            </h1>
            <Reveal immediate delay={0.2}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c2c2c2]">{intro}</p>
              <p className="mt-5 font-label text-[#b3b3b3]">Last updated: {updated}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="bg-bone">
        <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-12">
          {aside && (
            <aside className="lg:order-2 lg:col-span-4 [&_a]:font-medium [&_a]:text-[#131313] [&_dt]:text-[#525252]">
              {aside}
            </aside>
          )}
          <div className={cn("article min-w-0", aside ? "lg:col-span-8" : "lg:col-span-9")}>{children}</div>
        </div>
      </div>
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme Dispatcher
   ────────────────────────────────────────────────────────────────────────── */

export function LegalPage(props: LegalPageProps) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: props.title, path: props.path },
        ])}
      />
      <ClassicLegalPage {...props} />
    </>
  );
}
