"use client";

import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import {
  ChristmasBanner,
  FaqSection,
  NumberedGrid,
  PricingSection,
  QuoteCta,
  TrustBadges,
} from "@/components/sections/shared";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { photos } from "@/content/media";
import { accreditations, contact, whatsappLink } from "@/content/site";
import {
  manchesterBoroughs,
  manchesterCorridors,
  manchesterFaqs,
  manchesterHub,
  manchesterPostcodes,
  manchesterServices,
  manchesterStandards,
  manchesterZones,
} from "@/content/manchester";

const heroChips = [
  "Trafford Park (M17)",
  "City Centre & Salford Quays",
  "Airport City (M22)",
  "Heywood & Stakehill (M62)",
  "Logistics North (BL5)",
  "Bredbury (SK6)",
] as const;

const manchesterWhatsapp = whatsappLink(
  "Hello Pristine FM, I would like to enquire about K9 patrol dogs or security guarding in Greater Manchester.",
);

const hubAppointmentNote =
  "Commercial operations hub — site visits and client meetings by appointment. 24/7 operational dispatch is handled directly through our UK control room.";

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic Dark Obsidian & White Daylight
   ────────────────────────────────────────────────────────────────────────── */

function ManchesterClassic() {
  return (
    <>
      <PageHero
        title="K9 Security & Guarding in Manchester"
        eyebrow="Greater Manchester · M2 1DH hub"
        intro={
          <>
            Coordinated from our central Manchester hub at {manchesterHub.fullAddress}, we deploy commercial B2B patrol
            dog units (from £18.00/hr, SIA-licensed handlers holding the NASDU Level 2 Award) and static security guards
            (from £17.90/hr) across all ten Greater Manchester boroughs and Warrington — with a free site risk
            assessment and written quote within 48 hours.
          </>
        }
        image="dogUnitDusk"
        crumbs={[{ name: "Manchester", path: "/manchester/" }]}
        form
        formService="K9 security"
        showShutdownDates
        chips={[...heroChips]}
        chipsHref="#manchester-zones"
        primaryCta={{ label: "Get a quote", href: "#quote" }}
      />

      <div className="relative z-10 -mt-4 pb-4">
        <div className="wrap">
          <TrustBadges />
        </div>
      </div>

      {/* Local Commercial & Industrial Zones */}
      <Section tone="night" id="manchester-zones" aria-labelledby="manchester-zones-title" className="scroll-mt-24">
        <div className="wrap">
          <SectionHeading
            id="manchester-zones-title"
            eyebrow="Local commercial & industrial zones"
            title="Key estates we protect across Greater Manchester"
            lede="Dedicated out-of-hours patrol dog teams and SIA-licensed static officers protecting construction compounds, distribution hubs, industrial yards and empty commercial buildings."
          />

          <Stagger as="ol" className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {manchesterZones.map((zone, i) => (
              <StaggerItem
                as="li"
                key={zone.name}
                className="group flex flex-col rounded-xl border border-line bg-ink/85 p-7 transition-colors hover:border-line-strong"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-label tabular text-[#a8a8a8]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="border border-line-strong bg-night-2 px-2.5 py-1 font-mono text-[0.72rem] tracking-[0.04em] text-[#e0e0e0]">
                    {zone.postcodes}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold leading-snug text-white">{zone.name}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-[#b8b8b8]">{zone.summary}</p>

                <div className="mt-auto border-t border-line pt-5">
                  <p className="font-label text-[0.65rem] text-[#a8a8a8]">Night-time risks deterred</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#e0e0e0]">{zone.risks}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* Greater Manchester Coverage, Boroughs & Motorway Corridors */}
      <Section tone="ink" aria-labelledby="manchester-coverage-title">
        <div className="wrap">
          <SectionHeading
            id="manchester-coverage-title"
            eyebrow="Regional hub · M2 1DH"
            title="Greater Manchester coverage & corridors"
            lede="Local operational coordination backed by our 24/7 UK control room across all ten Greater Manchester boroughs and Warrington."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col rounded-xl border border-line-strong bg-night p-7 md:p-8">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 font-label text-white">
                    <Icon name="pin" size={16} className="text-signal" />
                    {manchesterHub.officeName}
                  </p>
                  <span className="border border-line-strong bg-night-2 px-2.5 py-0.5 font-mono text-[0.72rem] text-[#e0e0e0]">
                    {manchesterHub.postcode}
                  </span>
                </div>

                <address className="mt-5 font-display text-2xl not-italic leading-snug text-white">
                  {manchesterHub.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>

                <p className="mt-4 text-[0.95rem] leading-relaxed text-[#b8b8b8]">{manchesterHub.note}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#a8a8a8]">{hubAppointmentNote}</p>

                <div className="mt-7 space-y-3 border-t border-line pt-6">
                  <a
                    href={contact.phone.href}
                    className="flex items-center justify-between gap-4 rounded-lg bg-cta px-5 py-4 text-white transition-colors hover:bg-cta-hover"
                  >
                    <span>
                      <span className="block font-label text-[0.65rem] text-white/85">24/7 control room</span>
                      <span className="mt-1 block font-display text-2xl tabular leading-none text-white">
                        {contact.phone.display}
                      </span>
                    </span>
                    <Icon name="phone" size={20} className="shrink-0 text-white" />
                  </a>

                  <a
                    href={manchesterWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 rounded-lg border border-whatsapp/45 bg-ink/50 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-whatsapp/80 hover:bg-whatsapp/10"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon name="whatsapp" size={18} className="text-whatsapp" />
                      WhatsApp Manchester enquiries
                    </span>
                    <Icon name="arrowUpRight" size={16} className="text-[#b8b8b8]" />
                  </a>
                </div>

                <div className="mt-7 border-t border-line pt-6">
                  <p className="font-label text-[0.68rem] text-[#a8a8a8]">Regular postcode coverage</p>
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label="Greater Manchester postcode areas covered">
                    {manchesterPostcodes.map((code) => (
                      <li
                        key={code}
                        className="border border-line-strong bg-night-2 px-2.5 py-1 font-mono text-xs text-[#e0e0e0]"
                      >
                        {code}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col gap-6 lg:col-span-7">
              <Reveal delay={0.08} className="rounded-xl border border-line bg-night p-7 md:p-8">
                <p className="font-label text-[0.68rem] text-[#a8a8a8]">Borough coverage</p>
                <h3 className="mt-2 font-display text-2xl text-white">
                  All 10 Greater Manchester boroughs &amp; Warrington
                </h3>
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
                  {manchesterBoroughs.map((borough) => (
                    <li
                      key={borough}
                      className="flex items-center gap-2.5 border-b border-line py-2.5 text-[0.95rem] font-medium text-white"
                    >
                      <Icon name="check" size={15} className="shrink-0 text-signal" />
                      {borough}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.14} className="rounded-xl border border-line bg-night p-7 md:p-8">
                <p className="font-label text-[0.68rem] text-[#a8a8a8]">Rapid corridor access</p>
                <h3 className="mt-2 font-display text-2xl text-white">Key motorway corridors</h3>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {manchesterCorridors.map((corridor) => (
                    <li key={corridor.code} className="rounded-lg border border-line bg-night-2/70 p-5">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center bg-white px-2.5 py-1 font-mono text-xs font-bold tracking-[0.06em] text-ink">
                          {corridor.code}
                        </span>
                        <span className="text-sm font-semibold text-white">{corridor.label}</span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#b8b8b8]">{corridor.detail}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      {/* Services Deployed Across Manchester */}
      <Section tone="night" aria-labelledby="manchester-services-title">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              id="manchester-services-title"
              eyebrow="Commercial B2B security"
              title="Services deployed across Manchester"
              lede="Commercial patrol dog units, SIA-licensed static guarding and fire safety cover across Greater Manchester — managed by one account manager and one 24/7 UK control room."
              className="lg:col-span-8"
            />
            <Reveal className="lg:col-span-4">
              <div className="rounded-lg border border-line-strong bg-night-2 p-5 text-sm leading-relaxed text-[#b8b8b8]">
                <span className="font-semibold text-white">Commercial patrol dogs only.</span> All K9 units work to BS
                8517-1 and the Guard Dogs Act 1975 for commercial B2B sites. We do not offer domestic protection dogs,
                search dogs or drug detection dogs.
              </div>
            </Reveal>
          </div>

          <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {manchesterServices.map((svc, i) => {
              const ph = photos[svc.image];
              return (
                <StaggerItem key={svc.href}>
                  <Link
                    href={svc.href}
                    className="group flex h-full flex-col overflow-hidden border border-line bg-night-2 transition-colors hover:border-line-strong"
                  >
                    <span className="relative block aspect-[16/10] overflow-hidden">
                      <Image
                        src={ph.src}
                        alt={ph.alt}
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                        className="photo-grade photo-grade-hover object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        style={{ objectPosition: ph.focus }}
                      />
                      <span className="absolute left-4 top-4 bg-ink/85 px-2 py-1 font-label tabular text-white">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {svc.rate && (
                        <span className="absolute right-4 top-4 bg-ink/90 px-2.5 py-1 font-mono text-[0.72rem] font-semibold text-white">
                          {svc.rate}
                        </span>
                      )}
                    </span>

                    <span className="flex flex-1 flex-col p-6 md:p-7">
                      <span className="block font-display text-[1.75rem] leading-snug text-white">{svc.title}</span>
                      <span className="mt-3 block text-[0.94rem] leading-relaxed text-[#b8b8b8]">{svc.body}</span>
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-white">
                        Explore service
                        <Icon
                          name="arrowRight"
                          size={16}
                          className="text-signal transition-transform duration-500 group-hover:translate-x-1"
                        />
                      </span>
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Section>

      <PricingSection which="both" title="Transparent rates for Manchester sites" quoteHref="#quote" />

      {/* Standards & Compliance in Manchester */}
      <Section tone="night" aria-labelledby="manchester-standards-title">
        <div className="wrap">
          <SectionHeading
            id="manchester-standards-title"
            eyebrow="Audited standards & compliance"
            title="Standards & compliance in Manchester"
            lede="Every Greater Manchester officer and dog handler works under audited SIA Approved Contractor procedures, NASDU Associate Company Membership (C/0921), BS 7858 screening, Guard Dogs Act 1975 compliance and ICO data protection registration."
          />

          <div className="mt-14">
            <NumberedGrid items={manchesterStandards} columns={2} icons={["shield", "paw", "check", "radio"]} />
          </div>

          <Reveal delay={0.12} className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border border-line bg-ink/80 px-6 py-5 text-sm text-[#b8b8b8]">
              <span>
                Verify our accreditations directly: SIA Approved Contractor (register ref{" "}
                <span className="font-mono text-white">BOSESESC02</span>), NASDU{" "}
                <span className="font-mono text-white">{accreditations.nasdu.membership}</span>, BS 7858 vetting &amp;
                ICO registered.
              </span>
              <span className="flex flex-wrap items-center gap-4">
                <a
                  href={accreditations.sia.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-4 hover:text-signal-hover"
                >
                  SIA register <Icon name="arrowUpRight" size={14} />
                </a>
                <a
                  href={accreditations.nasdu.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-4 hover:text-signal-hover"
                >
                  NASDU certificate <Icon name="arrowUpRight" size={14} />
                </a>
              </span>
            </div>
          </Reveal>
        </div>
      </Section>

      <ChristmasBanner />
      <FaqSection faqs={manchesterFaqs} title="Manchester security FAQs" />
      <QuoteCta
        title="Arrange a free site check in Manchester"
        service="K9 security"
        showShutdownDates
        image="handlerMalinoisSite"
      />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Main ManchesterView Switcher
   ────────────────────────────────────────────────────────────────────────── */

export function ManchesterView() {
  return <ManchesterClassic />;
}
