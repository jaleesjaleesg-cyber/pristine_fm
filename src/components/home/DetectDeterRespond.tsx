import Image from "next/image";
import { photos, type PhotoKey } from "@/content/media";
import { Eyebrow } from "@/components/home/classic/Section";
import { Icon } from "@/components/ui/Icon";

const steps: { word: string; image: PhotoKey; body: string; points: string[]; icon: "eye" | "shield" | "radio" }[] = [
  {
    word: "Detect",
    image: "handlerNight",
    icon: "eye",
    body: "A patrol dog picks up people and movement in dark areas long before a camera or foot patrol would.",
    points: ["Early warning along fence lines and compounds", "Covers large, poorly lit areas quickly"],
  },
  {
    word: "Deter",
    image: "dogUnitDusk",
    icon: "shield",
    body: "Nothing puts off a would-be thief like a handler and a working dog on the fence line. A visible presence helps discourage unauthorised access.",
    points: ["Highly visible, unpredictable patrols", "Strong message that the site is actively protected"],
  },
  {
    word: "Respond",
    image: "handlerStreet",
    icon: "radio",
    body: "Handlers direct their dogs using trained commands and follow the site’s agreed incident procedures, backed by our 24/7 control room.",
    points: ["Handler-led response following agreed procedures", "Support for handlers and night-time teams"],
  },
];

export function DetectDeterRespond() {
  return (
    <section aria-labelledby="ddr-title" className="relative bg-night py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow index="01">Why K9</Eyebrow>
            <h2
              id="ddr-title"
              className="mt-5 font-display-classic text-[clamp(2.1rem,1.3rem+3vw,3.8rem)] text-balance text-white"
            >
              Why a dog team changes the night
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[1.04rem] leading-relaxed text-muted">
              A trained patrol dog with an SIA licensed handler who holds the NASDU Level 2 Award for Security Dog
              Handlers and knows the site. Each team works to your security plan, backed by our control room.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {steps.map((s, i) => {
            const ph = photos[s.image];
            return (
              <article
                key={s.word}
                aria-labelledby={`ddr-${s.word}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-line bg-night-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-ink">
                  <Image
                    src={ph.src}
                    alt={ph.alt}
                    fill
                    sizes="(min-width:1024px) 32vw, 100vw"
                    className="photo-grade photo-grade-hover object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                    style={{ objectPosition: ph.focus }}
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium tracking-[0.12em] text-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon name={s.icon} size={18} className="text-steel-light" />
                  </div>
                  <h3
                    id={`ddr-${s.word}`}
                    className="mt-4 font-display-classic text-[1.9rem] leading-tight text-white"
                  >
                    {s.word}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{s.body}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-[0.9rem] text-white/85">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5">
                        <Icon name="check" size={16} className="mt-0.5 shrink-0 text-signal" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
