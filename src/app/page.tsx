import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { StatsBand } from "@/components/home/StatsBand";
import { DetectDeterRespond, DdrIntro } from "@/components/home/DetectDeterRespond";
import { CinematicBand } from "@/components/home/CinematicBand";
import { AfterDark } from "@/components/home/AfterDark";
import { ServicesRail, type RailItem } from "@/components/home/ServicesRail";
import { FieldGallery } from "@/components/home/FieldGallery";
import { SitesList } from "@/components/home/SitesList";
import { Standards } from "@/components/home/Standards";
import {
  ChristmasBanner,
  CoverageSection,
  FaqSection,
  PricingSection,
  ProcessSection,
  QuoteCta,
  WelfareSection,
} from "@/components/home/classic/shared";
import { k9Faqs, services, k9Hub } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "K9 Security Dog Units & Guarding | Pristine FM",
    description:
      "Hire a security guard from £17.90 per hour, or a patrol dog team with an SIA licensed, NASDU Level 2 handler. Free site risk assessment check and a tailored quote within 48 hours. SIA Approved Contractor, 24/7 control room.",
    path: "/",
  }),
  title: { absolute: "K9 Security Dog Units & Guarding | Security Dog Handlers UK | Pristine FM" },
};

const tags: Record<string, string> = { dogs: "K9", sites: "Sites", guarding: "Guarding", fire: "Fire safety" };

const railItems: RailItem[] = [
  { href: "/k9-security/", title: k9Hub.shortTitle, summary: k9Hub.summary, image: k9Hub.image, tag: "K9" },
  ...services.map((s) => ({ href: `/${s.slug}/`, title: s.shortTitle, summary: s.summary, image: s.image, tag: tags[s.group] })),
];

export default function HomePage() {
  return (
    // .home-classic restores the homepage's original design tokens (see globals.css).
    <div className="home-classic grain">
      <HomeHero />
      <StatsBand />
      <DdrIntro />
      <DetectDeterRespond />
      <CinematicBand />
      <PricingSection which="both" title="Hire a security guard from £17.90 an hour" />
      <AfterDark />
      <ServicesRail items={railItems} />
      <FieldGallery />
      <SitesList />
      <WelfareSection
        title="Working dogs, treated as professionals"
        intro="A healthy, well-rested dog is a reliable dog. Welfare is built into every deployment."
      />
      <Standards />
      <ChristmasBanner quoteHref="/get-a-quote/" />
      <ProcessSection image="handlerNightBond" />
      <CoverageSection index="08" />
      <FaqSection faqs={k9Faqs} title="K9 security, answered" />
      <QuoteCta />
    </div>
  );
}
