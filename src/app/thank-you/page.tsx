import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";
import { photos } from "@/content/media";
import { contact, whatsappLink } from "@/content/site";
import { LeadTracker } from "./LeadTracker";

export const metadata: Metadata = pageMetadata({
  title: "Thank You",
  description: "Your enquiry has reached the Pristine FM control room.",
  path: "/thank-you/",
  noindex: true,
});

const next = [
  { title: "We call you back", body: "To understand the site, the risks and the hours you need covered." },
  { title: "Free site risk assessment check", body: "We visit the site and plan the right mix of guards and dog teams." },
  { title: "Tailored quote", body: "A written quote within 48 hours, with no obligation." },
];

export default function ThankYouPage() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden py-32">
      <LeadTracker />
      <HeroBackdrop photo={photos.handlerNightBond} opacity={0.35} />
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <Eyebrow>Enquiry received</Eyebrow>
          <h1 className="mt-6 font-display text-[clamp(2.4rem,1.4rem+4vw,4.8rem)] text-white">
            <SplitWords text="Thank you. We have your enquiry." immediate delay={0.1} />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
              Your details have reached our control room. A member of the team will be in touch within 24 hours.
            </p>
          </Reveal>
          <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={contact.phone.href} size="lg" icon="phone">
              Urgent? Call {contact.phone.display}
            </ButtonLink>
            <ButtonLink
              href={whatsappLink(
                "Hello Pristine FM, I have just submitted a website enquiry and would like to send site photos/details to speed up my quote.",
              )}
              size="lg"
              variant="whatsapp"
              icon="whatsapp"
            >
              Speed up your quote: send site photos
            </ButtonLink>
          </Reveal>
          <Reveal delay={0.5} className="mt-6">
            <ButtonLink href="/" variant="ghost" size="sm" arrow>
              Back to the homepage
            </ButtonLink>
          </Reveal>
        </div>
        <Stagger as="ol" className="space-y-3 lg:col-span-5">
          {next.map((n, i) => (
            <StaggerItem as="li" key={n.title} className="flex gap-4 rounded-xl border border-line bg-night-2/80 p-5 backdrop-blur">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-signal font-label text-white">{i + 1}</span>
              <span>
                <span className="block font-semibold text-white">{n.title}</span>
                <span className="block text-sm text-muted">{n.body}</span>
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
