import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { services, k9Hub } from "@/content/services";
import { posts } from "@/content/posts";
import { photos, type PhotoKey } from "@/content/media";

const LAST_REVIEWED = new Date("2026-11-30");

/** Absolute URL of a page's main photo, listed so Google Images can find it. */
const img = (key: PhotoKey) => [`${SITE_URL}${photos[key].src}`];

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly",
    images?: string[],
  ) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_REVIEWED,
    changeFrequency,
    priority,
    ...(images ? { images } : {}),
  });

  return [
    page("/", 1, "weekly", img("handlerMalinoisSite")),
    page("/k9-security/", 0.9, "monthly", img(k9Hub.image)),
    page("/manchester/", 0.85),
    ...services.map((s) => page(`/${s.slug}/`, s.group === "dogs" ? 0.9 : 0.8, "monthly", img(s.image))),
    page("/services/", 0.7),
    page("/about-us/", 0.6),
    page("/contact-us/", 0.7),
    page("/get-a-quote/", 0.8),
    page("/blogs/", 0.6, "weekly"),
    ...posts.map((p) => ({
      url: `${SITE_URL}/${p.slug}/`,
      lastModified: new Date(p.modified ?? p.published ?? LAST_REVIEWED),
      changeFrequency: "yearly" as const,
      priority: 0.5,
      images: img(p.cover),
    })),
    page("/privacy-policy/", 0.2, "yearly"),
    page("/cookie-policy/", 0.2, "yearly"),
  ];
}
