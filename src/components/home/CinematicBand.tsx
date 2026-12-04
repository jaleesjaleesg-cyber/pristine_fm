import Image from "next/image";
import { photos } from "@/content/media";
import { ButtonLink } from "@/components/home/classic/Button";
import { Eyebrow } from "@/components/home/classic/Section";
import { Icon } from "@/components/ui/Icon";

const capabilities = [
  "Perimeter patrols",
  "Plant & fuel compounds",
  "Lock-up checks",
  "Overnight cover",
  "Vacant property",
  "Guarding support",
];

export function CinematicBand() {
  const ph = photos.handlerNightBond;

  return (
    <section aria-labelledby="band-title" className="relative bg-night">
      <div className="relative h-[46svh] min-h-[340px] max-h-[540px] overflow-hidden border-y border-line md:h-[56svh]">
        <Image
          src={ph.src}
          alt={ph.alt}
          fill
          sizes="100vw"
          className="photo-grade object-cover"
          style={{ objectPosition: "50% 38%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-ink/40 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/20 to-transparent" />
        <div className="wrap absolute inset-x-0 bottom-10 md:bottom-14">
          <p className="font-label-classic text-steel-light">One K9 service</p>
          <p className="mt-3 max-w-3xl font-display-classic text-[clamp(2rem,1.2rem+3.4vw,4.2rem)] leading-[0.98] tracking-[-0.03em] text-white">
            Cover built around your site.
          </p>
        </div>
      </div>

      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Eyebrow index="02">Dog handling</Eyebrow>
          <h2
            id="band-title"
            className="mt-5 font-display-classic text-[clamp(2.1rem,1.3rem+3.2vw,3.9rem)] text-balance text-white"
          >
            Professional dog handling. Practical site protection.
          </h2>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <p className="text-lg leading-relaxed text-muted">
            Our trained patrol dogs, worked by SIA licensed handlers holding the NASDU Level 2 Award for Security Dog
            Handlers, cover fence lines, compounds and access points. Each team works to the risks, layout and operating
            hours of your site.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 border-t border-line">
            {capabilities.map((c) => (
              <li key={c} className="flex items-center gap-3 border-b border-line py-4 text-white">
                <Icon name="check" size={18} className="shrink-0 text-signal" /> {c}
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <ButtonLink href="/k9-security/" arrow>
              Explore K9 security
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
