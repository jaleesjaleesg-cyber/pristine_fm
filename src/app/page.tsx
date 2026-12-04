import type { Metadata } from "next";
import { HomeSwitcher } from "@/components/home/HomeSwitcher";
import type { RailItem } from "@/components/home/ServicesRail";
import { services, k9Hub } from "@/content/services";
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
  ...services.map((s) => ({
    href: `/${s.slug}/`,
    title: s.shortTitle,
    summary: s.summary,
    image: s.image,
    tag: tags[s.group],
  })),
];

export default function HomePage() {
  return <HomeSwitcher railItems={railItems} />;
}
