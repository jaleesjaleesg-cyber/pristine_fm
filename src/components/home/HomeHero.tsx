import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/media";
import { accreditations, contact } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

export function HomeHero() {
  const ph = photos.handlerMalinoisSite;

  return (
    <section className="relative bg-ink" aria-labelledby="hero-title">
      <div className="wrap grid min-h-[min(86svh,820px)] items-center gap-10 pb-16 pt-[calc(var(--header-h)+48px)] md:pt-[calc(var(--header-h)+var(--topbar-h)+48px)] lg:grid-cols-12 lg:gap-14 lg:pb-20">
        <div className="lg:col-span-7">
          <p className="font-label-classic text-muted">
            SIA Approved Contractor · NASDU Member {accreditations.nasdu.membership}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(2.45rem,1.25rem+3.6vw,4.4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-balance text-white"
          >
            Security dog patrols and site guarding across the UK.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-[1.06rem] leading-[1.68] text-muted md:text-[1.14rem]">
            SIA-licensed, NASDU Level 2 dog handlers and static officers protecting construction, commercial and vacant
            sites nationwide.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="/get-a-quote/"
              className="group inline-flex h-[52px] items-center gap-2.5 rounded-full bg-cta px-7 text-[0.96rem] font-semibold text-white transition-colors hover:bg-cta-hover"
            >
              Get a free quote
              <Icon name="arrowRight" size={17} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={contact.phone.href}
              className="inline-flex h-[52px] items-center gap-3 rounded-full border border-line-strong px-6 text-[0.95rem] text-white transition-colors hover:border-white/45 hover:bg-white/[0.04]"
            >
              <Icon name="phone" size={16} className="shrink-0 text-muted" />
              <span className="font-semibold tabular">Call {contact.phone.display}</span>
              <span className="hidden text-xs text-faint sm:inline">24/7 freephone</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="overflow-hidden rounded-xl border border-white/10 bg-night-2">
            <div className="relative aspect-[4/3] lg:aspect-[4/5]">
              <Image
                src={ph.src}
                alt={ph.alt}
                fill
                preload
                sizes="(min-width:1024px) 40vw, 100vw"
                className="photo-grade object-cover"
                style={{ objectPosition: ph.focus }}
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3 text-[0.78rem] text-muted">
              <span>SIA-licensed handler &amp; patrol dog</span>
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-faint">UK deployment</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
