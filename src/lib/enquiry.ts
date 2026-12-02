import { serviceOptions } from "@/content/site";

/**
 * Enquiry validation shared by the browser and the API route. Hand-written
 * (rather than a schema library) to keep ~40 KB of JavaScript off every page.
 */

const phoneRe = /^\+?[\d\s()-]{10,20}$/;
// Full UK postcode, or just the outward code (e.g. "M2").
const postcodeRe = /^[A-Z]{1,2}\d[A-Z\d]?(\s*\d[A-Z]{2})?$/i;
const dateRe = /^\d{4}-\d{2}-\d{2}$/;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type Service = (typeof serviceOptions)[number];

export type EnquiryInput = {
  formType: "quick" | "quote" | "contact";
  urgency?: "planned" | "urgent";
  name?: string;
  phone?: string;
  email?: string;
  postcode?: string;
  siteAddress?: string;
  service?: string;
  message?: string;
  coverFrom?: string;
  coverTo?: string;
  page?: string;
  website?: string;
  elapsedMs?: number;
};

export type Enquiry = {
  formType: "quick" | "quote" | "contact";
  urgency?: "planned" | "urgent";
  name: string;
  phone: string;
  email?: string;
  postcode?: string;
  siteAddress?: string;
  service?: Service;
  message?: string;
  coverFrom?: string;
  coverTo?: string;
  page?: string;
};

export type EnquiryResponse =
  | { ok: true; id: string }
  | { ok: false; code: "invalid"; fieldErrors: Record<string, string> }
  | { ok: false; code: "not_configured" | "rate_limited" | "server_error"; message: string };

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max * 2) : "");
const opt = (v: string) => (v ? v : undefined);

export function validateEnquiry(raw: unknown): { ok: true; data: Enquiry } | { ok: false; errors: Record<string, string> } {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const formType = r.formType;
  if (formType !== "quick" && formType !== "quote" && formType !== "contact") {
    return { ok: false, errors: { form: "Invalid form." } };
  }
  const urgency = r.urgency === "planned" || r.urgency === "urgent" ? r.urgency : undefined;

  const name = str(r.name, 100);
  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "That name is too long.";

  const phone = str(r.phone, 20);
  if (!phoneRe.test(phone) || phone.replace(/\D/g, "").length < 10) errors.phone = "Please enter a valid UK phone number.";

  const email = str(r.email, 160);
  if (email && (!emailRe.test(email) || email.length > 160)) errors.email = "Please enter a valid email address.";

  const postcode = str(r.postcode, 12);
  const siteAddress = str(r.siteAddress, 200);
  if (formType === "quick") {
    if (!postcode) errors.postcode = "Please enter the site postcode.";
    else if (!postcodeRe.test(postcode)) errors.postcode = "Please enter a valid UK postcode, e.g. M2 1DH.";
  } else if (siteAddress.length < 2) {
    errors.siteAddress = "Please enter the site address or postcode.";
  } else if (siteAddress.length > 200) {
    errors.siteAddress = "Please keep this under 200 characters.";
  }

  const serviceRaw = str(r.service, 60);
  const service = (serviceOptions as readonly string[]).includes(serviceRaw) ? (serviceRaw as Service) : undefined;
  if (serviceRaw && !service) errors.service = "Please choose a service from the list.";

  const message = str(r.message, 3000);
  if (message.length > 3000) errors.message = "Please keep this under 3000 characters.";

  const coverFrom = str(r.coverFrom, 10);
  const coverTo = str(r.coverTo, 10);
  if (coverFrom && !dateRe.test(coverFrom)) errors.coverFrom = "Please choose a valid date.";
  if (coverTo && !dateRe.test(coverTo)) errors.coverTo = "Please choose a valid date.";
  if (coverFrom && coverTo && coverTo < coverFrom) errors.coverTo = "The last night must be after the first night.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    data: {
      formType,
      urgency,
      name,
      phone,
      email: opt(email),
      postcode: formType === "quick" ? postcode : undefined,
      siteAddress: formType === "quick" ? undefined : siteAddress,
      service,
      message: opt(message),
      coverFrom: opt(coverFrom),
      coverTo: opt(coverTo),
      page: opt(str(r.page, 200)),
    },
  };
}

export const urgencyLabels = {
  planned: "Planned quote (48h proposal)",
  urgent: "Urgent / cover needed tonight",
} as const;
