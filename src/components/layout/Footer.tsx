"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { company, contact, offices, accreditations, coverageAreas, whatsappLink } from "@/content/site";
import { navigation } from "@/content/services";
import { Icon, type IconName } from "@/components/ui/Icon";
import { CookieSettingsLink } from "./CookieSettingsLink";
import { Logo } from "./Logo";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

const classicCompanyLinks = [
  { label: "About Pristine FM", href: "/about-us/" },
  { label: "Manchester", href: "/manchester/" },
  { label: "All services", href: "/services/" },
  { label: "Contact us", href: "/contact-us/" },
];

const classicResourceLinks = [
  { label: "Blog & News", href: "/blogs/" },
  { label: "Privacy policy", href: "/privacy-policy/" },
  { label: "Cookie policy", href: "/cookie-policy/" },
];

const minimalCompanyLinks = [
  { label: "About Pristine FM", href: "/about-us/" },
  { label: "Blog & News", href: "/blogs/" },
  { label: "Contact us", href: "/contact-us/" },
  { label: "Privacy policy", href: "/privacy-policy/" },
  { label: "Cookie policy", href: "/cookie-policy/" },
];

const linkClass = "text-[0.92rem] text-muted transition-colors hover:text-white";
const minimalLinkClass = "text-[0.88rem] text-[#525252] transition-colors hover:text-[#171717]";

function Heading({ children }: { children: ReactNode }) {
  return <p className="text-[0.95rem] font-semibold text-white">{children}</p>;
}

function Column({
  title,
  links,
  className,
  children,
}: {
  title: string;
  links: { label: string; href: string }[];
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={className}>
      <Heading>{title}</Heading>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link className={linkClass} href={l.href}>
              {l.label}
            </Link>
          </li>
        ))}
        {children}
      </ul>
    </div>
  );
}

function RoundLink({ href, icon, label, external }: { href: string; icon: IconName; label: string; external?: boolean }) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.07] text-white transition-colors hover:bg-cta hover:text-white"
    >
      <Icon name={icon} size={16} />
    </a>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic Dark Footer (full intact wordmark, no duplicate CTA card)
   ────────────────────────────────────────────────────────────────────────── */

function ClassicFooter() {
  const year = new Date().getFullYear();
  const dogs = navigation[0].links;
  const rest = navigation.slice(1).flatMap((g) => g.links);

  return (
    <footer className="bg-ink px-3 pb-28 pt-3 sm:px-5 lg:pb-16">
      <div className="rounded-[28px] border border-dashed border-line-strong">
        <div className="wrap pt-12 md:pt-14">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-12 lg:gap-x-8">
            <Column title="Company" links={classicCompanyLinks} className="lg:col-span-2">
              <li>
                <Link href="/get-a-quote/" className="inline-flex items-center gap-2 text-[0.92rem] font-medium text-signal-hover hover:text-white">
                  Get a quote
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-signal/25">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal-hover" />
                  </span>
                </Link>
              </li>
            </Column>

            <Column title="K9 Security" links={dogs} className="lg:col-span-2" />
            <Column title="Services" links={rest} className="lg:col-span-3" />

            <Column title="Resources" links={classicResourceLinks} className="lg:col-span-2">
              <li>
                <CookieSettingsLink className={linkClass} />
              </li>
            </Column>

            <div className="col-span-2 sm:col-span-2 lg:col-span-3">
              <Heading>Get in touch</Heading>
              <div className="mt-5 space-y-3 text-[0.92rem] leading-relaxed text-muted">
                <a
                  href={contact.phone.href}
                  className="flex items-center gap-2 font-semibold tabular text-white transition-colors hover:text-signal-hover"
                >
                  <Icon name="phone" size={15} className="text-signal-hover" />
                  {contact.phone.display}
                </a>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-2 break-all transition-colors hover:text-white">
                  <Icon name="mail" size={15} className="shrink-0 text-faint" />
                  {contact.email}
                </a>
                <ul className="space-y-2 pt-1">
                  {offices.map((o) => (
                    <li key={o.city} className="flex gap-2">
                      <Icon name="pin" size={15} className="mt-[3px] shrink-0 text-faint" />
                      {o.city === "Manchester" ? (
                        <Link href="/manchester/" className="not-italic transition-colors hover:text-white">
                          <address className="not-italic">{o.lines.join(", ")}</address>
                        </Link>
                      ) : (
                        <address className="not-italic">{o.lines.join(", ")}</address>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="mt-6 flex flex-wrap items-center gap-2" aria-label="Accreditations">
                <li>
                  <a
                    href={accreditations.sia.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center rounded-[6px] bg-white px-2 transition-opacity hover:opacity-90"
                    title="SIA Approved Contractor – view register entry"
                  >
                    <Image src={accreditations.sia.logo} alt="SIA Approved Contractor" width={101} height={122} className="h-8 w-auto" />
                  </a>
                </li>
                <li>
                  <a
                    href={accreditations.nasdu.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center rounded-[6px] bg-white px-2 transition-opacity hover:opacity-90"
                    title={`NASDU Associate Company Member ${accreditations.nasdu.membership} – view certificate`}
                  >
                    <Image src={accreditations.nasdu.logo} alt="NASDU Associate Company Member" width={535} height={210} className="h-7 w-auto" />
                  </a>
                </li>
                <li>
                  <span className="flex h-11 items-center rounded-[6px] bg-white px-2" title={accreditations.ico.name}>
                    <Image src={accreditations.ico.logo} alt={accreditations.ico.name} width={400} height={225} className="h-8 w-auto" />
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Full intact wordmark + coverage (zero clipping) */}
          <div className="mt-14 flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="order-2 flex items-center gap-4 lg:order-1" aria-hidden="true">
              <Image
                src="/brand/shield.png"
                alt=""
                width={240}
                height={280}
                className="h-14 w-auto shrink-0 sm:h-16 md:h-20"
                sizes="80px"
              />
              <span className="whitespace-nowrap font-display text-[clamp(2.2rem,1.4rem+3.2vw,4.4rem)] leading-none tracking-[-0.035em] text-white">
                Pristine FM
              </span>
            </div>
            <div className="order-1 max-w-md lg:order-2 lg:text-right">
              <p className="text-[0.95rem] font-semibold text-white">
                Protecting UK sites for <span className="text-signal-hover">{company.yearsProtecting} years</span>
              </p>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-faint">{coverageAreas.join(" • ")}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-dashed border-line-strong">
          <div className="wrap flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
            <p className="text-[0.82rem] text-faint">
              © {year} {company.legalName} • Registered in {company.companyJurisdiction}, company no. {company.companyNumber}
            </p>
            <div className="flex items-center gap-2">
              <RoundLink href={contact.phone.href} icon="phone" label={`Call ${contact.phone.display}`} />
              <RoundLink href={whatsappLink()} icon="whatsapp" label="WhatsApp us" external />
              <RoundLink href={`mailto:${contact.email}`} icon="mail" label={`Email ${contact.email}`} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 2: Serene Architectural Minimal Footer
   ────────────────────────────────────────────────────────────────────────── */

function MinimalFooter() {
  const year = new Date().getFullYear();
  const k9AndGuarding = [
    ...navigation[0].links,
    ...navigation[2].links,
    ...navigation[3].links,
  ];
  const sitesAndManchester = [
    ...navigation[1].links,
    { label: "Manchester security", href: "/manchester/" },
    { label: "All services", href: "/services/" },
    { label: "Get a quote", href: "/get-a-quote/" },
  ];

  return (
    <footer className="border-t border-[#E6E4DE] bg-[#F3F1EC] pb-28 pt-16 text-[#171717] lg:pb-16">
      <div className="wrap">
        {/* Top 12-column architectural directory */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo tone="dark" minimal />
            <p className="mt-5 max-w-xs text-[0.92rem] leading-relaxed text-[#525252]">
              {company.yearsProtecting} years protecting commercial, construction and vacant sites across the UK.
            </p>
            <div className="mt-6 space-y-2">
              <a
                href={contact.phone.href}
                className="block text-[1.05rem] font-semibold tabular text-[#171717] transition-colors hover:text-[#525252]"
              >
                {contact.phone.display}
              </a>
              <p className="text-[0.8rem] text-[#595959]">24/7 UK control room · free to call</p>
              <a
                href={`mailto:${contact.email}`}
                className="inline-block pt-1 text-[0.88rem] text-[#525252] underline decoration-[#D6D3CB] underline-offset-4 transition-colors hover:decoration-[#171717] hover:text-[#171717]"
              >
                {contact.email}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            <div>
              <p className="border-b border-[#E6E4DE] pb-3 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#595959]">
                K9 &amp; Guarding
              </p>
              <ul className="mt-4 space-y-2.5">
                {k9AndGuarding.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={minimalLinkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="border-b border-[#E6E4DE] pb-3 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#595959]">
                Sites &amp; Manchester
              </p>
              <ul className="mt-4 space-y-2.5">
                {sitesAndManchester.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={minimalLinkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="border-b border-[#E6E4DE] pb-3 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#595959]">
                Company &amp; Policies
              </p>
              <ul className="mt-4 space-y-2.5">
                {minimalCompanyLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={minimalLinkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <CookieSettingsLink className={minimalLinkClass} />
                </li>
              </ul>
            </div>

            <div>
              <p className="border-b border-[#E6E4DE] pb-3 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#595959]">
                Offices
              </p>
              <ul className="mt-4 space-y-4 text-[0.84rem] leading-relaxed text-[#525252]">
                {offices.map((o) => (
                  <li key={o.city}>
                    {o.city === "Manchester" ? (
                      <Link href="/manchester/" className="group inline-flex items-center gap-1 font-medium text-[#171717] hover:underline underline-offset-4">
                        {o.city}
                        <Icon name="arrowUpRight" size={12} className="text-[#595959] transition-colors group-hover:text-[#171717]" />
                      </Link>
                    ) : (
                      <p className="font-medium text-[#171717]">{o.city}</p>
                    )}
                    <address className="mt-0.5 not-italic text-[#525252]">{o.lines.join(", ")}</address>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Framed accreditation strip */}
        <ul className="mt-14 grid gap-3 sm:grid-cols-3" aria-label="Accreditations">
          <li>
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-4 rounded-lg border border-[#E6E4DE] bg-white px-4 py-3.5 transition-colors hover:border-[#D6D3CB]"
              title="SIA Approved Contractor – view register entry"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                <Image src={accreditations.sia.logo} alt="SIA Approved Contractor" width={101} height={122} className="h-9 w-auto" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block text-[0.86rem] font-semibold text-[#171717]">SIA Approved Contractor</span>
                <span className="block text-[0.76rem] text-[#595959] group-hover:text-[#525252]">Verify on Home Office register ↗</span>
              </span>
            </a>
          </li>
          <li>
            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-4 rounded-lg border border-[#E6E4DE] bg-white px-4 py-3.5 transition-colors hover:border-[#D6D3CB]"
              title={`NASDU Associate Company Member ${accreditations.nasdu.membership} – view certificate`}
            >
              <span className="flex h-10 w-14 shrink-0 items-center justify-center">
                <Image src={accreditations.nasdu.logo} alt="NASDU Associate Company Member" width={535} height={210} className="h-auto w-full" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block text-[0.86rem] font-semibold text-[#171717]">NASDU {accreditations.nasdu.membership}</span>
                <span className="block text-[0.76rem] text-[#595959] group-hover:text-[#525252]">Level 2 Award handlers ↗</span>
              </span>
            </a>
          </li>
          <li>
            <div
              className="flex h-full items-center gap-4 rounded-lg border border-[#E6E4DE] bg-white px-4 py-3.5"
              title={accreditations.ico.name}
            >
              <span className="flex h-10 w-12 shrink-0 items-center justify-center">
                <Image src={accreditations.ico.logo} alt={accreditations.ico.name} width={400} height={225} className="h-8 w-auto" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block text-[0.86rem] font-semibold text-[#171717]">ICO Registered</span>
                <span className="block text-[0.76rem] text-[#595959]">UK GDPR &amp; Data Protection Act 2018</span>
              </span>
            </div>
          </li>
        </ul>

        {/* Clean hairline copyright bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-[#E6E4DE] pt-6 text-[0.82rem] text-[#595959] md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.legalName} · Registered in {company.companyJurisdiction}, company no. {company.companyNumber}
          </p>
          <div className="flex flex-wrap items-center gap-5 text-[#525252]">
            <a href={contact.phone.href} className="tabular transition-colors hover:text-[#171717]">
              Phone · {contact.phone.display}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#171717]"
            >
              WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="transition-colors hover:text-[#171717]">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Footer() {
  const { theme } = useSiteTheme();
  switch (theme) {
    case "2":
      return <MinimalFooter />;
    case "3":
      return <CorporateFooter />;
    case "4":
      return <SwissFooter />;
    case "5":
      return <HeritageFooter />;
    default:
      return <ClassicFooter />;
  }
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 3: Corporate Deep British Navy Institutional Footer
   ────────────────────────────────────────────────────────────────────────── */

function CorporateFooter() {
  const year = new Date().getFullYear();
  const k9AndGuarding = [...navigation[0].links, ...navigation[2].links, ...navigation[3].links];
  const sitesAndManchester = [
    ...navigation[1].links,
    { label: "Manchester security", href: "/manchester/" },
    { label: "All services", href: "/services/" },
    { label: "Get a quote", href: "/get-a-quote/" },
  ];
  const corpLinkCls = "text-[0.88rem] text-white/75 transition-colors hover:text-white";

  return (
    <footer data-surface="dark" className="border-t border-white/10 bg-[#0F1F36] pb-28 pt-16 text-white lg:pb-16">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo tone="light" minimal />
            <p className="mt-5 max-w-xs text-[0.92rem] leading-relaxed text-white/75">
              {company.yearsProtecting} years protecting commercial, construction and vacant sites across the UK.
            </p>
            <div className="mt-6 space-y-2">
              <a
                href={contact.phone.href}
                className="block text-[1.1rem] font-semibold tabular text-white transition-colors hover:text-white/80"
              >
                {contact.phone.display}
              </a>
              <p className="text-[0.8rem] text-white/60">24/7 UK control room · free to call</p>
              <a
                href={`mailto:${contact.email}`}
                className="inline-block pt-1 text-[0.88rem] text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white hover:text-white"
              >
                {contact.email}
              </a>
            </div>
            <p className="mt-6 max-w-xs text-[0.78rem] leading-relaxed text-white/55">{coverageAreas.join(" · ")}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            <div>
              <p className="border-b border-white/15 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-white/60">
                K9 &amp; Guarding
              </p>
              <ul className="mt-4 space-y-2.5">
                {k9AndGuarding.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={corpLinkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="border-b border-white/15 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-white/60">
                Sites &amp; Manchester
              </p>
              <ul className="mt-4 space-y-2.5">
                {sitesAndManchester.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={corpLinkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="border-b border-white/15 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-white/60">
                Company &amp; Policies
              </p>
              <ul className="mt-4 space-y-2.5">
                {minimalCompanyLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={corpLinkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <CookieSettingsLink className={corpLinkCls} />
                </li>
              </ul>
            </div>

            <div>
              <p className="border-b border-white/15 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-white/60">
                Offices
              </p>
              <ul className="mt-4 space-y-4 text-[0.84rem] leading-relaxed text-white/75">
                {offices.map((o) => (
                  <li key={o.city}>
                    {o.city === "Manchester" ? (
                      <Link
                        href="/manchester/"
                        className="group inline-flex items-center gap-1 font-semibold text-white underline-offset-4 hover:underline"
                      >
                        {o.city}
                        <Icon name="arrowUpRight" size={12} className="text-white/60 transition-colors group-hover:text-white" />
                      </Link>
                    ) : (
                      <p className="font-semibold text-white">{o.city}</p>
                    )}
                    <address className="mt-0.5 not-italic text-white/70">{o.lines.join(", ")}</address>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* White-backed institutional accreditation plates */}
        <ul className="mt-14 grid gap-3 sm:grid-cols-3" aria-label="Accreditations">
          <li>
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-4 rounded-md border border-white/15 bg-white px-4 py-3.5 text-[#0F1F36] transition-opacity hover:opacity-95"
              title="SIA Approved Contractor – view register entry"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                <Image src={accreditations.sia.logo} alt="SIA Approved Contractor" width={101} height={122} className="h-9 w-auto" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block text-[0.86rem] font-semibold text-[#0F1F36]">SIA Approved Contractor</span>
                <span className="block text-[0.76rem] text-[#3D4C61]">Verify on Home Office register ↗</span>
              </span>
            </a>
          </li>
          <li>
            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-4 rounded-md border border-white/15 bg-white px-4 py-3.5 text-[#0F1F36] transition-opacity hover:opacity-95"
              title={`NASDU Associate Company Member ${accreditations.nasdu.membership} – view certificate`}
            >
              <span className="flex h-10 w-14 shrink-0 items-center justify-center">
                <Image src={accreditations.nasdu.logo} alt="NASDU Associate Company Member" width={535} height={210} className="h-auto w-full" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block text-[0.86rem] font-semibold text-[#0F1F36]">NASDU {accreditations.nasdu.membership}</span>
                <span className="block text-[0.76rem] text-[#3D4C61]">Level 2 Award handlers ↗</span>
              </span>
            </a>
          </li>
          <li>
            <div
              className="flex h-full items-center gap-4 rounded-md border border-white/15 bg-white px-4 py-3.5 text-[#0F1F36]"
              title={accreditations.ico.name}
            >
              <span className="flex h-10 w-12 shrink-0 items-center justify-center">
                <Image src={accreditations.ico.logo} alt={accreditations.ico.name} width={400} height={225} className="h-8 w-auto" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block text-[0.86rem] font-semibold text-[#0F1F36]">ICO Registered</span>
                <span className="block text-[0.76rem] text-[#3D4C61]">UK GDPR &amp; Data Protection Act 2018</span>
              </span>
            </div>
          </li>
        </ul>

        {/* Clean legal copyright bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 text-[0.82rem] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.legalName} · Registered in {company.companyJurisdiction}, company no. {company.companyNumber}
          </p>
          <div className="flex flex-wrap items-center gap-5 text-white/75">
            <a href={contact.phone.href} className="tabular transition-colors hover:text-white">
              Phone · {contact.phone.display}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
              WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 4: Swiss Pure-White Architectural Grid Footer
   ────────────────────────────────────────────────────────────────────────── */

function SwissFooter() {
  const year = new Date().getFullYear();
  const k9AndGuarding = [...navigation[0].links, ...navigation[2].links, ...navigation[3].links];
  const sitesAndManchester = [
    ...navigation[1].links,
    { label: "Manchester security", href: "/manchester/" },
    { label: "All services", href: "/services/" },
    { label: "Get a quote", href: "/get-a-quote/" },
  ];
  const swissLinkCls = "text-[0.86rem] text-[#4A4A4A] transition-colors hover:text-[#0A0A0A]";

  return (
    <footer className="border-t border-[#0A0A0A]/15 bg-white pb-28 text-[#0A0A0A] lg:pb-14">
      <div className="wrap">
        {/* Top architectural lockup & direct control-room cell */}
        <div className="grid border-b border-[#E2E2E2] lg:grid-cols-12">
          <div className="py-10 lg:col-span-8 lg:border-r lg:border-[#E2E2E2] lg:pr-10">
            <Link href="/" className="group inline-flex items-center gap-4" aria-label="Pristine FM home">
              <Image
                src="/brand/shield.png"
                alt=""
                width={240}
                height={280}
                className="h-12 w-auto shrink-0 sm:h-14"
                sizes="56px"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[clamp(1.75rem,1.25rem+1.6vw,2.6rem)] tracking-[-0.03em] text-[#0A0A0A]">
                  Pristine FM
                </span>
                <span className="mt-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#717171]">
                  {company.tagline} · Est. {company.yearsProtecting} Years UK
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xl text-[0.88rem] leading-relaxed text-[#4A4A4A]">
              {company.yearsProtecting} years protecting commercial, construction and vacant sites across the UK.{" "}
              <span className="text-[#717171]">{coverageAreas.join(" / ")}</span>
            </p>
          </div>
          <div className="flex flex-col justify-between border-t border-[#E2E2E2] py-8 lg:col-span-4 lg:border-t-0 lg:py-10 lg:pl-8">
            <div>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[#717171]">24/7 UK Control Room</p>
              <a
                href={contact.phone.href}
                className="mt-2 block font-mono text-[1.35rem] font-semibold tabular text-[#0A0A0A] transition-colors hover:text-[#C81E1E]"
              >
                {contact.phone.display}
              </a>
              <p className="mt-1 text-[0.8rem] text-[#717171]">Free to call · nationwide deployment</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E2E2E2] pt-4 font-mono text-[0.74rem]">
              <a href={`mailto:${contact.email}`} className="text-[#0A0A0A] underline underline-offset-4 hover:text-[#C81E1E]">
                {contact.email}
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="uppercase tracking-[0.08em] text-[#4A4A4A] hover:text-[#0A0A0A]"
              >
                WhatsApp ↗
              </a>
            </div>
          </div>
        </div>

        {/* 4-column Swiss hairline directory */}
        <div className="grid grid-cols-1 border-b border-[#E2E2E2] sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-b border-[#E2E2E2] py-8 sm:border-r sm:pr-6 lg:border-b-0">
            <p className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.14em] text-[#717171]">
              01 / K9 &amp; Guarding
            </p>
            <ul className="mt-4 space-y-2.5">
              {k9AndGuarding.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={swissLinkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-b border-[#E2E2E2] py-8 sm:pl-6 lg:border-b-0 lg:border-r lg:px-6">
            <p className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.14em] text-[#717171]">
              02 / Sites &amp; Manchester
            </p>
            <ul className="mt-4 space-y-2.5">
              {sitesAndManchester.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={swissLinkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-b border-[#E2E2E2] py-8 sm:border-b-0 sm:border-r sm:pr-6 lg:px-6">
            <p className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.14em] text-[#717171]">
              03 / Company &amp; Policies
            </p>
            <ul className="mt-4 space-y-2.5">
              {minimalCompanyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={swissLinkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsLink className={swissLinkCls} />
              </li>
            </ul>
          </div>

          <div className="py-8 sm:pl-6">
            <p className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.14em] text-[#717171]">04 / Offices</p>
            <ul className="mt-4 space-y-4 text-[0.84rem] leading-relaxed text-[#4A4A4A]">
              {offices.map((o) => (
                <li key={o.city}>
                  {o.city === "Manchester" ? (
                    <Link
                      href="/manchester/"
                      className="group inline-flex items-center gap-1 font-semibold text-[#0A0A0A] underline-offset-4 hover:underline"
                    >
                      {o.city}
                      <Icon name="arrowUpRight" size={12} className="text-[#717171] transition-colors group-hover:text-[#C81E1E]" />
                    </Link>
                  ) : (
                    <p className="font-semibold text-[#0A0A0A]">{o.city}</p>
                  )}
                  <address className="mt-0.5 not-italic text-[#4A4A4A]">{o.lines.join(", ")}</address>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sharp-bordered accreditation row */}
        <ul
          className="mt-8 grid border border-[#E2E2E2] sm:grid-cols-3 sm:divide-x sm:divide-[#E2E2E2]"
          aria-label="Accreditations"
        >
          <li className="border-b border-[#E2E2E2] sm:border-b-0">
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-4 bg-white px-5 py-4 transition-colors hover:bg-[#F7F7F7]"
              title="SIA Approved Contractor – view register entry"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                <Image src={accreditations.sia.logo} alt="SIA Approved Contractor" width={101} height={122} className="h-9 w-auto" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block font-mono text-[0.74rem] font-semibold uppercase tracking-[0.06em] text-[#0A0A0A]">
                  SIA Approved Contractor
                </span>
                <span className="mt-0.5 block text-[0.76rem] text-[#717171] group-hover:text-[#0A0A0A]">
                  Home Office register ↗
                </span>
              </span>
            </a>
          </li>
          <li className="border-b border-[#E2E2E2] sm:border-b-0">
            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-4 bg-white px-5 py-4 transition-colors hover:bg-[#F7F7F7]"
              title={`NASDU Associate Company Member ${accreditations.nasdu.membership} – view certificate`}
            >
              <span className="flex h-10 w-14 shrink-0 items-center justify-center">
                <Image src={accreditations.nasdu.logo} alt="NASDU Associate Company Member" width={535} height={210} className="h-auto w-full" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block font-mono text-[0.74rem] font-semibold uppercase tracking-[0.06em] text-[#0A0A0A]">
                  NASDU {accreditations.nasdu.membership}
                </span>
                <span className="mt-0.5 block text-[0.76rem] text-[#717171] group-hover:text-[#0A0A0A]">
                  Level 2 Award handlers ↗
                </span>
              </span>
            </a>
          </li>
          <li>
            <div className="flex h-full items-center gap-4 bg-white px-5 py-4" title={accreditations.ico.name}>
              <span className="flex h-10 w-12 shrink-0 items-center justify-center">
                <Image src={accreditations.ico.logo} alt={accreditations.ico.name} width={400} height={225} className="h-8 w-auto" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block font-mono text-[0.74rem] font-semibold uppercase tracking-[0.06em] text-[#0A0A0A]">
                  ICO Registered
                </span>
                <span className="mt-0.5 block text-[0.76rem] text-[#717171]">UK GDPR &amp; Data Protection Act 2018</span>
              </span>
            </div>
          </li>
        </ul>

        {/* Clean Swiss copyright colophon */}
        <div className="mt-8 flex flex-col gap-3 border-t border-[#E2E2E2] pt-6 font-mono text-[0.74rem] text-[#717171] md:flex-row md:items-center md:justify-between">
          <p className="tabular">
            © {year} {company.legalName} · {company.companyJurisdiction} · CO. NO. {company.companyNumber}
          </p>
          <div className="flex flex-wrap items-center gap-5 text-[#4A4A4A]">
            <a href={contact.phone.href} className="tabular transition-colors hover:text-[#0A0A0A]">
              {contact.phone.display}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="uppercase transition-colors hover:text-[#0A0A0A]">
              WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="uppercase transition-colors hover:text-[#0A0A0A]">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 5: Heritage Deep British Pine Executive Footer
   ────────────────────────────────────────────────────────────────────────── */

function HeritageFooter() {
  const year = new Date().getFullYear();
  const k9AndGuarding = [...navigation[0].links, ...navigation[2].links, ...navigation[3].links];
  const sitesAndManchester = [
    ...navigation[1].links,
    { label: "Manchester security", href: "/manchester/" },
    { label: "All services", href: "/services/" },
    { label: "Get a quote", href: "/get-a-quote/" },
  ];
  const heritageLinkCls = "text-[0.88rem] text-[#D7DFDC] transition-colors hover:text-[#FCFBFA]";

  return (
    <footer
      data-surface="dark"
      className="border-t border-[#9A7B4F]/35 bg-[#162420] pb-28 pt-16 text-[#FCFBFA] lg:pb-16"
    >
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo tone="light" minimal />
            <p className="mt-5 max-w-xs text-[0.92rem] leading-relaxed text-[#C4CECA]">
              {company.yearsProtecting} years protecting commercial, construction and vacant sites across the UK.
            </p>
            <div className="mt-6 space-y-2">
              <a
                href={contact.phone.href}
                className="block text-[1.08rem] font-semibold tabular text-[#FCFBFA] transition-colors hover:text-[#C5A87A]"
              >
                {contact.phone.display}
              </a>
              <p className="text-[0.8rem] text-[#98A6A1]">24/7 UK control room · free to call</p>
              <a
                href={`mailto:${contact.email}`}
                className="inline-block pt-1 text-[0.88rem] text-[#D7DFDC] underline decoration-[#9A7B4F]/60 underline-offset-4 transition-colors hover:decoration-[#C5A87A] hover:text-[#FCFBFA]"
              >
                {contact.email}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            <div>
              <p className="border-b border-[#FCFBFA]/12 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#C5A87A]">
                K9 &amp; Guarding
              </p>
              <ul className="mt-4 space-y-2.5">
                {k9AndGuarding.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={heritageLinkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="border-b border-[#FCFBFA]/12 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#C5A87A]">
                Sites &amp; Manchester
              </p>
              <ul className="mt-4 space-y-2.5">
                {sitesAndManchester.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={heritageLinkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="border-b border-[#FCFBFA]/12 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#C5A87A]">
                Company &amp; Policies
              </p>
              <ul className="mt-4 space-y-2.5">
                {minimalCompanyLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={heritageLinkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <CookieSettingsLink className={heritageLinkCls} />
                </li>
              </ul>
            </div>

            <div>
              <p className="border-b border-[#FCFBFA]/12 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#C5A87A]">
                Offices
              </p>
              <ul className="mt-4 space-y-4 text-[0.84rem] leading-relaxed text-[#C4CECA]">
                {offices.map((o) => (
                  <li key={o.city}>
                    {o.city === "Manchester" ? (
                      <Link
                        href="/manchester/"
                        className="group inline-flex items-center gap-1 font-medium text-[#FCFBFA] underline-offset-4 hover:text-[#C5A87A] hover:underline"
                      >
                        {o.city}
                        <Icon name="arrowUpRight" size={12} className="text-[#C5A87A]" />
                      </Link>
                    ) : (
                      <p className="font-medium text-[#FCFBFA]">{o.city}</p>
                    )}
                    <address className="mt-0.5 not-italic text-[#B5C1BD]">{o.lines.join(", ")}</address>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Crisp accreditation cards */}
        <ul className="mt-14 grid gap-3 sm:grid-cols-3" aria-label="Accreditations">
          <li>
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-4 rounded-lg border border-[#9A7B4F]/25 bg-[#FCFBFA] px-4 py-3.5 text-[#1A1E1D] transition-colors hover:border-[#C5A87A]"
              title="SIA Approved Contractor – view register entry"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                <Image src={accreditations.sia.logo} alt="SIA Approved Contractor" width={101} height={122} className="h-9 w-auto" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block text-[0.86rem] font-semibold text-[#1A1E1D]">SIA Approved Contractor</span>
                <span className="block text-[0.76rem] text-[#4A524F]">Verify on Home Office register ↗</span>
              </span>
            </a>
          </li>
          <li>
            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-4 rounded-lg border border-[#9A7B4F]/25 bg-[#FCFBFA] px-4 py-3.5 text-[#1A1E1D] transition-colors hover:border-[#C5A87A]"
              title={`NASDU Associate Company Member ${accreditations.nasdu.membership} – view certificate`}
            >
              <span className="flex h-10 w-14 shrink-0 items-center justify-center">
                <Image src={accreditations.nasdu.logo} alt="NASDU Associate Company Member" width={535} height={210} className="h-auto w-full" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block text-[0.86rem] font-semibold text-[#1A1E1D]">NASDU {accreditations.nasdu.membership}</span>
                <span className="block text-[0.76rem] text-[#4A524F]">Level 2 Award handlers ↗</span>
              </span>
            </a>
          </li>
          <li>
            <div
              className="flex h-full items-center gap-4 rounded-lg border border-[#9A7B4F]/25 bg-[#FCFBFA] px-4 py-3.5 text-[#1A1E1D]"
              title={accreditations.ico.name}
            >
              <span className="flex h-10 w-12 shrink-0 items-center justify-center">
                <Image src={accreditations.ico.logo} alt={accreditations.ico.name} width={400} height={225} className="h-8 w-auto" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block text-[0.86rem] font-semibold text-[#1A1E1D]">ICO Registered</span>
                <span className="block text-[0.76rem] text-[#4A524F]">UK GDPR &amp; Data Protection Act 2018</span>
              </span>
            </div>
          </li>
        </ul>

        {/* Clean executive legal colophon */}
        <div className="mt-10 flex flex-col gap-4 border-t border-[#FCFBFA]/12 pt-6 text-[0.82rem] text-[#98A6A1] md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.legalName} · Registered in {company.companyJurisdiction}, company no. {company.companyNumber}
          </p>
          <div className="flex flex-wrap items-center gap-5 text-[#D7DFDC]">
            <a href={contact.phone.href} className="tabular transition-colors hover:text-[#C5A87A]">
              Phone · {contact.phone.display}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#C5A87A]">
              WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="transition-colors hover:text-[#C5A87A]">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
