"use client";

import { useEffect, useRef, useState } from "react";
import { THEMES, useSiteTheme, type ThemeId } from "./ThemeProvider";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/**
 * Floating 5-theme switcher docked bottom-left (clear of the mobile quick-contact
 * bar and desktop WhatsApp control). Desktop shows an instant 5-option segmented
 * bar with colour swatches; mobile uses a compact expandable trigger so it never
 * crowds narrow viewports.
 */
export function ThemeSwitcher() {
  const { theme, themeMeta, setTheme, isLight } = useSiteTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [mobileOpen]);

  const pick = (id: ThemeId) => {
    setTheme(id);
    setMobileOpen(false);
  };

  const isSwiss = theme === "4";
  const isClassic = theme === "1";

  const activeButtonStyle = (() => {
    switch (theme) {
      case "1":
        return "bg-white text-[#111111]";
      case "2":
        return "bg-[#171717] text-white";
      case "3":
        return "bg-[#0F1F36] text-white";
      case "4":
        return "bg-[#0A0A0A] text-white";
      case "5":
        return "bg-[#162420] text-[#FCFBFA]";
    }
  })();

  const shellClasses = cn(
    "backdrop-blur-md transition-colors duration-300",
    isClassic
      ? "rounded-full border border-white/15 bg-[#111111]/92 shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
      : isSwiss
        ? "rounded-[2px] border border-[#0A0A0A]/20 bg-white/95 shadow-[0_2px_10px_rgba(0,0,0,0.06)]"
        : "rounded-lg border border-[var(--t-border-strong,#D6D3CB)] bg-[var(--t-surface,#FFFFFF)]/95 shadow-[0_4px_16px_rgba(0,0,0,0.07)]",
  );

  return (
    <div ref={rootRef} className="fixed bottom-[82px] left-3 z-50 lg:bottom-6 lg:left-6">
      {/* Mobile compact popup menu */}
      <div className="md:hidden">
        {mobileOpen && (
          <div
            role="menu"
            aria-label="Choose website theme"
            className={cn(
              "mb-2 w-60 p-1.5",
              isClassic
                ? "rounded-2xl border border-white/15 bg-[#141414]/98 shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
                : isSwiss
                  ? "rounded-[2px] border border-[#0A0A0A]/20 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
                  : "rounded-xl border border-[var(--t-border-strong,#D6D3CB)] bg-[var(--t-surface,#FFFFFF)] shadow-[0_12px_32px_rgba(0,0,0,0.12)]",
            )}
          >
            <p
              className={cn(
                "px-2.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em]",
                isLight ? "text-[var(--t-faint,#595959)]" : "text-white/45",
              )}
            >
              Switch design theme
            </p>
            <ul className="space-y-0.5">
              {THEMES.map((opt) => {
                const active = theme === opt.id;
                return (
                  <li key={opt.id}>
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={active}
                      onClick={() => pick(opt.id)}
                      className={cn(
                        "flex w-full items-center gap-2.5 px-2.5 py-2 text-left text-[0.8rem] transition-colors cursor-pointer",
                        isSwiss ? "rounded-[2px]" : "rounded-lg",
                        active
                          ? activeButtonStyle
                          : isLight
                            ? "text-[var(--t-ink,#171717)] hover:bg-[var(--t-subtle,#F3F1EC)]"
                            : "text-white/80 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="relative flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-black/20"
                        style={{ backgroundColor: opt.swatchBg }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: opt.swatchAccent }}
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold leading-tight">
                          {opt.short} · {opt.label}
                        </span>
                        <span
                          className={cn(
                            "block truncate text-[0.68rem]",
                            active
                              ? "opacity-75"
                              : isLight
                                ? "text-[var(--t-faint,#595959)]"
                                : "text-white/50",
                          )}
                        >
                          {opt.description}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={`Current theme: Theme ${themeMeta.short} ${themeMeta.label}. Tap to switch theme.`}
          className={cn(
            "inline-flex items-center gap-2 px-3 py-2 text-[0.76rem] font-semibold cursor-pointer",
            shellClasses,
            isLight ? "text-[var(--t-ink,#171717)]" : "text-white",
          )}
        >
          <span
            aria-hidden="true"
            className="flex h-3 w-3 items-center justify-center rounded-full border border-black/20"
            style={{ backgroundColor: themeMeta.swatchBg }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: themeMeta.swatchAccent }} />
          </span>
          <span>
            Theme {themeMeta.short} · {themeMeta.label}
          </span>
          <Icon
            name="chevronDown"
            size={13}
            className={cn("opacity-60 transition-transform duration-200", mobileOpen && "rotate-180")}
          />
        </button>
      </div>

      {/* Desktop 5-option segmented bar */}
      <div
        role="group"
        aria-label="Switch website design theme"
        className={cn("hidden md:inline-flex items-center gap-0.5 p-1", shellClasses)}
      >
        <span
          className={cn(
            "select-none px-2 font-mono text-[0.62rem] uppercase tracking-[0.12em]",
            isLight ? "text-[var(--t-faint,#595959)]" : "text-white/45",
          )}
        >
          Theme
        </span>
        {THEMES.map((opt) => {
          const active = theme === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => pick(opt.id)}
              aria-pressed={active}
              title={`Theme ${opt.short} · ${opt.label}: ${opt.description}`}
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[0.74rem] font-semibold transition-all duration-200 cursor-pointer",
                isClassic ? "rounded-full" : isSwiss ? "rounded-[2px]" : "rounded-md",
                active
                  ? activeButtonStyle
                  : isLight
                    ? "text-[var(--t-muted,#525252)] hover:bg-[var(--t-subtle,#F3F1EC)] hover:text-[var(--t-ink,#171717)]"
                    : "text-white/70 hover:bg-white/10 hover:text-white",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-full border",
                  active ? "border-current/30" : "border-black/20",
                )}
                style={{ backgroundColor: opt.swatchBg }}
              >
                <span className="h-1 w-1 rounded-full" style={{ backgroundColor: opt.swatchAccent }} />
              </span>
              <span className="tabular opacity-75">{opt.short}</span>
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
