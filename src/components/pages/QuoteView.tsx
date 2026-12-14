"use client";

import { Breadcrumbs, Eyebrow } from "@/components/ui/Section";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ProcessSection, TrustBadges } from "@/components/sections/shared";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";
import { Icon } from "@/components/ui/Icon";
import { contact, pricing, whatsappLink } from "@/content/site";
import { photos } from "@/content/media";

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic (Refined Obsidian Dark)
   ────────────────────────────────────────────────────────────────────────── */

function ClassicQuote() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pb-16 text-white md:pb-24">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <HeroBackdrop photo={photos.handlerNight} opacity={0.4} />
        </div>
        <div className="wrap pt-[calc(var(--header-h)+40px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+56px)]">
          <Breadcrumbs items={[{ name: "Get a quote", path: "/get-a-quote/" }]} />
          <div className="mt-10 grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>No obligation, no pressure</Eyebrow>
              <h1 className="mt-6 font-display text-[clamp(2.6rem,1.5rem+4.6vw,5.4rem)] text-white">
                <SplitWords text="Get a free quote" immediate delay={0.1} />
              </h1>
              <Reveal immediate delay={0.3}>
                <p className="mt-7 text-lg leading-relaxed text-[#C4C4C4] md:text-xl">
                  Tell us about the site and the cover you need. We will book your free site risk assessment check and
                  send a tailored quote within 48 hours. No obligation, no pressure.
                </p>
              </Reveal>
              <Stagger as="ul" className="mt-10 space-y-3">
                <StaggerItem
                  as="li"
                  className="flex gap-4 rounded-xl border border-line-strong bg-night-2/85 p-5 backdrop-blur"
                >
                  <Icon name="doc" size={22} className="mt-0.5 shrink-0 text-white" />
                  <span>
                    <span className="block font-semibold text-white">Free Site Risk Assessment Check</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#C4C4C4]">
                      We visit your site, look at the risks and plan the right cover.
                    </span>
                  </span>
                </StaggerItem>
                <StaggerItem
                  as="li"
                  className="flex gap-4 rounded-xl border border-line-strong bg-night-2/85 p-5 backdrop-blur"
                >
                  <Icon name="clock" size={22} className="mt-0.5 shrink-0 text-white" />
                  <span>
                    <span className="block font-semibold text-white">Tailored quote within 48 hours</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#C4C4C4]">
                      Security guards from {pricing.guard.from} and patrol dog teams from {pricing.dog.from} per hour.
                      Your rate depends on the site.
                    </span>
                  </span>
                </StaggerItem>
                <StaggerItem
                  as="li"
                  className="flex gap-4 rounded-xl border border-white/25 bg-[#1F1F1F] p-5 backdrop-blur"
                >
                  <Icon name="bolt" size={22} className="mt-0.5 shrink-0 text-[#FF7B73]" />
                  <span>
                    <span className="block font-semibold text-white">Urgent cover?</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#D4D4D4]">
                      Call the control room on{" "}
                      <a href={contact.phone.href} className="whitespace-nowrap font-semibold tabular text-white underline underline-offset-4">
                        {contact.phone.display}
                      </a>{" "}
                      or{" "}
                      <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-white underline underline-offset-4"
                      >
                        message us on WhatsApp
                      </a>
                      .
                    </span>
                  </span>
                </StaggerItem>
              </Stagger>
            </div>
            <Reveal immediate delay={0.2} className="lg:col-span-7">
              <div
                id="quote-form-card"
                className="scroll-mt-28 rounded-2xl border border-line-strong bg-night-2/90 p-6 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl md:p-9"
              >
                <h2 className="font-display text-3xl text-white">Your requirements</h2>
                <p className="mt-2 text-sm text-[#C4C4C4]">
                  All fields marked <span className="font-semibold text-[#FF7B73]">*</span> are required.
                </p>
                <EnquiryForm variant="quote" className="mt-7" id="quote-form" />
                <p className="mt-4 text-xs leading-relaxed text-[#B3B3B3]">
                  We use your details only to prepare your quote and arrange your free site risk assessment check.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <div className="bg-night">
        <div className="wrap py-14">
          <TrustBadges />
        </div>
      </div>
      <ProcessSection tone="bone" image="kennels" />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme Switcher Export
   ────────────────────────────────────────────────────────────────────────── */

export function QuoteView() {
  return <ClassicQuote />;
}
