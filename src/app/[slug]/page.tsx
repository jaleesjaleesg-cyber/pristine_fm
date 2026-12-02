import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { posts, getPost, formatDate } from "@/content/posts";
import { photos } from "@/content/media";
import { accreditations, contact, whatsappLink } from "@/content/site";
import { pageMetadata, articleJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Section";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { RelatedGuides } from "@/components/sections/shared";
import { Icon } from "@/components/ui/Icon";
import { ReadingProgress } from "@/components/blog/ReadingProgress";

// Blog posts live at the site root (/{slug}/), exactly as on the old site.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description ?? post.title,
    path: `/${post.slug}/`,
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.modified,
  });
}

export default async function PostPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const ph = photos[post.cover];
  const related = posts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 3).map((p) => p.slug);

  return (
    <>
      <JsonLd data={articleJsonLd({ ...post, image: ph.src })} />
      <ReadingProgress />

      <header className="relative isolate overflow-hidden bg-ink pb-16 md:pb-24">
        <div className="absolute inset-0 -z-10">
          <Image src={ph.src} alt="" fill priority sizes="100vw" className="object-cover opacity-30" style={{ objectPosition: ph.focus }} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/60" />
        </div>
        <div className="wrap pt-[calc(var(--header-h)+40px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+56px)]">
          <Breadcrumbs items={[{ name: "Blog & News", path: "/blogs/" }, { name: post.title, path: `/${post.slug}/` }]} />
          <div className="mt-10 max-w-4xl">
            <p className="flex flex-wrap items-center gap-3 text-sm text-muted">
              <span className="rounded-full bg-signal px-3 py-1 font-label text-[0.62rem] text-white">{post.category}</span>
              <time dateTime={post.published ?? undefined}>{formatDate(post.published)}</time>
              {post.readMinutes && <span>· {post.readMinutes} min read</span>}
            </p>
            <h1 className="mt-6 font-display text-[clamp(2rem,1.3rem+3vw,4rem)] leading-[1.02] text-white">
              <SplitWords text={post.title} immediate stagger={0.025} />
            </h1>
            <Reveal delay={0.3}>
              <p className="mt-6 flex items-center gap-3 text-muted">
                <Image src="/brand/shield.png" alt="" width={240} height={280} className="h-7 w-auto" />
                By Pristine FM operations team
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      <div className="bg-bone">
        <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-12">
          <article id="article-body" className="article min-w-0 lg:col-span-8" dangerouslySetInnerHTML={{ __html: post.html }} />
          <aside className="lg:col-span-4">
            <div className="space-y-5">
              <div className="rounded-2xl bg-graphite p-6 text-white">
                <p className="flex items-center gap-2 font-label text-steel-light">
                  <span className="h-2 w-2 animate-[blink_1.4s_steps(2)_infinite] rounded-full bg-signal" /> 24/7 UK control room
                </p>
                <p className="mt-3 text-sm text-muted">Urgent cover tonight or planned tender? Speak directly with operations.</p>
                <a href={contact.phone.href} className="mt-4 block font-display text-3xl text-white hover:text-signal">
                  {contact.phone.display}
                </a>
                <a
                  href={whatsappLink(`Hello Pristine FM, I am reading "${post.title}" and would like to enquire about site security cover.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex h-11 items-center justify-center gap-2 rounded-md border border-whatsapp/50 text-sm font-semibold text-white hover:bg-whatsapp/10"
                >
                  <Icon name="whatsapp" size={18} className="text-whatsapp" /> Message on WhatsApp
                </a>
              </div>
              <div className="rounded-2xl bg-night p-6">
                <p className="font-display text-xl text-white">Get a site quote</p>
                <p className="mt-1 text-sm text-muted">Free site risk assessment check &amp; tailored quote within 48h.</p>
                <EnquiryForm variant="quick" className="mt-5" id="post-form" />
              </div>
              <ul className="space-y-2 rounded-2xl border border-graphite/10 bg-white p-6 text-sm text-graphite">
                <li className="flex gap-2">
                  <Icon name="check" size={16} className="mt-0.5 shrink-0 text-signal" />
                  <span>
                    SIA Approved Contractor ·{" "}
                    <a href={accreditations.sia.registerUrl} target="_blank" rel="noopener noreferrer" className="text-steel underline">
                      Live register
                    </a>
                  </span>
                </li>
                <li className="flex gap-2">
                  <Icon name="check" size={16} className="mt-0.5 shrink-0 text-signal" /> NASDU Member C/0921 · Level 2 Award handlers
                </li>
                <li className="flex gap-2">
                  <Icon name="check" size={16} className="mt-0.5 shrink-0 text-signal" /> Free site risk assessment check · Quote in 48h
                </li>
                <li className="flex gap-2">
                  <Icon name="check" size={16} className="mt-0.5 shrink-0 text-signal" /> Guards from £17.90/hr · Dog teams from £18.00/hr
                </li>
                <li className="flex gap-2">
                  <Icon name="check" size={16} className="mt-0.5 shrink-0 text-signal" /> BS 7858 Vetted &amp; insured
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>

      <RelatedGuides slugs={related.length ? related : undefined} />
    </>
  );
}
