"use client";

import { Breadcrumbs, Eyebrow } from "@/components/ui/Section";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ContactCards } from "@/components/sections/ContactCards";
import { CoverageSection } from "@/components/sections/shared";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";
import { photos } from "@/content/media";

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic (Refined Obsidian Dark)
   ────────────────────────────────────────────────────────────────────────── */

function ClassicContact() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pb-20 text-white md:pb-28">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <HeroBackdrop photo={photos.dogUnitAudi} opacity={0.4} />
        </div>
        <div className="wrap pt-[calc(var(--header-h)+40px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+56px)]">
          <Breadcrumbs items={[{ name: "Contact", path: "/contact-us/" }]} />
          <div className="mt-10 grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow>24/7 Control Room</Eyebrow>
              <h1 className="mt-6 font-display text-[clamp(2.6rem,1.5rem+4.6vw,5.4rem)] text-white">
                <SplitWords text="Talk to the control room" immediate delay={0.1} />
              </h1>
              <Reveal immediate delay={0.3}>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#C4C4C4] md:text-xl">
                  Questions, urgent cover or a quote. Send the form and we reply within 24 hours, or call any time day
                  or night.
                </p>
              </Reveal>
              <Reveal immediate delay={0.4} className="mt-10">
                <ContactCards />
              </Reveal>
            </div>
            <Reveal immediate delay={0.2} className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-2xl border border-line-strong bg-night-2/90 p-6 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl md:p-8">
                <h2 className="font-display text-3xl text-white">Send us a message</h2>
                <p className="mt-2 text-[#C4C4C4]">Tell us about your site and what you need.</p>
                <EnquiryForm variant="contact" className="mt-7" id="contact-form" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <CoverageSection />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme Switcher Export
   ────────────────────────────────────────────────────────────────────────── */

export function ContactView() {
  return <ClassicContact />;
}
