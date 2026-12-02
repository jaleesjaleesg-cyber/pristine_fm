"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="cookie-banner"
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 bottom-[84px] z-[80] mx-auto max-w-xl rounded-xl border border-line-strong bg-night-2/95 p-5 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-auto sm:mx-0 sm:p-6"
        >
          <p id="cookie-title" className="font-label text-steel-light">
            Cookies
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            We use necessary cookies to run this site. With your permission we also use Google Analytics
            to understand visits, and Google Ads to measure which adverts lead to enquiries. Google’s tags
            are not loaded until you accept.{" "}
            <Link href="/cookie-policy/" className="text-text underline underline-offset-2">
              Cookie policy
            </Link>
          </p>

          {custom && (
            <fieldset className="mt-4 space-y-3 border-t border-line pt-4">
              <legend className="sr-only">Choose cookies</legend>
              <Toggle label="Necessary" desc="Always on. Remembers your choice." checked disabled onChange={() => {}} />
              <Toggle label="Analytics" desc="Google Analytics 4" checked={analytics} onChange={setAnalytics} />
              <Toggle label="Advertising" desc="Google Ads conversion measurement" checked={ads} onChange={setAds} />
            </fieldset>
          )}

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
  onChange,
}: {
  label: string;
  desc: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4">
      <span>
        <span className="block text-sm font-semibold text-text">{label}</span>
        <span className="block text-xs text-faint">{desc}</span>
      </span>
      <span className="relative inline-flex">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="h-6 w-11 rounded-full bg-surface-2 transition-colors peer-checked:bg-signal peer-disabled:opacity-60 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal" />
        <span className="pointer-events-none absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  );
}
