import type { Metadata } from "next";
import { SITE_URL, company, contact, offices, coverageAreas, accreditations } from "@/content/site";
import type { Faq } from "@/content/services";

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string | null;
  modifiedTime?: string | null;
};

/** Builds consistent per-page metadata, Open Graph and Twitter cards. */
export function pageMetadata({
  title,
  description,
  path,
  image = "/og-image.jpg",
  noindex,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      url: path,
      title,
      description,
      siteName: company.name,
      locale: "en_GB",
      images: [{ url: image, width: 1200, height: 630, alt: `${company.name} – ${company.tagline}` }],
      ...(type === "article"
        ? { publishedTime: publishedTime ?? undefined, modifiedTime: modifiedTime ?? undefined }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

const ORG_ID = `${SITE_URL}/#organization`;

export function organizationJsonLd() {
  const head = offices.find((o) => o.headOffice)!;
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORG_ID,
    name: company.name,
    legalName: company.legalName,
    alternateName: `${company.name} ${company.tagline}`,
    description: company.description,
    url: `${SITE_URL}/`,
    logo: absoluteUrl("/brand/shield.png"),
    image: absoluteUrl("/og-image.jpg"),
    telephone: "+448001955810",
    email: contact.email,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Companies House company number",
      value: company.companyNumber,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: head.street,
      addressLocality: head.locality,
      postalCode: head.postcode,
      addressCountry: "GB",
    },
    location: offices.map((o) => ({
      "@type": "Place",
      name: `${company.name} ${o.label}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: o.street,
        addressLocality: o.locality,
        postalCode: o.postcode,
        addressCountry: "GB",
      },
    })),
    areaServed: coverageAreas.map((name) => ({ "@type": "Place", name })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+448001955810",
        contactType: "customer service",
        areaServed: "GB",
        availableLanguage: "en-GB",
        hoursAvailable: "Mo-Su 00:00-23:59",
      },
    ],
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", name: accreditations.sia.name, url: accreditations.sia.registerUrl },
      { "@type": "EducationalOccupationalCredential", name: `${accreditations.nasdu.name} ${accreditations.nasdu.membership}` },
    ],
    priceRange: "££",
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: company.name,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-GB",
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  priceFrom?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: absoluteUrl(opts.path),
    provider: { "@id": ORG_ID },
    areaServed: coverageAreas.map((name) => ({ "@type": "Place", name })),
    ...(opts.priceFrom
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "GBP",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: opts.priceFrom.toFixed(2),
              priceCurrency: "GBP",
              unitText: "per hour",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "HUR" },
            },
          },
        }
      : {}),
  };
}

export function faqJsonLd(faqs: readonly Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function articleJsonLd(post: {
  title: string;
  description: string | null;
  slug: string;
  published: string | null;
  modified: string | null;
  image: { src: string; width: number; height: number };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description ?? undefined,
    mainEntityOfPage: absoluteUrl(`/${post.slug}/`),
    datePublished: post.published ?? undefined,
    dateModified: post.modified ?? post.published ?? undefined,
    image: { "@type": "ImageObject", url: absoluteUrl(post.image.src), width: post.image.width, height: post.image.height },
    author: { "@type": "Organization", name: `${company.name} operations team`, url: `${SITE_URL}/` },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-GB",
  };
}
