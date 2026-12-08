import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AboutView } from "@/components/pages/AboutView";

export const metadata: Metadata = pageMetadata({
  title: "About Us | 17 Years of K9 & Site Security",
  description:
    "Pristine FM is an SIA Approved Contractor with 17 years protecting sites across the North, the Midlands, Scotland, Greater London, Bristol and Norwich.",
  path: "/about-us/",
});

export default function AboutPage() {
  return <AboutView />;
}
