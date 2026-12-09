"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { company, contact, offices, accreditations, coverageAreas, whatsappLink } from "@/content/site";
import { navigation } from "@/content/services";
import { Icon, type IconName } from "@/components/ui/Icon";
import { CookieSettingsLink } from "./CookieSettingsLink";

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

const linkClass = "text-[0.92rem] text-muted transition-colors hover:text-white";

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
              © {year} {company.legalName} • Registered in {company.companyJurisdiction}, company no. {company.companyNumber} • Website by{" "}
              <a
                href="https://jgsoftsolutions.com/"
                target="_blank"
                rel="noopener"
                className="text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                jgsoftsolutions.com
              </a>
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

export function Footer() {
  return <ClassicFooter />;
}

