import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { posts, getPost, formatDate, searchTitle } from "@/content/posts";
import { photos } from "@/content/media";
import { pageMetadata, articleJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { ArticleView } from "@/components/blog/ArticleView";
import type { BlogPostSummary } from "@/components/blog/BlogIndex";

// Blog posts live at the site root (/{slug}/), exactly as on the old site.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const meta = pageMetadata({
    title: post.title,
    description: post.description ?? post.title,
    path: `/${post.slug}/`,
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.modified,
  });
  // Search results get a shorter title; the brand suffix is dropped when it would push it past ~60 characters.
  const short = searchTitle(post);
  return { ...meta, title: short.length + " | Pristine FM".length <= 60 ? short : { absolute: short } };
}

export default async function PostPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const ph = photos[post.cover];
  const sameCategory = posts.filter((p) => p.slug !== post.slug && p.category === post.category);
  const fallbackOthers = posts.filter((p) => p.slug !== post.slug && p.category !== post.category);
  const relatedPosts: BlogPostSummary[] = [...sameCategory, ...fallbackOthers].slice(0, 3).map((p) => ({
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

  return (
    <>
      <JsonLd data={articleJsonLd({ ...post, image: ph.src })} />
      <ReadingProgress />
      <ArticleView post={{ ...post, date: formatDate(post.published) }} related={relatedPosts} />
    </>
  );
}
