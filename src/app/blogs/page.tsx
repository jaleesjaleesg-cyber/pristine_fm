import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { posts, formatDate } from "@/content/posts";
import { BlogIndex } from "@/components/blog/BlogIndex";

export const metadata: Metadata = pageMetadata({
  title: "Security Blog & News | Site Security Guides",
  description:
    "Practical UK site security blogs and buyer guides from Pristine FM: K9 patrol dogs, construction site security, Guard Dogs Act compliance, vacant property and waking watch.",
  path: "/blogs/",
});

export default function BlogPage() {
  const lite = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    published: p.published,
    modified: p.modified,
    readMinutes: p.readMinutes,
    category: p.category,
    cover: p.cover,
    date: formatDate(p.published),
  }));

  return <BlogIndex posts={lite} />;
}
