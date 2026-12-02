import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";
import { AmbientVideo } from "@/components/media/AmbientVideo";
import { videos } from "@/content/media";
import { contact } from "@/content/site";
import { navigation } from "@/content/services";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const links = [...navigation.flatMap((g) => g.links).slice(0, 6), { label: "Blog & News", href: "/blogs/" }, { label: "Contact", href: "/contact-us/" }];
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink py-32">
      <div className="absolute inset-0 -z-10 opacity-40">
        <AmbientVideo
          src={videos.nightPatrol.src}
          poster={videos.nightPatrol.poster}
          label={videos.nightPatrol.description}
          className="h-full w-full"
          controlClassName="bottom-24 right-4 lg:bottom-6"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
      <div className="wrap">
        <Eyebrow>Error 404</Eyebrow>
        <p aria-hidden="true" className="mt-6 font-display text-[clamp(6rem,4rem+12vw,16rem)] leading-[0.8] tracking-[-0.06em] text-white/10">
          404
        </p>
        <h1 className="mt-2 max-w-3xl font-display text-[clamp(2.2rem,1.4rem+3.4vw,4.2rem)] text-white">
          This page is off our patrol route.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">
          The page you were looking for has moved or no longer exists. Try one of these, or call the 24/7 control room on{" "}
          <a href={contact.phone.href} className="font-semibold text-white underline underline-offset-4">
            {contact.phone.display}
          </a>
          .
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/" arrow>
            Back to the homepage
          </ButtonLink>
          <ButtonLink href="/get-a-quote/" variant="outline">
            Get a quote
          </ButtonLink>
        </div>
        <ul className="mt-12 flex max-w-3xl flex-wrap gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex rounded-full border border-line-strong px-4 py-2 text-sm text-muted hover:border-white/40 hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
