import Image from "next/image";
import Link from "next/link";
import { company, contact, offices, accreditations, whatsappLink } from "@/content/site";
import { navigation } from "@/content/services";
import { Logo } from "./Logo";
import { Icon } from "@/components/ui/Icon";
import { CookieSettingsLink } from "./CookieSettingsLink";

const companyLinks = [
  { label: "About Pristine FM", href: "/about-us/" },
  { label: "All services", href: "/services/" },
  { label: "Blog & News", href: "/blogs/" },
  { label: "Contact", href: "/contact-us/" },
  { label: "Get a quote", href: "/get-a-quote/" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const dogs = navigation[0].links;
  const rest = navigation.slice(1).flatMap((g) => g.links);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink pb-24 lg:pb-0">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
      <div className="wrap relative grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-muted">{company.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-16 items-center rounded-md bg-white px-3 transition-transform hover:-translate-y-0.5"
              title="SIA Approved Contractor – view register entry"
            >
              <Image src={accreditations.sia.logo} alt="SIA Approved Contractor" width={101} height={122} className="h-12 w-auto" />
            </a>
            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-16 items-center rounded-md bg-white px-3 transition-transform hover:-translate-y-0.5"
              title={`NASDU Associate Company Member ${accreditations.nasdu.membership} – view certificate`}
            >
              <Image src={accreditations.nasdu.logo} alt="NASDU Associate Company Member" width={535} height={210} className="h-11 w-auto" />
            </a>
            <span className="flex h-16 items-center rounded-md bg-white px-3" title={accreditations.ico.name}>
              <Image src={accreditations.ico.logo} alt={accreditations.ico.name} width={400} height={225} className="h-12 w-auto" />
            </span>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
          <div>
            <p className="font-label text-faint">K9 security</p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              {dogs.map((l) => (
                <li key={l.href}>
                  <Link className="text-muted transition-colors hover:text-white" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-label text-faint">Services</p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              {rest.map((l) => (
                <li key={l.href}>
                  <Link className="text-muted transition-colors hover:text-white" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-label text-faint">Company</p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link className="text-muted transition-colors hover:text-white" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="lg:col-span-3">
          <p className="font-label text-faint">24/7 control room</p>
          <a href={contact.phone.href} className="mt-4 block font-display text-3xl text-white transition-colors hover:text-signal">
            {contact.phone.display}
          </a>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            <li>
              <a href={contact.mobile.href} className="flex items-center gap-3 text-muted hover:text-white">
                <Icon name="phone" size={18} className="text-faint" /> Mobile {contact.mobile.display}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted hover:text-white"
              >
                <Icon name="whatsapp" size={18} className="text-whatsapp" /> WhatsApp {contact.whatsapp.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 break-all text-muted hover:text-white">
                <Icon name="mail" size={18} className="shrink-0 text-faint" /> {contact.email}
              </a>
            </li>
          </ul>
          <ul className="mt-8 space-y-4 text-sm text-faint">
            {offices.map((o) => (
              <li key={o.city}>
                <span className="font-semibold text-muted">{o.city}</span>
                <br />
                {o.lines.join(", ")}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-line">
        <div className="wrap flex flex-col gap-3 py-6 text-sm text-faint md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.legalName}. All rights reserved. Company No. {company.companyNumber} ({company.companyJurisdiction}).
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy-policy/" className="hover:text-white">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/cookie-policy/" className="hover:text-white">
                Cookie policy
              </Link>
            </li>
            <li>
              <CookieSettingsLink className="hover:text-white" />
            </li>
          </ul>
        </div>
      </div>
      {/* Oversized wordmark */}
      <div aria-hidden="true" className="relative hidden select-none overflow-hidden lg:block">
        <p className="wrap -mb-[0.22em] font-display text-[clamp(6rem,15vw,15rem)] leading-none tracking-[-0.05em] text-white/[0.035]">
          PRISTINE FM
        </p>
      </div>
    </footer>
  );
}
