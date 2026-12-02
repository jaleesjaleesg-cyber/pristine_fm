import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { posts, formatDate } from "@/content/posts";
import { Breadcrumbs, Eyebrow } from "@/components/ui/Section";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { QuoteCta } from "@/components/sections/shared";

export const metadata: Metadata = pageMetadata({
  title: "Security Blog & News | Site Security Guides",
  description:
    "Practical UK site security blogs and buyer guides from Pristine FM: K9 patrol dogs, construction site security, Guard Dogs Act compliance, vacant property and waking watch.",
  path: "/blogs/",
});

export default function BlogPage() {
  const lite = posts.map((p) => ({ ...p, html: undefined, date: formatDate(p.published) }));
  return (
    <>
      <section className="relative overflow-hidden bg-night pb-20 md:pb-28">
        <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,#000,transparent_60%)]" />
        <div className="wrap relative pt-[calc(var(--header-h)+40px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+56px)]">
          <Breadcrumbs items={[{ name: "Blog & News", path: "/blogs/" }]} />
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>Practical buyer guides</Eyebrow>
              <h1 className="mt-6 font-display text-[clamp(2.6rem,1.5rem+4.6vw,5.4rem)] text-white">
                <SplitWords text="Security Blog & News" immediate delay={0.1} />
              </h1>
            </div>
            <Reveal delay={0.3} className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-muted">
                Practical UK site security guides from the Pristine FM operations team: K9 patrol dogs, construction site
                security, Guard Dogs Act compliance, vacant property and waking watch.
              </p>
            </Reveal>
          </div>
          <div className="mt-14">
            <BlogIndex posts={lite} />
          </div>
        </div>
      </section>
      <QuoteCta title="Need a site covered tonight?" image="dogUnitDusk" />
    </>
  );
}
