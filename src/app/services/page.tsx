import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ServicesView } from "@/components/pages/ServicesView";

export const metadata: Metadata = pageMetadata({
  title: "Security Services UK | Guarding, K9 Patrol Dogs & Fire Safety",
  description:
    "Security services from Pristine FM: static security guards from £17.90 per hour, patrol dogs, manned guarding, waking watch and fire marshals across the UK.",
  path: "/services/",
});

export default function ServicesPage() {
  return <ServicesView />;
}
