import type { Metadata } from "next";
import { getService, relatedCards, type Service } from "@/content/services";
import { christmas, serviceOptions } from "@/content/site";
import { featuredGuides, formatDate, posts, type Post } from "@/content/posts";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceView, type ServiceGuideCard } from "@/components/templates/service/ServiceView";

const formServiceFor: Record<string, (typeof serviceOptions)[number]> = {
  "patrol-dogs": "Patrol dogs",
  "construction-site-security": "Construction site security",
  "vacant-property-security": "Vacant property security",
  "commercial-property-security": "Commercial property security",
  "static-site-security": "Static / retail guarding",
  "manned-guarding": "Manned guarding",
  "concierge-security": "Concierge security",
  "waking-watch": "Waking watch",
  "fire-marshals": "Fire marshals",
};

export function serviceMetadata(slug: string): Metadata {
  const s = getService(slug);
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/${s.slug}/` });
}

const groupCrumb: Record<Service["group"], { name: string; path: string }> = {
  dogs: { name: "K9 Security", path: "/k9-security/" },
  sites: { name: "Services", path: "/services/" },
  guarding: { name: "Services", path: "/services/" },
  fire: { name: "Services", path: "/services/" },
};

export function ServiceTemplate({ slug }: { slug: string }) {
  const s = getService(slug);
  const path = `/${s.slug}/`;
  const crumbs = [groupCrumb[s.group], { name: s.shortTitle, path }];
  const formService = formServiceFor[s.slug];
  const related = relatedCards(s.related);
  const showChristmasBanner = Boolean(s.showChristmas && new Date() <= new Date(christmas.showUntil));

  // Strip full article HTML on the server so client theme views never bundle posts.json bodies.
  const guides: ServiceGuideCard[] =
    s.group === "dogs"
      ? featuredGuides
          .filter((g) => g !== "drug-detection-dogs-events")
          .map((g) => posts.find((p) => p.slug === g))
          .filter((p): p is Post => !!p)
          .map((p) => ({
            slug: p.slug,
            title: p.title,
            description: p.description,
            publishedLabel: formatDate(p.published),
            readMinutes: p.readMinutes,
            category: p.category,
            cover: p.cover,
          }))
      : [];

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: s.title,
          description: s.metaDescription,
          path,
          serviceType: s.schemaServiceType,
          priceFrom: s.priceFrom,
        })}
      />
      <ServiceView
        service={s}
        path={path}
        crumbs={crumbs}
        formService={formService}
        related={related}
        guides={guides}
        showChristmasBanner={showChristmasBanner}
      />
    </>
  );
}
