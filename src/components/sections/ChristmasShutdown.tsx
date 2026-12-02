"use client";

import Link from "next/link";
import { useState } from "react";
import { christmas, contact } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

type Mode = keyof typeof christmas.calendar.closures;

const DAY = 86_400_000;
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Dates are handled as UTC midnights so the calendar never shifts with the visitor's time zone. */
const utc = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

const cal = christmas.calendar;
const days: { iso: string; t: number; day: number; month: string }[] = [];
for (let t = utc(cal.from); t <= utc(cal.to); t += DAY) {
  const d = new Date(t);
  days.push({ iso: iso(t), t, day: d.getUTCDate(), month: MONTHS[d.getUTCMonth()] });
}

/* A few fixed stars: deterministic positions so server and client render the same. */
const stars = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 23 + 7) % 42}%`,
  size: i % 4 === 0 ? 3 : 2,
  delay: `${(i % 6) * 0.7}s`,
  twinkle: i % 3 === 0,
}));

function nightState(t: number, mode: Mode) {
  const c = cal.closures[mode];
  const reopen = utc(cal.reopen);
  if (t >= utc(c.from) && t < reopen) return "night" as const;
  if ("maybe" in c && iso(t) === c.maybe) return "maybe" as const;
  if (t === reopen) return "reopen" as const;
  return "open" as const;
}

export function ChristmasShutdown({ quoteHref = "#quote" }: { quoteHref?: string }) {
  const [mode, setMode] = useState<Mode>("large");
  const closure = cal.closures[mode];
  const [large, small, holidays] = christmas.dates;
  const rangeText = (mode === "large" ? large : small).title.split(": ")[1];

  return (
    <section aria-labelledby="xmas-title" className="relative overflow-hidden bg-night py-16 md:py-24">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[32px] border border-dashed border-line-strong bg-gradient-to-b from-night-2 to-ink">
          {/* Night sky: a few stars */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {stars.map((s, i) => (
              <span
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  left: s.left,
                  top: s.top,
                  width: s.size,
                  height: s.size,
                  opacity: 0.35,
                  animation: s.twinkle ? `blink 3.2s ${s.delay} ease-in-out infinite` : undefined,
                }}
              />
            ))}
          </div>

          <div className="relative grid gap-12 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14">
            {/* Copy */}
            <Reveal className="lg:col-span-5 lg:pt-2">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-dashed border-line-strong bg-ink/40 py-1.5 pl-3 pr-4 text-[0.85rem] font-medium text-white">
                <Icon name="snow" size={15} className="text-steel-light" />
                {christmas.eyebrow}
              </p>
              <h2 id="xmas-title" className="mt-6 text-[clamp(2.1rem,1.3rem+2.8vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white">
                Shutting your site <span className="text-signal-hover">for Christmas?</span>
              </h2>
              <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-muted">{christmas.body}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={quoteHref}
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-cta pl-6 pr-2 text-[0.95rem] font-semibold text-white transition-colors hover:bg-cta-hover hover:text-white"
                >
                  Book your shutdown dates
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-cta transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5">
                    <Icon name="arrowRight" size={17} />
                  </span>
                </Link>
                <a
                  href={contact.phone.href}
                  className="inline-flex h-14 items-center gap-3 rounded-full border border-line-strong pl-2 pr-6 text-white transition-colors hover:border-white/50"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.08]">
                    <Icon name="phone" size={17} />
                  </span>
                  <span className="text-[0.95rem] font-semibold tabular">{contact.phone.display}</span>
                </a>
              </div>

              <Link
                href="/christmas-security-dog-cover/"
                className="group mt-7 inline-flex items-center gap-2 text-[0.9rem] text-steel-light transition-colors hover:text-white"
              >
                Christmas cover guide: booking, rotas and handovers
                <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>

            {/* Shutdown calendar */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-[24px] border border-line-strong bg-ink/60 p-5 backdrop-blur sm:p-7">
                <div className="flex flex-wrap items-end justify-between gap-5">
                  <div>
                    <p className="text-[0.8rem] font-medium text-faint">Your site sits empty for about</p>
                    <p className="mt-1 text-[clamp(2rem,1.5rem+1.6vw,2.8rem)] font-bold leading-none tracking-[-0.03em] tabular text-white" aria-live="polite">
                      {closure.nights}
                    </p>
                    <p className="mt-2 text-[0.88rem] text-muted">{rangeText}</p>
                  </div>
                  <div role="group" aria-label="Contractor size" className="flex rounded-full border border-line-strong bg-night p-1">
                    {(Object.keys(cal.closures) as Mode[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={mode === m}
                        onClick={() => setMode(m)}
                        className={cn(
                          "rounded-full px-4 py-2 text-[0.82rem] font-semibold transition-colors duration-300",
                          mode === m ? "bg-white text-ink" : "text-muted hover:text-white",
                        )}
                      >
                        {cal.closures[m].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-7 gap-1.5 sm:gap-2" aria-hidden="true">
                  {WEEKDAYS.map((w) => (
                    <span key={w} className="pb-1 text-center text-[0.7rem] font-medium uppercase tracking-[0.08em] text-faint">
                      {w.slice(0, 1)}
                      <span className="max-sm:hidden">{w.slice(1)}</span>
                    </span>
                  ))}
                  {days.map((d, i) => {
                    const state = nightState(d.t, mode);
                    const holiday = (cal.bankHolidays as readonly string[]).includes(d.iso);
                    const scotland = d.iso === cal.scotlandHoliday;
                    return (
                      <span
                        key={d.iso}
                        className={cn(
                          "relative flex aspect-square flex-col items-center justify-center rounded-xl border text-[0.9rem] font-semibold tabular transition-[background-color,border-color,color] duration-500 sm:aspect-[5/4]",
                          state === "night" && "border-signal/50 bg-signal/[0.18] text-ink",
                          state === "maybe" && "border-dashed border-signal/50 text-white",
                          state === "reopen" && "border-white/40 bg-white/[0.06] text-white",
                          state === "open" && "border-line text-faint/70",
                        )}
                        style={{ transitionDelay: `${(i % 28) * 18}ms` }}
                      >
                        {(i === 0 || d.day === 1) && (
                          <span className="absolute left-1.5 top-1 text-[0.55rem] font-medium uppercase tracking-[0.06em] text-faint">{d.month}</span>
                        )}
                        {d.day}
                        {state === "reopen" && (
                          <span className="absolute bottom-1 text-[0.5rem] font-medium uppercase tracking-[0.06em] text-white/70 max-sm:hidden">Back</span>
                        )}
                        {holiday && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-signal-hover" />}
                        {scotland && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full border border-steel-light" />}
                      </span>
                    );
                  })}
                </div>

                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.78rem] text-muted">
                  <li className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-[4px] border border-signal/50 bg-signal/[0.18]" /> Patrols every night
                  </li>
                  {mode === "small" && (
                    <li className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-[4px] border border-dashed border-signal/50" /> Depends on your last day
                    </li>
                  )}
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal-hover" /> Bank holiday
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full border border-steel-light" /> Scotland
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-[4px] border border-white/40 bg-white/[0.06]" /> Back on site
                  </li>
                </ul>

                <p className="mt-5 flex items-start gap-3 border-t border-dashed border-line-strong pt-5 text-[0.9rem]">
                  <Icon name="clock" size={18} className="mt-0.5 shrink-0 text-signal-hover" />
                  <span>
                    <span className="block font-semibold text-white">{holidays.title}</span>
                    <span className="block text-muted">{holidays.body}</span>
                  </span>
                </p>
              </div>

              {/* Plain-text version of the dates for screen readers */}
              <ul className="sr-only">
                {christmas.dates.map((d) => (
                  <li key={d.title}>
                    {d.title}. {d.body}
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-[0.85rem] text-faint">{christmas.footnote}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
