import "server-only";
import nodemailer from "nodemailer";
import { contact } from "@/content/site";
import { urgencyLabels, type Enquiry } from "./enquiry";

/**
 * Sends website enquiries to the control room inbox over SMTP.
 *
 * Required environment variables (see .env.example):
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
 * Optional:
 *   SMTP_SECURE ("true" for port 465), ENQUIRY_TO, ENQUIRY_FROM,
 *   ENQUIRY_OWNER (copied on every enquiry; comma-separate several addresses)
 *   ENQUIRY_TRANSPORT=log  (local development only: logs instead of sending)
 */

export type MailResult = { sent: true } | { sent: false; reason: "not_configured" | "failed" };

export function mailMode(): "smtp" | "log" | "none" {
  if (process.env.ENQUIRY_TRANSPORT === "log" && process.env.NODE_ENV !== "production") return "log";
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) return "smtp";
  return "none";
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function rows(e: Enquiry, id: string): [string, string][] {
  const formName = { quick: "Quick quote", quote: "Get a quote", contact: "Contact" }[e.formType];
  return [
    ["Reference", id],
    ["Form", formName],
    ...(e.urgency ? [["Urgency", urgencyLabels[e.urgency]] as [string, string]] : []),
    ["Name", e.name],
    ["Phone", e.phone],
    ["Email", e.email ?? "—"],
    ["Site", e.postcode ?? e.siteAddress ?? "—"],
    ...(e.service ? [["Service", e.service] as [string, string]] : []),
    ...(e.coverFrom || e.coverTo
      ? [["Shutdown cover", `${e.coverFrom ?? "?"} to ${e.coverTo ?? "?"}`] as [string, string]]
      : []),
    ...(e.message ? [["Message", e.message] as [string, string]] : []),
    ["Sent from page", e.page ?? "—"],
  ];
}

export async function sendEnquiry(e: Enquiry, id: string): Promise<MailResult> {
  const mode = mailMode();
  const subject = `${e.urgency === "urgent" ? "URGENT – " : ""}Website enquiry: ${e.service ?? "Site security"} – ${
    e.postcode ?? e.siteAddress ?? ""
  } (${id})`;
  const data = rows(e, id);
  const to = process.env.ENQUIRY_TO || contact.email;
  const cc = process.env.ENQUIRY_OWNER?.trim() || undefined;

  if (mode === "log") {
    console.info(`[enquiry] ${subject}\n  To: ${to}${cc ? `\n  Cc: ${cc}` : ""}\n${data.map(([k, v]) => `  ${k}: ${v}`).join("\n")}`);
    return { sent: true };
  }
  if (mode === "none") return { sent: false, reason: "not_configured" };

  const port = Number(process.env.SMTP_PORT ?? 587);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  const text = data.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#141b26">
<h2 style="margin:0 0 12px">${esc(subject)}</h2>
<table cellpadding="8" style="border-collapse:collapse;font-size:14px">
${data
  .map(
    ([k, v]) =>
      `<tr><th align="left" style="background:#efede7;border:1px solid #ddd;width:160px">${esc(k)}</th><td style="border:1px solid #ddd;white-space:pre-wrap">${esc(v)}</td></tr>`,
  )
  .join("\n")}
</table></body></html>`;

  try {
    await transporter.sendMail({
      from: process.env.ENQUIRY_FROM ?? `"Pristine FM website" <${process.env.SMTP_USER}>`,
      to,
      cc,
      replyTo: e.email ? `"${e.name.replace(/"/g, "")}" <${e.email}>` : undefined,
      subject,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error("[enquiry] SMTP send failed", err);
    return { sent: false, reason: "failed" };
  }
}
