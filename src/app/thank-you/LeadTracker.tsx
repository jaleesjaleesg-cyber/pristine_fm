"use client";

import { useEffect } from "react";
import { analytics } from "@/content/site";

/**
 * Records a lead conversion once per genuine form submission. The enquiry form
 * leaves a one-time marker in sessionStorage; visiting this page directly
 * records nothing. Google's tags only send data if the visitor consented.
 */
export function LeadTracker() {
  useEffect(() => {
    let lead: { id: string; source: string } | null = null;
    try {
      const raw = sessionStorage.getItem("pfm_lead");
      if (raw) lead = JSON.parse(raw);
      sessionStorage.removeItem("pfm_lead");
    } catch {}
    if (!lead || !window.gtag) return;
    window.gtag("event", "generate_lead", { lead_source: lead.source });
    window.gtag("event", "conversion", {
      send_to: `${analytics.ads}/${analytics.adsConversionLabel}`,
      transaction_id: lead.id,
    });
  }, []);
  return null;
}
