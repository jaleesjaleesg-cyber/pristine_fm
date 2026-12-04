"use client";

import { useSiteTheme } from "@/components/theme/ThemeProvider";
import { HomeHero } from "@/components/home/HomeHero";
import { StatsBand } from "@/components/home/StatsBand";
import { DetectDeterRespond } from "@/components/home/DetectDeterRespond";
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
import { MinimalHome } from "@/components/home/minimal/MinimalHome";
import { CorporateHome } from "@/components/home/corporate/CorporateHome";
import { SwissHome } from "@/components/home/swiss/SwissHome";
import { HeritageHome } from "@/components/home/heritage/HeritageHome";
import { k9Faqs } from "@/content/services";

export function HomeSwitcher({ railItems }: { railItems: RailItem[] }) {
  const { theme } = useSiteTheme();

  switch (theme) {
    case "2":
      return <MinimalHome />;
    case "3":
      return <CorporateHome />;
    case "4":
      return <SwissHome />;
    case "5":
      return <HeritageHome />;
    default:
      break;
  }

  return (
    <div className="home-classic">
      <HomeHero />
      <StatsBand />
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
