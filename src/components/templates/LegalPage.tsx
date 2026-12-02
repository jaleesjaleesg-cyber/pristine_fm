import type { ReactNode } from "react";
import { Breadcrumbs, Eyebrow } from "@/components/ui/Section";
import { SplitWords, Reveal } from "@/components/motion/Reveal";

export function LegalPage({
  eyebrow,
  title,
  intro,
  path,
  updated,
  aside,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  path: string;
  updated: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-night pb-16 md:pb-20">
        <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
        <div className="wrap relative pt-[calc(var(--header-h)+40px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+56px)]">
          <Breadcrumbs items={[{ name: title, path }]} />
          <div className="mt-10 max-w-4xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-6 font-display text-[clamp(2.6rem,1.5rem+4.6vw,5rem)] text-white">
              <SplitWords text={title} immediate delay={0.1} />
            </h1>
            <Reveal delay={0.3}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
              <p className="mt-6 font-label text-faint">Last updated: {updated}</p>
            </Reveal>
          </div>
        </div>
      </section>
      <div className="bg-bone">
        <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-12">
          {aside && <aside className="lg:col-span-4 lg:order-2">{aside}</aside>}
          <div className={`article min-w-0 ${aside ? "lg:col-span-8" : "lg:col-span-9"}`}>{children}</div>
        </div>
      </div>
    </>
  );
}
