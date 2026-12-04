import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { services } from "@/content/services";
import { posts } from "@/content/posts";

const LAST_REVIEWED = new Date("2026-11-30");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_REVIEWED,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/k9-security/", 0.9),
    page("/manchester/", 0.85),
    ...services.map((s) => page(`/${s.slug}/`, s.group === "dogs" ? 0.9 : 0.8)),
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
    })),
    page("/privacy-policy/", 0.2, "yearly"),
    page("/cookie-policy/", 0.2, "yearly"),
  ];
}
