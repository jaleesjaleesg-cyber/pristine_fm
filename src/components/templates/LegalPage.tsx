"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { company, contact } from "@/content/site";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Eyebrow } from "@/components/ui/Section";
import { SplitWords, Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

export type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  path: string;
  updated: string;
  aside?: ReactNode;
  children: ReactNode;
};

const WRAP_EDITORIAL = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
const WRAP_SWISS = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
const SERIF = "font-editorial [font-family:var(--font-editorial),Georgia,serif] font-normal tracking-[-0.025em]";
const CORPORATE_HEADING =
  "font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] font-bold tracking-[-0.025em]";

function siblingPolicy(path: string) {
  return path.includes("cookie")
    ? { label: "Privacy Policy", href: "/privacy-policy/" }
    : { label: "Cookie Policy", href: "/cookie-policy/" };
}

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
            <Reveal delay={0.2}>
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
   Theme 2: Minimal (Warm Alabaster Editorial Legal Publication)
   ────────────────────────────────────────────────────────────────────────── */

function MinimalLegalPage({ eyebrow, title, intro, path, updated, aside, children }: LegalPageProps) {
  const sibling = siblingPolicy(path);

  return (
    <div className="bg-[#FAF9F6] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAF9F6]">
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
                {title}
              </li>
            </ol>
          </nav>

          <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#5C5C5C]">{eyebrow}</p>
              <h1
                className={cn(
                  SERIF,
                  "mt-4 text-[clamp(2.3rem,1.4rem+3.2vw,4.1rem)] leading-[1.06] text-[#171717]",
                )}
              >
                {title}
              </h1>
              <p className="mt-5 max-w-2xl text-[1.04rem] leading-[1.72] text-[#4A4A4A]">{intro}</p>
            </div>
            <div className="lg:col-span-4 lg:border-l lg:border-[#E6E4DE] lg:pl-8">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#5C5C5C]">Document record</p>
              <p className="mt-2 text-sm font-medium text-[#171717]">Last updated: {updated}</p>
              <p className="mt-1 text-sm text-[#4A4A4A]">
                {company.legalName} · Co. No. {company.companyNumber}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-[#FAF9F6] py-14 lg:py-20">
        <div className={cn(WRAP_EDITORIAL, "grid gap-10 lg:grid-cols-12")}>
          <div className="min-w-0 rounded-xl border border-[#E6E4DE] bg-[#FFFFFF] p-7 sm:p-10 md:p-12 lg:col-span-8">
            <div className="article max-w-none [&_h2]:font-editorial [&_h2]:font-normal [&_h2]:tracking-[-0.02em] [&_h2]:text-[#171717]">
              {children}
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            {aside && (
              <div className="[&_a]:font-medium [&_a]:text-[#171717] [&_dl]:rounded-xl [&_dl]:border-[#E6E4DE] [&_dl]:bg-[#FFFFFF] [&_dl]:text-[#171717] [&_dt]:text-[#5C5C5C]">
                {aside}
              </div>
            )}
            <div className="rounded-xl border border-[#E6E4DE] bg-[#FFFFFF] p-6">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#5C5C5C]">Related governance</p>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A]">
                Questions regarding your personal data or cookie preferences? Email{" "}
                <a href={`mailto:${contact.email}`} className="font-medium text-[#171717] underline underline-offset-2">
                  {contact.email}
                </a>
                .
              </p>
              <div className="mt-5 flex flex-col gap-2.5 border-t border-[#E6E4DE] pt-5">
                <Link
                  href={sibling.href}
                  className="inline-flex items-center justify-between rounded-md border border-[#E6E4DE] bg-[#FAF9F6] px-4 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:border-[#171717]"
                >
                  <span>Read {sibling.label}</span>
                  <Icon name="arrowRight" size={14} />
                </Link>
                <Link
                  href="/"
                  data-surface="dark"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#171717] px-4 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E2E2E]"
                >
                  Back to homepage
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 3: Corporate (Deep British Navy Top Banner + White-on-Slate Cards)
   ────────────────────────────────────────────────────────────────────────── */

function CorporateLegalPage({ eyebrow, title, intro, path, updated, aside, children }: LegalPageProps) {
  const sibling = siblingPolicy(path);

  return (
    <div className="bg-[#F4F6F9] text-[#3D4C61] antialiased selection:bg-[#0F1F36] selection:text-[#FFFFFF]">
      {/* Deep Navy Institutional Top Banner */}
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
                {title}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#B91C1C]" />
                <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#CBD5E1]">{eyebrow}</p>
              </div>
              <h1
                className={cn(
                  CORPORATE_HEADING,
                  "mt-4 text-[clamp(2.2rem,1.4rem+2.8vw,3.5rem)] leading-[1.08] text-[#FFFFFF]",
                )}
              >
                {title}
              </h1>
              <p className="mt-4 max-w-2xl text-[1.02rem] leading-[1.68] text-[#CBD5E1]">{intro}</p>
            </div>
            <div className="rounded-lg border border-white/15 bg-white/[0.05] p-5 lg:col-span-4">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#CBD5E1]">Governance status</p>
              <dl className="mt-3 space-y-2 border-t border-white/15 pt-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#CBD5E1]">Last updated</dt>
                  <dd className="font-mono font-semibold text-[#FFFFFF]">{updated}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#CBD5E1]">Company No.</dt>
                  <dd className="font-mono font-semibold tabular text-[#FFFFFF]">{company.companyNumber}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#CBD5E1]">Jurisdiction</dt>
                  <dd className="font-medium text-[#FFFFFF]">{company.companyJurisdiction}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      {/* Cool Slate Ground + Crisp White Legal Document & Sidebar */}
      <div className="py-12 lg:py-16">
        <div className={cn(WRAP_EDITORIAL, "grid gap-10 lg:grid-cols-12")}>
          <div className="min-w-0 rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] p-7 sm:p-10 md:p-12 lg:col-span-8">
            <div className="article max-w-none [&_h2]:font-[family-name:var(--font-corporate),var(--font-satoshi),system-ui,sans-serif] [&_h2]:text-[#0F1F36]">
              {children}
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            {aside && (
              <div className="[&_a]:font-semibold [&_a]:text-[#0F1F36] [&_dl]:rounded-lg [&_dl]:border-[#DCE3EC] [&_dl]:border-t-[3px] [&_dl]:border-t-[#0F1F36] [&_dl]:bg-[#FFFFFF] [&_dl]:text-[#0F1F36] [&_dt]:text-[#4E5E75]">
                {aside}
              </div>
            )}
            <div className="rounded-lg border border-[#DCE3EC] border-t-[3px] border-t-[#0F1F36] bg-[#FFFFFF] p-6">
              <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#4E5E75]">
                Compliance &amp; enquiries
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#3D4C61]">
                For data protection requests or compliance documentation, contact{" "}
                <a href={`mailto:${contact.email}`} className="font-semibold text-[#0F1F36] underline underline-offset-2">
                  {contact.email}
                </a>{" "}
                or call{" "}
                <a href={contact.phone.href} className="font-semibold tabular text-[#0F1F36] underline underline-offset-2">
                  {contact.phone.display}
                </a>
                .
              </p>
              <div className="mt-5 flex flex-col gap-2.5 border-t border-[#DCE3EC] pt-5">
                <Link
                  href={sibling.href}
                  className="inline-flex h-11 items-center justify-between rounded-md border border-[#DCE3EC] bg-[#F4F6F9] px-4 text-sm font-semibold text-[#0F1F36] transition-colors hover:border-[#0F1F36]"
                >
                  <span>View {sibling.label}</span>
                  <Icon name="arrowRight" size={14} />
                </Link>
                <Link
                  href="/get-a-quote/"
                  data-surface="dark"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#0F1F36] px-4 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1B3254]"
                >
                  Request a site quote <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 4: Swiss (Pure-White Hairline Masthead & Collapsed 1px Grid Cards)
   ────────────────────────────────────────────────────────────────────────── */

function SwissLegalPage({ eyebrow, title, intro, path, updated, aside, children }: LegalPageProps) {
  const sibling = siblingPolicy(path);

  return (
    <div className="bg-[#FFFFFF] font-sans text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      <header className="border-b border-[#E2E2E2] bg-[#FFFFFF] pb-10 pt-8 lg:pb-14 lg:pt-12">
        <div className={WRAP_SWISS}>
          <div className="grid grid-cols-1 divide-y divide-[#E2E2E2] border-y border-[#E2E2E2] font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 py-2.5 sm:pr-5">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
              <span className="text-[#0A0A0A]">LEGAL / {eyebrow}</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-center sm:px-5">
              <span>UPDATED · {updated}</span>
            </div>
            <div className="flex items-center py-2.5 sm:justify-end sm:pl-5">
              <span>CO. NO. {company.companyNumber}</span>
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
                {title}
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-8 border-t border-[#E2E2E2] pt-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="text-[clamp(2.4rem,1.4rem+3.8vw,4.75rem)] font-bold leading-[0.96] tracking-[-0.04em] text-[#0A0A0A]">
                {title}.
              </h1>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[#E2E2E2] lg:pl-8">
              <p className="text-[0.98rem] leading-[1.68] text-[#3F3F3F]">{intro}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-[#FFFFFF]">
        <div className={cn(WRAP_SWISS, "grid lg:grid-cols-12")}>
          <div className="min-w-0 py-12 lg:col-span-8 lg:border-r lg:border-[#E2E2E2] lg:py-16 lg:pr-12">
            <div className="article max-w-none">{children}</div>
          </div>

          <aside className="pb-14 pt-4 lg:col-span-4 lg:py-16 lg:pl-10">
            <div className="space-y-6 lg:sticky lg:top-24">
              {aside && (
                <div className="[&_a]:font-semibold [&_a]:text-[#0A0A0A] [&_dl]:rounded-none [&_dl]:border-[#E2E2E2] [&_dl]:bg-[#F7F7F7] [&_dl]:text-[#0A0A0A] [&_dt]:text-[#525252]">
                  {aside}
                </div>
              )}

              <div className="grid gap-px border border-[#E2E2E2] bg-[#E2E2E2]">
                <div className="bg-[#FFFFFF] p-6">
                  <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.11em] text-[#525252]">
                    <span className="h-1.5 w-1.5 shrink-0 bg-[#C81E1E]" aria-hidden="true" />
                    01 / DOCUMENT CONTROL
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#3F3F3F]">
                    {company.legalName} ({company.companyJurisdiction}). Questions:{` `}
                    <a href={`mailto:${contact.email}`} className="font-semibold text-[#0A0A0A] underline underline-offset-2">
                      {contact.email}
                    </a>
                    .
                  </p>
                </div>
                <div className="bg-[#F7F7F7] p-6">
                  <div className="flex flex-col gap-2.5">
                    <Link
                      href={sibling.href}
                      className="inline-flex h-11 items-center justify-between rounded-none border border-[#0A0A0A] bg-[#FFFFFF] px-4 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.09em] text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF]"
                    >
                      <span>{sibling.label}</span>
                      <Icon name="arrowRight" size={14} />
                    </Link>
                    <Link
                      href="/"
                      data-surface="dark"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-none bg-[#0A0A0A] px-4 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.09em] text-[#FFFFFF] transition-colors hover:bg-[#262626]"
                    >
                      RETURN HOME
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 5: Heritage (Deep British Pine Banner + Warm Linen & Ivory Canvas)
   ────────────────────────────────────────────────────────────────────────── */

function HeritageLegalPage({ eyebrow, title, intro, path, updated, aside, children }: LegalPageProps) {
  const sibling = siblingPolicy(path);

  return (
    <div className="bg-[#F5F3EE] text-[#1A1E1D] antialiased selection:bg-[#162420] selection:text-[#FCFBFA]">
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
                {title}
              </li>
            </ol>
          </nav>

          <div className="mt-9 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A87A]/80" />
                <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.11em] text-[#C5A87A]">{eyebrow}</p>
              </div>
              <h1
                className={cn(
                  SERIF,
                  "mt-5 text-[clamp(2.35rem,1.4rem+3.2vw,4.15rem)] leading-[1.06] text-[#FCFBFA]",
                )}
              >
                {title}
              </h1>
              <p className="mt-5 max-w-2xl text-[1.02rem] leading-[1.72] text-[#D4DCD8]">{intro}</p>
            </div>
            <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#C5A87A]">Policy record</p>
              <p className="mt-2 text-sm font-medium text-[#FCFBFA]">Last updated: {updated}</p>
              <p className="mt-1 text-sm text-[#D4DCD8]">
                {company.legalName} · Co. No. {company.companyNumber}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-[#F5F3EE] py-14 lg:py-20">
        <div className={cn(WRAP_EDITORIAL, "grid gap-10 lg:grid-cols-12")}>
          <div className="min-w-0 rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-7 sm:p-10 md:p-12 lg:col-span-8">
            <div className="article max-w-none [&_h2]:font-editorial [&_h2]:font-normal [&_h2]:tracking-[-0.02em] [&_h2]:text-[#1A1E1D]">
              {children}
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            {aside && (
              <div className="[&_a]:font-medium [&_a]:text-[#162420] [&_dl]:rounded-lg [&_dl]:border-[#E0DDD4] [&_dl]:border-t-2 [&_dl]:border-t-[#9A7B4F] [&_dl]:bg-[#FCFBFA] [&_dl]:text-[#1A1E1D] [&_dt]:text-[#755B34]">
                {aside}
              </div>
            )}
            <div className="rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] p-6">
              <span aria-hidden="true" className="block h-[2px] w-7 bg-[#9A7B4F]" />
              <p className="mt-3.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-[#755B34]">
                Governance &amp; contact
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4A524F]">
                Contact our data protection desk at{" "}
                <a href={`mailto:${contact.email}`} className="font-medium text-[#162420] underline underline-offset-2">
                  {contact.email}
                </a>{" "}
                or speak with our 24/7 control room on{" "}
                <a href={contact.phone.href} className="font-medium tabular text-[#162420] underline underline-offset-2">
                  {contact.phone.display}
                </a>
                .
              </p>
              <div className="mt-5 flex flex-col gap-2.5 border-t border-[#E0DDD4] pt-5">
                <Link
                  href={sibling.href}
                  className="inline-flex h-11 items-center justify-between rounded-md border border-[#CCC7BA] bg-[#F5F3EE] px-4 text-sm font-medium text-[#162420] transition-colors hover:border-[#162420]"
                >
                  <span>Read {sibling.label}</span>
                  <Icon name="arrowRight" size={14} />
                </Link>
                <Link
                  href="/"
                  data-surface="dark"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#162420] px-4 text-sm font-medium text-[#FCFBFA] transition-colors hover:bg-[#213630]"
                >
                  Return to homepage
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme Dispatcher
   ────────────────────────────────────────────────────────────────────────── */

export function LegalPage(props: LegalPageProps) {
  const { theme } = useSiteTheme();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: props.title, path: props.path },
        ])}
      />
      {theme === "2" ? (
        <MinimalLegalPage {...props} />
      ) : theme === "3" ? (
        <CorporateLegalPage {...props} />
      ) : theme === "4" ? (
        <SwissLegalPage {...props} />
      ) : theme === "5" ? (
        <HeritageLegalPage {...props} />
      ) : (
        <ClassicLegalPage {...props} />
      )}
    </>
  );
}
