import Image from "next/image";
import Link from "next/link";
import { company, contact, offices, accreditations, whatsappLink } from "@/content/site";
import { navigation } from "@/content/services";
import { Logo } from "./Logo";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { CookieSettingsLink } from "./CookieSettingsLink";

const companyLinks = [
  { label: "About Pristine FM", href: "/about-us/" },
  { label: "All services", href: "/services/" },
  { label: "Blog & News", href: "/blogs/" },
  { label: "Contact", href: "/contact-us/" },
  { label: "Get a quote", href: "/get-a-quote/" },
];

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="font-label text-faint">{title}</p>
      <ul className="mt-5 space-y-3 text-[0.95rem]">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link className="text-muted transition-colors hover:text-white" href={l.href}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const dogs = navigation[0].links;
  const rest = navigation.slice(1).flatMap((g) => g.links);

  return (
    <footer className="relative overflow-hidden bg-ink pb-24 lg:pb-0">
      {/* Control room call-out */}
      <div className="border-y border-line">
        <div className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 font-label text-muted">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-[pulse-ring_2.4s_ease-out_infinite] rounded-full bg-signal" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
              </span>
              24/7 UK control room · free to call
            </p>
            <a
              href={contact.phone.href}
              className="mt-5 block font-statement text-[clamp(3.4rem,1.5rem+8vw,8.5rem)] tabular text-white transition-colors hover:text-signal-hover"
            >
              {contact.phone.display}
            </a>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <ButtonLink href="/get-a-quote/" size="lg" arrow>
              Get a free quote
            </ButtonLink>
            <ButtonLink href={whatsappLink()} size="lg" variant="whatsapp" icon="whatsapp">
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-muted">{company.description}</p>
          <ul className="mt-8 flex flex-wrap items-center gap-2" aria-label="Accreditations">
            <li>
              <a
                href={accreditations.sia.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-16 items-center bg-white px-3 transition-opacity hover:opacity-90"
                title="SIA Approved Contractor – view register entry"
              >
                <Image src={accreditations.sia.logo} alt="SIA Approved Contractor" width={101} height={122} className="h-12 w-auto" />
              </a>
            </li>
            <li>
              <a
                href={accreditations.nasdu.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-16 items-center bg-white px-3 transition-opacity hover:opacity-90"
                title={`NASDU Associate Company Member ${accreditations.nasdu.membership} – view certificate`}
              >
                <Image src={accreditations.nasdu.logo} alt="NASDU Associate Company Member" width={535} height={210} className="h-11 w-auto" />
              </a>
            </li>
            <li>
              <span className="flex h-16 items-center bg-white px-3" title={accreditations.ico.name}>
                <Image src={accreditations.ico.logo} alt={accreditations.ico.name} width={400} height={225} className="h-12 w-auto" />
              </span>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
          <Column title="K9 security" links={dogs} />
          <Column title="Services" links={rest} />
          <Column title="Company" links={companyLinks} />
        </nav>

        <div className="lg:col-span-3">
          <p className="font-label text-faint">Contact</p>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            <li>
              <a href={contact.mobile.href} className="flex items-center gap-3 text-muted hover:text-white">
                <Icon name="phone" size={17} className="text-faint" /> Mobile {contact.mobile.display}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted hover:text-white">
                <Icon name="whatsapp" size={17} className="text-whatsapp" /> WhatsApp {contact.whatsapp.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 break-all text-muted hover:text-white">
                <Icon name="mail" size={17} className="shrink-0 text-faint" /> {contact.email}
              </a>
            </li>
          </ul>
          <ul className="mt-8 space-y-4 border-t border-line pt-6 text-sm text-faint">
            {offices.map((o) => (
              <li key={o.city}>
                <span className="font-label text-muted">{o.city}</span>
                <address className="mt-1 not-italic leading-relaxed">{o.lines.join(", ")}</address>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-3 py-6 text-sm text-faint md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.legalName}. Registered in {company.companyJurisdiction}, company no. {company.companyNumber}.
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

      {/* Oversized wordmark, cropped by the page edge */}
      <div aria-hidden="true" className="relative hidden select-none overflow-hidden lg:block">
        <p className="wrap -mb-[0.16em] font-statement text-[clamp(8rem,21vw,22rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.09)]">
          Pristine FM
        </p>
      </div>
    </footer>
  );
}
