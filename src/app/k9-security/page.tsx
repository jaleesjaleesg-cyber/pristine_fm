import type { Metadata } from "next";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { K9View, type K9GuideSummary } from "@/components/k9/K9View";
import { getService } from "@/content/services";
import { featuredGuides, formatDate, posts } from "@/content/posts";

export const metadata: Metadata = pageMetadata({
  title: "K9 Security Services UK | Security Dog Handlers & Patrol Dogs",
  description:
    "Patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers, protecting construction, commercial and vacant sites. From £18.00 per hour.",
  path: "/k9-security/",
});

export default function K9Page() {
  const patrol = getService("patrol-dogs");

  const guides: K9GuideSummary[] = featuredGuides
    .filter((slug) => slug !== "drug-detection-dogs-events")
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is (typeof posts)[number] => !!p)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      description: p.description,
      publishedLabel: formatDate(p.published),
      readMinutes: p.readMinutes,
      category: p.category,
      cover: p.cover,
    }));

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "K9 Security",
          description:
            "Trained patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers.",
          path: "/k9-security/",
          serviceType: "K9 security dog services",
          priceFrom: 18,
        })}
      />
      <K9View patrolParagraphs={patrol.protect.paragraphs} guides={guides} />
    </>
  );
}
