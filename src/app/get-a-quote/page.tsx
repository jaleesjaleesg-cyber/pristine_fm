import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs, Eyebrow } from "@/components/ui/Section";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ProcessSection, TrustBadges } from "@/components/sections/shared";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";
import { Icon } from "@/components/ui/Icon";
import { photos } from "@/content/media";
import { contact, whatsappLink } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Get a Quote | Free Site Risk Assessment Check",
  description:
    "Book a free site risk assessment check. We visit your site and send a tailored security quote within 48 hours. Guards from £17.90 per hour.",
  path: "/get-a-quote/",
});

export default function QuotePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pb-16 md:pb-24">
        <HeroBackdrop photo={photos.handlerNight} opacity={0.4} />
        <div className="wrap pt-[calc(var(--header-h)+40px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+56px)]">
          <Breadcrumbs items={[{ name: "Get a quote", path: "/get-a-quote/" }]} />
          <div className="mt-10 grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>No obligation, no pressure</Eyebrow>
              <h1 className="mt-6 font-display text-[clamp(2.6rem,1.5rem+4.6vw,5.4rem)] text-white">
                <SplitWords text="Get a free quote" immediate delay={0.1} />
              </h1>
              <Reveal delay={0.3}>
                <p className="mt-7 text-lg leading-relaxed text-muted md:text-xl">
                  Tell us about the site and the cover you need. We will book your free site risk assessment check and send a
                  tailored quote within 48 hours. No obligation, no pressure.
                </p>
              </Reveal>
              <Stagger as="ul" className="mt-10 space-y-3">
                <StaggerItem as="li" className="flex gap-4 rounded-xl border border-line bg-night-2/70 p-5 backdrop-blur">
                  <Icon name="doc" size={22} className="mt-0.5 shrink-0 text-signal" />
                  <span>
                    <span className="block font-semibold text-white">Free Site Risk Assessment Check</span>
                    <span className="block text-sm text-muted">We visit your site, look at the risks and plan the right cover.</span>
                  </span>
                </StaggerItem>
                <StaggerItem as="li" className="flex gap-4 rounded-xl border border-line bg-night-2/70 p-5 backdrop-blur">
                  <Icon name="clock" size={22} className="mt-0.5 shrink-0 text-signal" />
                  <span>
                    <span className="block font-semibold text-white">Tailored quote within 48 hours</span>
                    <span className="block text-sm text-muted">
                      Security guards from £17.90 and patrol dog teams from £18.00 per hour. Your rate depends on the site.
                    </span>
                  </span>
                </StaggerItem>
                <StaggerItem as="li" className="flex gap-4 rounded-xl border border-signal/50 bg-signal-soft p-5 backdrop-blur">
                  <Icon name="bolt" size={22} className="mt-0.5 shrink-0 text-signal" />
                  <span>
                    <span className="block font-semibold text-white">Urgent cover?</span>
                    <span className="block text-sm text-muted">
                      Call the control room on{" "}
                      <a href={contact.phone.href} className="font-semibold text-white underline underline-offset-4">
                        {contact.phone.display}
                      </a>{" "}
                      or{" "}
                      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-4">
                        message us on WhatsApp
                      </a>
                      .
                    </span>
                  </span>
                </StaggerItem>
              </Stagger>
            </div>
            <Reveal delay={0.2} className="lg:col-span-7">
              <div id="quote-form-card" className="scroll-mt-28 rounded-2xl border border-line-strong bg-night-2/85 p-6 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl md:p-9">
                <h2 className="font-display text-3xl text-white">Your requirements</h2>
                <p className="mt-2 text-sm text-muted">
                  All fields marked <span className="text-signal">*</span> are required.
                </p>
                <EnquiryForm variant="quote" className="mt-7" id="quote-form" />
                <p className="mt-4 text-xs text-faint">
                  We use your details only to prepare your quote and arrange your free site risk assessment check.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <div className="wrap pb-16">
        <TrustBadges />
      </div>
      <ProcessSection tone="bone" image="kennels" />
    </>
  );
}
