"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useSiteTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/cn";

declare global {
  interface Window {
    pfmApplyConsent?: (analytics: boolean, ads: boolean) => void;
    pfmConsentKnown?: boolean;
    gtag?: (...args: unknown[]) => void;
  }
}

const SIX_MONTHS = 60 * 60 * 24 * 182;
export const OPEN_COOKIE_SETTINGS = "pfm:open-cookie-settings";

function readConsent(): { a: boolean; m: boolean } | null {
  const m = document.cookie.match(/(?:^|; )pfm_consent=v1:a([01])m([01])/);
  return m ? { a: m[1] === "1", m: m[2] === "1" } : null;
}

function writeConsent(a: boolean, m: boolean) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `pfm_consent=v1:a${a ? 1 : 0}m${m ? 1 : 0}; Max-Age=${SIX_MONTHS}; Path=/; SameSite=Lax${secure}`;
  window.pfmApplyConsent?.(a, m);
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
}

export function CookieConsent() {
  const { theme, isLight } = useSiteTheme();
  const isSwiss = theme === "4";
  const isCorporate = theme === "3";
  const isHeritage = theme === "5";
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [ads, setAds] = useState(false);

  const show = useCallback((customise: boolean) => {
    const current = readConsent();
    setAnalytics(current?.a ?? false);
    setAds(current?.m ?? false);
    setCustom(customise);
    setOpen(true);
  }, []);

  useEffect(() => {
    // Defer so the banner never competes with the hero for first paint.
    const t = window.setTimeout(() => {
      if (!readConsent()) show(false);
      if (location.hash === "#cookie-banner") show(true);
    }, 900);
    const onOpen = () => show(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, onOpen);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(OPEN_COOKIE_SETTINGS, onOpen);
    };
  }, [show]);

  const decide = (a: boolean, m: boolean) => {
    writeConsent(a, m);
    setOpen(false);
  };

  const btnRadius = isSwiss ? "rounded-[2px]" : "rounded-md";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="cookie-banner"
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "fixed inset-x-3 bottom-[136px] z-[80] mx-auto max-w-md border p-5 sm:bottom-6 sm:left-auto sm:right-6 sm:mx-0 sm:p-6",
            isLight
              ? cn(
                  "bg-[var(--t-surface)]/98 text-[var(--t-ink)] backdrop-blur-md",
                  isSwiss
                    ? "rounded-[2px] border-[#0A0A0A]/25 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.14)]"
                    : isCorporate
                      ? "rounded-lg border-[#C3CFE0] border-t-2 border-t-[#0F1F36] shadow-[0_14px_38px_-12px_rgba(15,31,54,0.16)]"
                      : "rounded-xl border-[var(--t-border-strong)] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)]",
                )
              : "rounded-xl border-line-strong bg-night-2/95 text-white shadow-[0_24px_64px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl",
          )}
        >
          <p
            id="cookie-title"
            className={cn(
              "font-label",
              isLight ? (isHeritage ? "text-[#755A32]" : "text-[var(--t-faint)]") : "text-steel-light",
            )}
          >
            Cookies
          </p>
          <p className={cn("mt-2 text-sm leading-relaxed", isLight ? "text-[var(--t-muted)]" : "text-muted")}>
            We use necessary cookies to run this site. With your permission we also use Google Analytics
            to understand visits, and Google Ads to measure which adverts lead to enquiries. Google’s tags
            are not loaded until you accept.{" "}
            <Link
              href="/cookie-policy/"
              className={cn(
                "underline underline-offset-2",
                isLight ? "font-medium text-[var(--t-ink)]" : "text-text",
              )}
            >
              Cookie policy
            </Link>
          </p>

          {custom && (
            <fieldset
              className={cn(
                "mt-4 space-y-3 border-t pt-4",
                isLight ? "border-[var(--t-border)]" : "border-line",
              )}
            >
              <legend className="sr-only">Choose cookies</legend>
              <Toggle label="Necessary" desc="Always on. Remembers your choice." checked disabled isLight={isLight} isSwiss={isSwiss} onChange={() => {}} />
              <Toggle label="Analytics" desc="Google Analytics 4" checked={analytics} isLight={isLight} isSwiss={isSwiss} onChange={setAnalytics} />
              <Toggle label="Advertising" desc="Google Ads conversion measurement" checked={ads} isLight={isLight} isSwiss={isSwiss} onChange={setAds} />
            </fieldset>
          )}

          {isLight ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {custom ? (
                <button
                  type="button"
                  onClick={() => decide(analytics, ads)}
                  className={cn(
                    "inline-flex h-9 cursor-pointer items-center justify-center bg-[var(--t-cta)] px-4 text-[0.84rem] font-medium text-[var(--t-cta-text)] transition-colors hover:bg-[var(--t-cta-hover)]",
                    btnRadius,
                  )}
                >
                  Save choices
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => decide(true, true)}
                  className={cn(
                    "inline-flex h-9 cursor-pointer items-center justify-center bg-[var(--t-cta)] px-4 text-[0.84rem] font-medium text-[var(--t-cta-text)] transition-colors hover:bg-[var(--t-cta-hover)]",
                    btnRadius,
                  )}
                >
                  Accept all
                </button>
              )}
              <button
                type="button"
                onClick={() => decide(false, false)}
                className={cn(
                  "inline-flex h-9 cursor-pointer items-center justify-center border border-[var(--t-border-strong)] bg-[var(--t-surface)] px-4 text-[0.84rem] font-medium text-[var(--t-ink)] transition-colors hover:border-[var(--t-ink)]",
                  btnRadius,
                )}
              >
                Reject all
              </button>
              {!custom && (
                <button
                  type="button"
                  onClick={() => setCustom(true)}
                  className={cn(
                    "inline-flex h-9 cursor-pointer items-center justify-center px-3.5 text-[0.84rem] font-medium text-[var(--t-muted)] transition-colors hover:bg-[var(--t-subtle)] hover:text-[var(--t-ink)]",
                    btnRadius,
                  )}
                >
                  Choose
                </button>
              )}
            </div>
          ) : (
            <div className="mt-5 flex flex-wrap gap-2">
              {custom ? (
                <Button size="sm" onClick={() => decide(analytics, ads)}>
                  Save choices
                </Button>
              ) : (
                <Button size="sm" onClick={() => decide(true, true)}>
                  Accept all
                </Button>
              )}
              <Button size="sm" variant="outline" onClick={() => decide(false, false)}>
                Reject all
              </Button>
              {!custom && (
                <Button size="sm" variant="ghost" onClick={() => setCustom(true)}>
                  Choose
                </Button>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Toggle({
  label,
  desc,
  checked,
  disabled,
  isLight,
  isSwiss,
  onChange,
}: {
  label: string;
  desc: string;
  checked: boolean;
  disabled?: boolean;
  isLight: boolean;
  isSwiss: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4">
      <span>
        <span className={cn("block text-sm font-semibold", isLight ? "text-[var(--t-ink)]" : "text-text")}>{label}</span>
        <span className={cn("block text-xs", isLight ? "text-[var(--t-faint)]" : "text-faint")}>{desc}</span>
      </span>
      <span className="relative inline-flex">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span
          className={cn(
            "h-6 w-11 transition-colors peer-disabled:opacity-60 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2",
            isSwiss ? "rounded-[2px]" : "rounded-full",
            isLight
              ? "bg-[var(--t-border)] peer-checked:bg-[var(--t-cta)] peer-focus-visible:outline-[var(--t-ink)]"
              : "bg-surface-2 peer-checked:bg-cta peer-focus-visible:outline-signal",
          )}
        />
        <span
          className={cn(
            "pointer-events-none absolute left-1 top-1 h-4 w-4 bg-white transition-transform peer-checked:translate-x-5",
            isSwiss ? "rounded-[1px]" : "rounded-full",
          )}
        />
      </span>
    </label>
  );
}
