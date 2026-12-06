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
    <section
      aria-labelledby="xmas-title"
      className={cn(
        "relative overflow-hidden py-16 md:py-24",
        "bg-night text-text",
      )}
    >
      <div className="wrap">
        <div
          className={cn(
            "relative overflow-hidden border",
            "rounded-2xl border-white/15 bg-night-2",
          )}
        >
          <div className="relative grid gap-12 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14">
            {/* Copy */}
            <Reveal className="lg:col-span-5 lg:pt-2">
              <p
                className={cn(
                  "inline-flex items-center gap-2 border px-3 py-1.5 text-[0.8rem] font-medium",
                  "rounded-full border-white/15 bg-ink/50 text-white",
                )}
              >
                <Icon name="snow" size={14} className="text-steel-light" />
                {christmas.eyebrow}
              </p>
              <h2
                id="xmas-title"
                className={cn(
                  "mt-6",
                  "text-[clamp(2.1rem,1.3rem+2.8vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white",
                )}
              >
                Shutting your site{" "}
                <span className="text-signal-hover">for Christmas?</span>
              </h2>
              <p
                className={cn(
                  "mt-5 max-w-md text-[1.02rem] leading-relaxed",
                  "text-muted",
                )}
              >
                {christmas.body}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={quoteHref}
                  className={cn(
                    "group inline-flex h-12 items-center gap-2.5 px-5 text-[0.94rem] font-semibold transition-colors",
                    "rounded-sm bg-cta text-white hover:bg-cta-hover",
                  )}
                >
                  Book your shutdown dates
                  <Icon
                    name="arrowRight"
                    size={16}
                    className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
                  />
                </Link>
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-12 items-center gap-2.5 border px-5 text-[0.94rem] font-semibold transition-colors tabular",
                    "rounded-sm border-white/20 text-white hover:border-white/50 hover:bg-white/[0.04]",
                  )}
                >
                  <Icon name="phone" size={16} />
                  <span>{contact.phone.display}</span>
                </a>
              </div>

              <Link
                href="/christmas-security-dog-cover/"
                className={cn(
                  "group mt-7 inline-flex items-center gap-2 text-[0.9rem] transition-colors",
                  "text-steel-light hover:text-white",
                )}
              >
                Christmas cover guide: booking, rotas and handovers
                <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>

            {/* Shutdown calendar */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div
                className={cn(
                  "border p-5 sm:p-7",
                  "rounded-xl border-white/15 bg-ink/85",
                )}
              >
                <div className="flex flex-wrap items-end justify-between gap-5">
                  <div>
                    <p
                      className={cn(
                        "text-[0.8rem] font-medium",
                        "text-faint",
                      )}
                    >
                      Your site sits empty for about
                    </p>
                    <p
                      className={cn(
                        "mt-1 leading-none tabular",
                        "text-[clamp(2rem,1.5rem+1.6vw,2.8rem)] font-bold tracking-[-0.03em] text-white",
                      )}
                      aria-live="polite"
                    >
                      {closure.nights}
                    </p>
                    <p className={cn("mt-2 text-[0.88rem]", "text-muted")}>
                      {rangeText}
                    </p>
                  </div>
                  <div
                    role="group"
                    aria-label="Contractor size"
                    className={cn(
                      "flex border p-1",
                      "rounded-lg border-white/15 bg-night",
                    )}
                  >
                    {(Object.keys(cal.closures) as Mode[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={mode === m}
                        onClick={() => setMode(m)}
                        className={cn(
                          "px-3.5 py-2 text-[0.82rem] font-semibold transition-colors duration-200",
                          "rounded-md",
                          mode === m
                            ? "bg-white text-ink"
                            : "text-muted hover:text-white",
                        )}
                      >
                        {cal.closures[m].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-7 gap-1.5 sm:gap-2" aria-hidden="true">
                  {WEEKDAYS.map((w) => (
                    <span
                      key={w}
                      className={cn(
                        "pb-1 text-center text-[0.7rem] font-medium uppercase tracking-[0.08em]",
                        "text-faint",
                      )}
                    >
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
                          "relative flex aspect-square flex-col items-center justify-center border text-[0.9rem] font-semibold tabular transition-colors duration-200 sm:aspect-[5/4]",
                          "rounded-lg",
                          cn(
                                state === "night" && "border-white/35 bg-white/15 text-white",
                                state === "maybe" && "border-dashed border-white/35 bg-white/[0.04] text-white/90",
                                state === "reopen" && "border-white/50 bg-white/[0.08] text-white",
                                state === "open" && "border-white/10 text-faint",
                                holiday && "border-[#d6322a]/80",
                              ),
                        )}
                      >
                        {(i === 0 || d.day === 1) && (
                          <span
                            className={cn(
                              "absolute left-1.5 top-1 text-[0.55rem] font-medium uppercase tracking-[0.06em]",
                              "text-white/60",
                            )}
                          >
                            {d.month}
                          </span>
                        )}
                        {d.day}
                        {state === "reopen" && (
                          <span
                            className={cn(
                              "absolute bottom-1 text-[0.5rem] font-medium uppercase tracking-[0.06em] max-sm:hidden",
                              "text-white/75",
                            )}
                          >
                            Back
                          </span>
                        )}
                        {holiday && (
                          <span
                            className={cn(
                              "absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full",
                              "bg-[#d6322a]",
                            )}
                          />
                        )}
                        {scotland && (
                          <span
                            className={cn(
                              "absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full border",
                              "border-white/80",
                            )}
                          />
                        )}
                      </span>
                    );
                  })}
                </div>

                <ul
                  className={cn(
                    "mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.78rem]",
                    "text-muted",
                  )}
                >
                  <li className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-3 w-3 rounded-[3px] border",
                        "border-white/35 bg-white/15",
                      )}
                    />
                    Patrols every night
                  </li>
                  {mode === "small" && (
                    <li className="flex items-center gap-2">
                      <span
                        className={cn(
                          "h-3 w-3 rounded-[3px] border border-dashed",
                          "border-white/35",
                        )}
                      />
                      Depends on your last day
                    </li>
                  )}
                  <li className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        "bg-[#d6322a]",
                      )}
                    />
                    Bank holiday
                  </li>
                  <li className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full border",
                        "border-white/80",
                      )}
                    />
                    Scotland
                  </li>
                  <li className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-3 w-3 rounded-[3px] border",
                        "border-white/50 bg-white/[0.08]",
                      )}
                    />
                    Back on site
                  </li>
                </ul>

                <p
                  className={cn(
                    "mt-5 flex items-start gap-3 border-t pt-5 text-[0.9rem]",
                    "border-white/12",
                  )}
                >
                  <Icon
                    name="clock"
                    size={18}
                    className={cn("mt-0.5 shrink-0", "text-white")}
                  />
                  <span>
                    <span className={cn("block font-semibold", "text-white")}>
                      {holidays.title}
                    </span>
                    <span className={cn("block", "text-muted")}>
                      {holidays.body}
                    </span>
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

              <p className={cn("mt-4 text-[0.85rem]", "text-faint")}>
                {christmas.footnote}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
