"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { contact, serviceOptions, whatsappLink } from "@/content/site";
import { validateEnquiry, urgencyLabels, type EnquiryResponse } from "@/lib/enquiry";
import { Icon } from "@/components/ui/Icon";

type Variant = "quick" | "quote" | "contact";

type Props = {
  variant: Variant;
  /** Pre-selects the service on the full quote form, and tags quick quotes. */
  service?: (typeof serviceOptions)[number];
  /** Shows the optional Christmas shutdown dates on quick forms. */
  showShutdownDates?: boolean;
  submitLabel?: string;
  className?: string;
  id?: string;
};

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "error"; title: string; message: string; offerAlternatives: boolean };

type Values = Record<string, string>;

const inputBase =
  "block w-full rounded-md border bg-ink/60 px-4 text-[0.97rem] text-white placeholder:text-faint/80 transition-[border-color,box-shadow,background-color] duration-200 focus:border-steel-light focus:bg-ink focus:outline-none focus:ring-2 focus:ring-steel-light/30";

function Field({
  label,
  name,
  error,
  required,
  hint,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: (ids: { id: string; describedBy?: string; invalid: boolean }) => ReactNode;
}) {
  const id = `${useId()}-${name}`;
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errId : null, hint ? hintId : null].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between gap-3 text-sm font-medium text-muted">
        <span>
          {label}
          {required && (
            <span className="ml-0.5 text-signal" aria-hidden="true">
              *
            </span>
          )}
        </span>
        {hint && (
          <span id={hintId} className="text-xs text-faint">
            {hint}
          </span>
        )}
      </label>
      {children({ id, describedBy, invalid: !!error })}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-1.5 overflow-hidden pt-1.5 text-sm text-[#ff8a80]"
          >
            <Icon name="alert" size={14} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function EnquiryForm({ variant, service, showShutdownDates, submitLabel, className, id }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const formRef = useRef<HTMLFormElement>(null);
  const renderedAt = useRef(0);
  const [values, setValues] = useState<Values>({
    urgency: "planned",
    service: service ?? "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);

  const isQuick = variant === "quick";

  function payload() {
    return {
      formType: variant,
      urgency: variant === "contact" ? undefined : (values.urgency as "planned" | "urgent"),
      name: values.name ?? "",
      phone: values.phone ?? "",
      email: values.email ?? "",
      postcode: isQuick ? values.postcode ?? "" : undefined,
      siteAddress: !isQuick ? values.siteAddress ?? "" : undefined,
      service: (values.service || (isQuick ? service : undefined) || undefined) as (typeof serviceOptions)[number] | undefined,
      message: values.message ?? "",
      coverFrom: values.coverFrom ?? "",
      coverTo: values.coverTo ?? "",
      page: pathname,
      website: values.website ?? "",
    };
  }

  function validate(): Record<string, string> {
    const r = validateEnquiry(payload());
    return r.ok ? {} : r.errors;
  }

  function update(name: string, value: string) {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name] || errors[name]) {
      // Re-validate live once a field has been visited.
      const r = validateEnquiry({ ...payload(), [name]: value });
      const fe = r.ok ? {} : r.errors;
      setErrors((prev) => {
        const copy = { ...prev };
        if (fe[name]) copy[name] = fe[name];
        else delete copy[name];
        return copy;
      });
    }
  }

  function blur(name: string) {
    setTouched((t) => ({ ...t, [name]: true }));
    if (!values[name]) return;
    const fe = validate();
    setErrors((prev) => {
      const copy = { ...prev };
      if (fe[name]) copy[name] = fe[name];
      else delete copy[name];
      return copy;
    });
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status.state === "submitting") return;
    const fe = validate();
    setErrors(fe);
    setTouched(Object.fromEntries(Object.keys(fe).map((k) => [k, true])));
    if (Object.keys(fe).length) {
      const first = formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(fe)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus({ state: "submitting" });
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload(), elapsedMs: renderedAt.current ? Date.now() - renderedAt.current : undefined }),
      });
      const data = (await res.json()) as EnquiryResponse;
      if (data.ok) {
        try {
          sessionStorage.setItem("pfm_lead", JSON.stringify({ id: data.id, source: variant }));
        } catch {}
        router.push("/thank-you/");
        return;
      }
      if (data.code === "invalid") {
        setErrors(data.fieldErrors);
        setStatus({ state: "idle" });
        return;
      }
      setStatus({
        state: "error",
        title: data.code === "rate_limited" ? "Please call us instead" : "Your enquiry has not been sent",
        message:
          data.code === "rate_limited"
            ? data.message
            : "Something went wrong on our side and your details did not reach us. Please call the 24/7 control room, message us on WhatsApp or email us, and we will help straight away.",
        offerAlternatives: true,
      });
    } catch {
      setStatus({
        state: "error",
        title: "Your enquiry has not been sent",
        message: "We could not reach our server. Check your connection and try again, or contact the control room directly.",
        offerAlternatives: true,
      });
    }
  }

  const summary = [
    `Name: ${values.name ?? ""}`,
    `Phone: ${values.phone ?? ""}`,
    values.email ? `Email: ${values.email}` : "",
    `Site: ${values.postcode ?? values.siteAddress ?? ""}`,
    values.service ? `Service: ${values.service}` : "",
    values.urgency && variant !== "contact" ? `Urgency: ${urgencyLabels[values.urgency as "planned" | "urgent"]}` : "",
    values.message ? `\n${values.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const submitting = status.state === "submitting";

  return (
    <form
      ref={formRef}
      id={id}
      noValidate
      onSubmit={onSubmit}
      className={cn("relative", className)}
      aria-describedby={status.state === "error" ? `${id ?? "form"}-status` : undefined}
    >
      {variant !== "contact" && (
        <fieldset className="mb-5">
          <legend className="mb-2 text-sm font-medium text-muted">Requirement urgency</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {(["planned", "urgent"] as const).map((u) => (
              <label
                key={u}
                className={cn(
                  "relative flex cursor-pointer items-center gap-3 rounded-md border px-3.5 py-3 text-sm transition-colors",
                  values.urgency === u
                    ? u === "urgent"
                      ? "border-signal bg-signal-soft text-white"
                      : "border-steel-light bg-steel/15 text-white"
                    : "border-line-strong text-muted hover:border-white/30",
                )}
              >
                <input
                  type="radio"
                  name="urgency"
                  value={u}
                  checked={values.urgency === u}
                  onChange={() => update("urgency", u)}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal",
                    values.urgency === u ? "border-white" : "border-faint",
                  )}
                >
                  {values.urgency === u && <span className="h-2 w-2 rounded-full bg-white" />}
                </span>
                {u === "urgent" && <Icon name="bolt" size={15} className="-mx-1 text-signal" />}
                {urgencyLabels[u]}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className={cn("grid gap-4", !isQuick && "sm:grid-cols-2")}>
        <Field label={isQuick ? "Name" : "Full name"} name="name" required error={errors.name}>
          {({ id: fid, describedBy, invalid }) => (
            <input
              id={fid}
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={values.name ?? ""}
              onChange={(e) => update("name", e.target.value)}
              onBlur={() => blur("name")}
              aria-invalid={invalid}
              aria-describedby={describedBy}
              aria-required
              className={cn(inputBase, "h-12", invalid ? "border-signal" : "border-line-strong")}
            />
          )}
        </Field>
        <Field label="Phone" name="phone" required error={errors.phone}>
          {({ id: fid, describedBy, invalid }) => (
            <input
              id={fid}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="e.g. 07700 900123"
              value={values.phone ?? ""}
              onChange={(e) => update("phone", e.target.value)}
              onBlur={() => blur("phone")}
              aria-invalid={invalid}
              aria-describedby={describedBy}
              aria-required
              className={cn(inputBase, "h-12", invalid ? "border-signal" : "border-line-strong")}
            />
          )}
        </Field>

        {isQuick ? (
          <Field label="Site postcode" name="postcode" required error={errors.postcode}>
            {({ id: fid, describedBy, invalid }) => (
              <input
                id={fid}
                name="postcode"
                type="text"
                autoComplete="postal-code"
                autoCapitalize="characters"
                placeholder="e.g. M2 1DH"
                value={values.postcode ?? ""}
                onChange={(e) => update("postcode", e.target.value.toUpperCase())}
                onBlur={() => blur("postcode")}
                aria-invalid={invalid}
                aria-describedby={describedBy}
                aria-required
                className={cn(inputBase, "h-12 uppercase placeholder:normal-case", invalid ? "border-signal" : "border-line-strong")}
              />
            )}
          </Field>
        ) : (
          <Field label="Email" name="email" error={errors.email} hint="Optional">
            {({ id: fid, describedBy, invalid }) => (
              <input
                id={fid}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@company.co.uk"
                value={values.email ?? ""}
                onChange={(e) => update("email", e.target.value)}
                onBlur={() => blur("email")}
                aria-invalid={invalid}
                aria-describedby={describedBy}
                className={cn(inputBase, "h-12", invalid ? "border-signal" : "border-line-strong")}
              />
            )}
          </Field>
        )}

        {!isQuick && (
          <Field label="Site address" name="siteAddress" required error={errors.siteAddress}>
            {({ id: fid, describedBy, invalid }) => (
              <input
                id={fid}
                name="siteAddress"
                type="text"
                autoComplete="street-address"
                placeholder="Site address or postcode"
                value={values.siteAddress ?? ""}
                onChange={(e) => update("siteAddress", e.target.value)}
                onBlur={() => blur("siteAddress")}
                aria-invalid={invalid}
                aria-describedby={describedBy}
                aria-required
                className={cn(inputBase, "h-12", invalid ? "border-signal" : "border-line-strong")}
              />
            )}
          </Field>
        )}

        {variant === "quote" && (
          <div className="sm:col-span-2">
            <Field label="Service" name="service" error={errors.service} hint="Choose the closest match">
              {({ id: fid, describedBy, invalid }) => (
                <div className="relative">
                  <select
                    id={fid}
                    name="service"
                    value={values.service ?? ""}
                    onChange={(e) => update("service", e.target.value)}
                    aria-invalid={invalid}
                    aria-describedby={describedBy}
                    className={cn(inputBase, "h-12 appearance-none pr-10", invalid ? "border-signal" : "border-line-strong", !values.service && "text-faint")}
                  >
                    <option value="">Select the service you need</option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s} className="text-graphite">
                        {s}
                      </option>
                    ))}
                  </select>
                  <Icon name="chevronDown" size={18} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-faint" />
                </div>
              )}
            </Field>
          </div>
        )}

        {isQuick && showShutdownDates && (
          <fieldset className="rounded-md border border-dashed border-line-strong p-3.5">
            <legend className="px-1 text-sm font-medium text-muted">
              Christmas shutdown? <span className="text-faint">(optional)</span>
            </legend>
            <div className="grid grid-cols-2 gap-3">
              <Field label="First night" name="coverFrom" error={errors.coverFrom}>
                {({ id: fid, describedBy, invalid }) => (
                  <input
                    id={fid}
                    name="coverFrom"
                    type="date"
                    value={values.coverFrom ?? ""}
                    onChange={(e) => update("coverFrom", e.target.value)}
                    aria-invalid={invalid}
                    aria-describedby={describedBy}
                    className={cn(inputBase, "h-11 [color-scheme:dark]", invalid ? "border-signal" : "border-line-strong")}
                  />
                )}
              </Field>
              <Field label="Last night" name="coverTo" error={errors.coverTo}>
                {({ id: fid, describedBy, invalid }) => (
                  <input
                    id={fid}
                    name="coverTo"
                    type="date"
                    value={values.coverTo ?? ""}
                    onChange={(e) => update("coverTo", e.target.value)}
                    onBlur={() => blur("coverTo")}
                    aria-invalid={invalid}
                    aria-describedby={describedBy}
                    className={cn(inputBase, "h-11 [color-scheme:dark]", invalid ? "border-signal" : "border-line-strong")}
                  />
                )}
              </Field>
            </div>
          </fieldset>
        )}

        {isQuick && (
          <Field label="Work email" name="email" error={errors.email} hint="Optional">
            {({ id: fid, describedBy, invalid }) => (
              <input
                id={fid}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="name@company.co.uk"
                value={values.email ?? ""}
                onChange={(e) => update("email", e.target.value)}
                onBlur={() => blur("email")}
                aria-invalid={invalid}
                aria-describedby={describedBy}
                className={cn(inputBase, "h-12", invalid ? "border-signal" : "border-line-strong")}
              />
            )}
          </Field>
        )}

        {!isQuick && (
          <div className="sm:col-span-2">
            <Field label="Message" name="message" error={errors.message}>
              {({ id: fid, describedBy, invalid }) => (
                <textarea
                  id={fid}
                  name="message"
                  rows={5}
                  placeholder="Tell us about the site, the risks and the hours you need covered"
                  value={values.message ?? ""}
                  onChange={(e) => update("message", e.target.value)}
                  onBlur={() => blur("message")}
                  aria-invalid={invalid}
                  aria-describedby={describedBy}
                  className={cn(inputBase, "resize-y py-3 leading-relaxed", invalid ? "border-signal" : "border-line-strong")}
                />
              )}
            </Field>
          </div>
        )}
      </div>

      {/* Honeypot: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website ?? ""}
            onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
          />
        </label>
      </div>

      <AnimatePresence>
        {status.state === "error" && (
          <motion.div
            id={`${id ?? "form"}-status`}
            role="alert"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-5 rounded-lg border border-signal/50 bg-signal-soft p-4 text-sm"
          >
            <p className="flex items-center gap-2 font-semibold text-white">
              <Icon name="alert" size={16} className="text-signal" /> {status.title}
            </p>
            <p className="mt-1.5 text-muted">{status.message}</p>
            {status.offerAlternatives && (
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={contact.phone.href} className="inline-flex h-10 items-center gap-2 rounded-md bg-signal px-3.5 font-semibold text-white">
                  <Icon name="phone" size={16} /> {contact.phone.display}
                </a>
                <a
                  href={whatsappLink(`Hello Pristine FM, I would like to enquire about site security cover.\n\n${summary}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-whatsapp/50 px-3.5 font-semibold text-white"
                >
                  <Icon name="whatsapp" size={16} className="text-whatsapp" /> Send on WhatsApp
                </a>
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(summary)}`}
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-line-strong px-3.5 font-semibold text-white"
                >
                  <Icon name="mail" size={16} /> Email instead
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={submitting}
        className="group/btn relative mt-6 flex h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-md bg-signal font-semibold text-white shadow-[0_14px_40px_-14px_rgb(214_50_42/0.9)] transition-colors hover:bg-signal-hover disabled:cursor-wait disabled:opacity-80"
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 ease-out-expo group-hover/btn:translate-x-full" />
        {submitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            {submitLabel ?? (variant === "contact" ? "Send message" : "Get my quote")}
            <Icon name="arrowRight" size={18} className="transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-1" />
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs leading-relaxed text-faint" aria-live="polite">
        {variant === "contact" ? (
          <>We use your details only to respond to your enquiry. </>
        ) : (
          <>Free site risk assessment check. We reply within 24 hours. Urgent? Call <a className="text-white underline-offset-2 hover:underline" href={contact.phone.href}>{contact.phone.display}</a>. </>
        )}
        <Link href="/privacy-policy/" className="underline underline-offset-2 hover:text-white">
          Privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
