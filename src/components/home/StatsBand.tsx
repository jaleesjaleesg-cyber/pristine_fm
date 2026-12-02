import Link from "next/link";
import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { pricing } from "@/content/site";

const marquee = [
  { label: "Static guarding", href: "/static-site-security/" },
  { label: "Patrol dogs", href: "/patrol-dogs/" },
  { label: "Construction sites", href: "/construction-site-security/" },
  { label: "Vacant property", href: "/vacant-property-security/" },
  { label: "Commercial property", href: "/commercial-property-security/" },
  { label: "Manned guarding", href: "/manned-guarding/" },
  { label: "Waking watch", href: "/waking-watch/" },
  { label: "Fire marshals", href: "/fire-marshals/" },
];

export function StatsBand() {
  return (
    <section aria-label="Pristine FM at a glance" className="relative z-10 border-y border-line bg-night">
      <div className="wrap grid grid-cols-2 lg:grid-cols-4">
        {[
          { value: <><Counter to={17} />+</>, label: "Years protecting UK sites" },
          { value: <>Level <Counter to={2} duration={0.8} /></>, label: "NASDU handler award" },
          { value: <>24/7</>, label: "Control room and response" },
          { value: <>{pricing.guard.from}</>, label: "Security guards from, per hour" },
        ].map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className={`border-line py-9 md:py-12 ${i % 2 === 1 ? "border-l pl-6 md:pl-10" : "pr-6"} ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-10" : ""}`}
          >
            <p className="font-display-classic text-[clamp(2.4rem,1.6rem+3vw,4.2rem)] leading-none tracking-[-0.04em] text-white">{s.value}</p>
            <p className="mt-3 text-sm text-muted md:text-base">{s.label}</p>
          </Reveal>
        ))}
      </div>
      <div className="relative overflow-hidden border-t border-line py-5 mask-fade-x">
        <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-10 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...marquee, ...marquee].map((m, i) => (
            <Link
              key={i}
              href={m.href}
              tabIndex={i >= marquee.length ? -1 : undefined}
              aria-hidden={i >= marquee.length ? true : undefined}
              className="flex items-center gap-10 whitespace-nowrap font-display-classic text-xl text-white/30 transition-colors hover:text-white md:text-2xl"
            >
              {m.label}
              <span className="h-2 w-2 rotate-45 bg-signal" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
