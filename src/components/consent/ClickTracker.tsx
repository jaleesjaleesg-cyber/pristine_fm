"use client";

import { useEffect } from "react";
import { analytics } from "@/content/site";

function describeLocation(anchor: HTMLAnchorElement): string {
  if (anchor.closest("header")) return "header";
  if (anchor.closest("footer")) return "footer";
  if (anchor.closest("form")) return "form";
  if (anchor.closest("aside")) return "sidebar";
  if (anchor.closest("article")) return "article";
  if (anchor.closest("nav")) return "nav";
  if (anchor.closest("main")) return "main";
  return "dock";
}

/**
 * Fires GA4 click events and Google Ads Website click conversions for phone
 * (tel:) and WhatsApp (wa.me) links, plus GA4 email_click for mailto: links.
 * Respects Consent Mode v2 (cookieless pings when denied, full attribution when consented).
 */
export function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || !window.gtag) return;

      const href = anchor.getAttribute("href") ?? "";
      const page_path = window.location.pathname;
      const link_location = describeLocation(anchor);

      if (href.startsWith("tel:")) {
        window.gtag("event", "phone_click", {
          phone_number: href.slice(4),
          link_url: href,
          link_location,
          page_path,
        });
        window.gtag("event", "conversion", {
          send_to: `${analytics.ads}/${analytics.adsPhoneConversionLabel}`,
        });
      } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
        window.gtag("event", "whatsapp_click", {
          link_url: href.split("?")[0],
          link_location,
          page_path,
        });
        window.gtag("event", "conversion", {
          send_to: `${analytics.ads}/${analytics.adsWhatsappConversionLabel}`,
        });
      } else if (href.startsWith("mailto:")) {
        window.gtag("event", "email_click", {
          link_url: href.split("?")[0],
          link_location,
          page_path,
        });
      }
    };

    document.addEventListener("click", onClick, { passive: true });
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
