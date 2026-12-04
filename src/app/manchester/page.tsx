import type { Metadata } from "next";
import { SITE_URL } from "@/content/site";
import { manchesterFaqs } from "@/content/manchester";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ManchesterView } from "@/components/manchester/ManchesterView";

export const metadata: Metadata = pageMetadata({
  title: "K9 Security & Guarding Manchester | Patrol Dogs & SIA Guards",
  description:
    "K9 patrol dog units (from £18.00/hr) and SIA-licensed security guards (from £17.90/hr) across Manchester, Salford, Trafford Park and all ten Greater Manchester boroughs. Local hub at CORE, 30 Brown Street, M2 1DH. Free site risk assessment and written quote within 48 hours.",
  path: "/manchester/",
});

const manchesterAreaServed = [
  "Manchester",
  "Greater Manchester",
  "Salford",
  "Trafford",
  "Stockport",
  "Bolton",
  "Bury",
  "Oldham",
  "Rochdale",
  "Tameside",
  "Wigan",
  "Warrington",
] as const;

const manchesterServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "K9 Security & Guarding Manchester",
  description:
    "K9 patrol dog units (from £18.00/hr) and SIA-licensed security guards (from £17.90/hr) across Manchester, Salford, Trafford Park and all ten Greater Manchester boroughs. Local hub at CORE, 30 Brown Street, M2 1DH.",
  serviceType: "K9 patrol dogs and SIA security guarding",
  url: absoluteUrl("/manchester/"),
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: manchesterAreaServed.map((name) => ({ "@type": "Place", name })),
  offers: {
    "@type": "Offer",
    priceCurrency: "GBP",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: (17.9).toFixed(2),
      priceCurrency: "GBP",
      unitText: "per hour",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "HUR" },
    },
  },
};

export default function ManchesterPage() {
  return (
    <>
      <JsonLd
        data={[
          manchesterServiceJsonLd,
          faqJsonLd(manchesterFaqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Manchester", path: "/manchester/" },
          ]),
        ]}
      />
      <ManchesterView />
    </>
  );
}
