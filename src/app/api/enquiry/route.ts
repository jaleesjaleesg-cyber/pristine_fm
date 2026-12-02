import { createHash, randomBytes } from "node:crypto";
import { validateEnquiry, type EnquiryResponse } from "@/lib/enquiry";
import { sendEnquiry } from "@/lib/mailer";

export const runtime = "nodejs";

/* Short-lived, hashed IP rate limit (as described in the privacy policy):
   5 enquiries per IP per hour. In-memory, so it resets on redeploy. */
const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, { count: number; reset: number }>();
const salt = process.env.RATE_LIMIT_SALT ?? randomBytes(16).toString("hex");

function rateLimited(ip: string) {
  const key = createHash("sha256").update(salt + ip).digest("hex");
  const now = Date.now();
  for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  const entry = hits.get(key);
  if (!entry) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

function json(body: EnquiryResponse, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function reference() {
  return `PFM-${Date.now().toString(36).toUpperCase()}-${randomBytes(2).toString("hex").toUpperCase()}`;
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, code: "server_error", message: "Unsupported request." }, 415);
  }
  const raw = await request.text();
  if (raw.length > 20_000) {
    return json({ ok: false, code: "server_error", message: "Request too large." }, 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ ok: false, code: "server_error", message: "Invalid request." }, 400);
  }

  // Bots: honeypot filled, or the form was submitted implausibly fast.
  const p = payload as { website?: string; elapsedMs?: number };
  if ((p?.website && p.website.length > 0) || (typeof p?.elapsedMs === "number" && p.elapsedMs < 2500)) {
    return json({ ok: true, id: reference() });
  }

  const parsed = validateEnquiry(payload);
  if (!parsed.ok) {
    return json({ ok: false, code: "invalid", fieldErrors: parsed.errors }, 422);
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? request.headers.get("x-real-ip") ?? "unknown";
  if (rateLimited(ip)) {
    return json(
      {
        ok: false,
        code: "rate_limited",
        message: "We have received several enquiries from you already. Please call the control room on 0800 195 5810.",
      },
      429,
    );
  }

  const id = reference();
  const result = await sendEnquiry(parsed.data, id);
  if (result.sent) return json({ ok: true, id });

  if (result.reason === "not_configured") {
    return json(
      {
        ok: false,
        code: "not_configured",
        message: "Our online form is temporarily unavailable.",
      },
      503,
    );
  }
  return json({ ok: false, code: "server_error", message: "We could not send your enquiry." }, 502);
}
