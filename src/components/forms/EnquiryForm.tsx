"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { contact, serviceOptions, whatsappLink } from "@/content/site";
import { validateEnquiry, urgencyLabels, type EnquiryResponse } from "@/lib/enquiry";
import { Icon, type IconName } from "@/components/ui/Icon";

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

function getInputClasses(invalid: boolean) {
  return cn(
    "peer block w-full rounded-lg border bg-white/[0.03] pr-11 text-[0.97rem] text-white placeholder:text-faint/80 transition-[border-color,box-shadow,background-color] duration-200 hover:border-white/25 focus:bg-white/[0.05] focus:outline-none focus:ring-2",
    invalid
      ? "border-danger/80 focus:border-danger focus:ring-danger/15"
      : "border-white/15 focus:border-white/50 focus:ring-white/[0.08]",
  );
}

function Field({
  label,
  name,
  error,
  required,
  hint,
  icon,
  valid,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  hint?: string;
  icon?: IconName;
  valid?: boolean;
  children: (ids: { id: string; describedBy?: string; invalid: boolean }) => ReactNode;
}) {
  const id = `${useId()}-${name}`;
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errId : null, hint ? hintId : null].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label
        htmlFor={id}
        className={cn(
          "mb-2 flex items-center justify-between gap-3 text-[0.82rem] font-medium",
          "text-muted",
        )}
      >
        <span>
          {label}
          {required && <span className="sr-only"> (required)</span>}
        </span>
        {hint && (
          <span
            id={hintId}
            className={cn(
              "px-2 py-0.5 text-[0.7rem]",
              "rounded-full bg-white/[0.06] text-faint",
            )}
          >
            {hint}
          </span>
        )}
      </label>
      <div className="relative">
        {children({ id, describedBy, invalid: !!error })}
        {icon && (
          <Icon
            name={icon}
            size={18}
            className={cn(
              "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200",
              error
                  ? "text-danger"
                  : "text-faint peer-focus:text-white",
            )}
          />
        )}
        <AnimatePresence>
          {valid && !error && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className={cn(
                "pointer-events-none absolute right-4 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full",
                "bg-whatsapp/15 text-whatsapp",
              )}
            >
              <Icon name="check" size={12} strokeWidth={2.5} />
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={cn(
              "flex items-center gap-1.5 overflow-hidden pt-2 text-[0.82rem]",
              "text-[#ff8a80]",
            )}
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
  const toggleId = useId();
  /** A filled field the visitor has left, with no error: shows a small tick. */
  const ok = (name: string) => !!touched[name] && !!values[name] && !errors[name];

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
        <fieldset className="mb-6">
          <legend className={cn("mb-2 text-[0.82rem] font-medium", "text-muted")}>
            How soon do you need cover?
          </legend>
          <div
            className={cn(
              "grid grid-cols-2 gap-1 border p-1",
              "rounded-xl border-white/12 bg-white/[0.03]",
            )}
          >
            {(["planned", "urgent"] as const).map((u) => {
              const on = values.urgency === u;
              const copy =
                u === "planned"
                  ? { title: "Planned", sub: "Quote within 48 hours", icon: "clock" as const }
                  : { title: "Urgent", sub: "Cover needed tonight", icon: "bolt" as const };
              return (
                <label
                  key={u}
                  title={urgencyLabels[u]}
                  className={cn(
                    "relative flex cursor-pointer items-center gap-3 px-3 py-2.5 transition-colors duration-200",
                    cn(
                          "rounded-lg has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white/60",
                          on ? "text-ink" : "text-muted hover:text-white",
                        ),
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId={`${toggleId}-urgency`}
                      className={cn(
                        "absolute inset-0",
                        "rounded-lg bg-white",
                      )}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <input
                    type="radio"
                    name="urgency"
                    value={u}
                    checked={on}
                    onChange={() => update("urgency", u)}
                    className="sr-only"
                  />
                  <span
                    className={cn(
                      "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                      on
                          ? "bg-ink/[0.07]"
                          : "bg-white/[0.06]",
                    )}
                  >
                    <Icon name={copy.icon} size={16} />
                  </span>
                  <span className="relative min-w-0 leading-tight">
                    <span className="block text-[0.9rem] font-semibold">{copy.title}</span>
                    <span
                      className={cn(
                        "block text-[0.72rem] sm:truncate",
                        on
                            ? "text-ink/65"
                            : "text-faint",
                      )}
                    >
                      {copy.sub}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className={cn("grid gap-5", !isQuick && "sm:grid-cols-2")}>
        <Field label={isQuick ? "Name" : "Full name"} name="name" required error={errors.name} icon="users" valid={ok("name")}>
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
              className={cn(getInputClasses(invalid), "h-[50px] pl-12")}
            />
          )}
        </Field>
        <Field label="Phone" name="phone" required error={errors.phone} icon="phone" valid={ok("phone")}>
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
              className={cn(getInputClasses(invalid), "h-[50px] pl-12")}
            />
          )}
        </Field>

        {isQuick ? (
          <Field label="Site postcode" name="postcode" required error={errors.postcode} icon="pin" valid={ok("postcode")}>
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
                className={cn(
                  getInputClasses(invalid),
                  "h-[50px] pl-12 uppercase tracking-[0.04em] placeholder:normal-case placeholder:tracking-normal",
                )}
              />
            )}
          </Field>
        ) : (
          <Field label="Email" name="email" error={errors.email} hint="Optional" icon="mail" valid={ok("email")}>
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
                className={cn(getInputClasses(invalid), "h-[50px] pl-12")}
              />
            )}
          </Field>
        )}

        {!isQuick && (
          <Field label="Site address" name="siteAddress" required error={errors.siteAddress} icon="pin" valid={ok("siteAddress")}>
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
                className={cn(getInputClasses(invalid), "h-[50px] pl-12")}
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
                    className={cn(
                      getInputClasses(invalid),
                      "h-[50px] appearance-none pl-4",
                      !values.service && ("text-faint"),
                    )}
                  >
                    <option value="">Select the service you need</option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s} className="text-graphite">
                        {s}
                      </option>
                    ))}
                  </select>
                  <Icon
                    name="chevronDown"
                    size={18}
                    className={cn(
                      "pointer-events-none absolute right-4 top-1/2 -translate-y-1/2",
                      "text-faint",
                    )}
                  />
                </div>
              )}
            </Field>
          </div>
        )}

        {isQuick && showShutdownDates && (
          <fieldset
            className={cn(
              "border p-4",
              "rounded-lg border-white/15",
            )}
          >
            <legend
              className={cn(
                "flex items-center gap-2 px-1.5 text-[0.82rem] font-medium",
                "text-muted",
              )}
            >
              <Icon name="snow" size={14} className="text-steel-light" />
              Christmas shutdown? <span className="text-faint">Optional</span>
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
                    className={cn(
                      getInputClasses(invalid),
                      "h-11 pl-3.5 pr-3",
                      "[color-scheme:dark]",
                    )}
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
                    className={cn(
                      getInputClasses(invalid),
                      "h-11 pl-3.5 pr-3",
                      "[color-scheme:dark]",
                    )}
                  />
                )}
              </Field>
            </div>
          </fieldset>
        )}

        {isQuick && (
          <Field label="Work email" name="email" error={errors.email} hint="Optional" icon="mail" valid={ok("email")}>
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
                className={cn(getInputClasses(invalid), "h-[50px] pl-12")}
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
                  className={cn(getInputClasses(invalid), "resize-y py-3.5 pl-4 leading-relaxed")}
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
            className={cn(
              "mt-5 border p-4 text-sm",
              "rounded-lg border-danger/50 bg-danger/10",
            )}
          >
            <p className={cn("flex items-center gap-2 font-semibold", "text-white")}>
              <Icon name="alert" size={16} className="text-danger" /> {status.title}
            </p>
            <p className={cn("mt-1.5", "text-muted")}>{status.message}</p>
            {status.offerAlternatives && (
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={contact.phone.href}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 px-3.5 font-semibold",
                    "rounded-sm bg-cta text-white",
                  )}
                >
                  <Icon name="phone" size={16} /> {contact.phone.display}
                </a>
                <a
                  href={whatsappLink(`Hello Pristine FM, I would like to enquire about site security cover.\n\n${summary}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex h-10 items-center gap-2 border px-3.5 font-semibold",
                    "rounded-sm border-whatsapp/50 text-white",
                  )}
                >
                  <Icon name="whatsapp" size={16} className="text-whatsapp" /> Send on WhatsApp
                </a>
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(summary)}`}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 border px-3.5 font-semibold",
                    "rounded-sm border-line-strong text-white",
                  )}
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
        className={cn(
          "group/btn relative mt-7 flex h-13 w-full items-center justify-center gap-2.5 px-6 text-[0.96rem] font-semibold transition-colors disabled:cursor-wait disabled:opacity-80",
          "rounded-sm bg-cta text-white hover:bg-cta-hover",
        )}
      >
        {submitting ? (
          <span className="flex items-center gap-3">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            Sending…
          </span>
        ) : (
          <>
            <span>{submitLabel ?? (variant === "contact" ? "Send message" : "Get my quote")}</span>
            <Icon
              name="arrowRight"
              size={17}
              className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5"
            />
          </>
        )}
      </button>

      {variant !== "contact" && (
        <ul
          className={cn(
            "mt-5 grid grid-cols-3 gap-2 text-center text-[0.72rem] leading-snug",
            "text-faint",
          )}
        >
          <li className="flex flex-col items-center gap-1.5">
            <Icon name="shield" size={16} className="text-steel-light" />
            Free site risk assessment check
          </li>
          <li
            className={cn(
              "flex flex-col items-center gap-1.5 border-x px-1",
              "border-white/10",
            )}
          >
            <Icon name="clock" size={16} className="text-steel-light" />
            We reply within 24 hours
          </li>
          <li>
            <a
              href={contact.phone.href}
              className={cn(
                "flex flex-col items-center gap-1.5 transition-colors",
                "hover:text-white",
              )}
            >
              <Icon name="phone" size={16} className="text-signal-hover" />
              <span>
                Urgent? Call{" "}
                <span className={cn("whitespace-nowrap font-semibold tabular", "text-white")}>
                  {contact.phone.display}
                </span>
              </span>
            </a>
          </li>
        </ul>
      )}
      <p className={cn("mt-4 text-center text-[0.72rem] leading-relaxed", "text-faint")}>
        {variant === "contact" && <>We use your details only to respond to your enquiry. </>}
        By sending this you agree to our{" "}
        <Link
          href="/privacy-policy/"
          className={cn("underline underline-offset-2", "hover:text-white")}
        >
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
