import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactView } from "@/components/pages/ContactView";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us | 24/7 Control Room",
  description: "Contact Pristine FM: 24/7 control room on 0800 195 5810, offices in London, Manchester and Wetherby.",
  path: "/contact-us/",
});

export default function ContactPage() {
  return <ContactView />;
}
