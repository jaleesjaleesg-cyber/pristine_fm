"use client";

import { openCookieSettings } from "@/components/consent/CookieConsent";

export function CookieSettingsLink({ className, label = "Cookie settings" }: { className?: string; label?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      {label}
    </button>
  );
}
