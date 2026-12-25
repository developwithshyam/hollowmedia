"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import {
  Check,
  ChevronDown,
  Copy,
  Loader2,
  Mail,
  RotateCcw,
  Send,
} from "lucide-react";
import type { FormEvent, ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";
import {
  BUDGET_CHOICES,
  EMPTY_CONTACT,
  SERVICE_CHOICES,
  composeEnquiryText,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "@/lib/contact";
import { EASE_SOFT } from "@/lib/motion";
import { buttonClass } from "@/components/ui/buttonStyles";

type Status = "idle" | "submitting" | "sent" | "fallback";
type FallbackReason = "not_configured" | "delivery_failed" | "network";

const FIELD_ORDER: ContactField[] = [
  "name",
  "email",
  "company",
  "service",
  "budget",
  "message",
];

const inputClass =
  "w-full rounded-lg border border-white/10 bg-white/[0.025] px-4 py-3 text-[15px] text-pearl placeholder:text-pearl/25 transition-colors duration-300 hover:border-white/20 focus:border-lavender/60 focus:bg-white/[0.04] focus:outline-none aria-[invalid=true]:border-holo-pink/60";

function FieldShell({
  id,
  label,
  optional,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="flex items-baseline justify-between gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-pearl/55"
      >
        <span>{label}</span>
        {optional ? (
          <span className="text-[10px] normal-case tracking-[0.06em] text-pearl/30">
            Optional
          </span>
        ) : null}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-[12px] leading-snug text-holo-pink">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ContactForm({
  configured,
  contactEmail,
}: {
  configured: boolean;
  contactEmail?: string;
}) {
  const baseId = useId();
  const reduce = useReducedMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const copyTimer = useRef<number | null>(null);

  const [values, setValues] = useState<ContactValues>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [fallbackReason, setFallbackReason] = useState<FallbackReason>("not_configured");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const [sentName, setSentName] = useState("");

  const fid = (name: string) => `${baseId}-${name}`;

  useEffect(() => {
    if (status === "sent" || status === "fallback") panelRef.current?.focus();
  }, [status]);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const focusFirstInvalid = (nextErrors: ContactErrors) => {
    const first = FIELD_ORDER.find((field) => nextErrors[field]);
    if (!first) return;
    window.requestAnimationFrame(() => {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${first}"]`)
        ?.focus();
    });
  };

  const setField = (field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const validateField = (field: ContactField, value: string) => {
    const { errors: nextErrors } = validateContact({ ...values, [field]: value });
    setErrors((current) => {
      const next = { ...current };
      if (nextErrors[field]) next[field] = nextErrors[field];
      else delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const { values: cleaned, errors: nextErrors } = validateContact(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      focusFirstInvalid(nextErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleaned),
      });

      let data: {
        delivered?: boolean;
        code?: string;
        errors?: ContactErrors;
      } = {};
      try {
        data = (await response.json()) as typeof data;
      } catch {
        data = {};
      }

      if (response.ok && data.delivered) {
        setSentName(cleaned.name.trim().split(/\s+/)[0] ?? "");
        setStatus("sent");
        return;
      }

      if (response.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        focusFirstInvalid(data.errors);
        return;
      }

      const reason: FallbackReason =
        response.status === 503 || data.code === "not_configured"
          ? "not_configured"
          : "delivery_failed";
      setFallbackReason(reason);
      setStatus("fallback");
    } catch {
      setFallbackReason("network");
      setStatus("fallback");
    }
  };

  const resetForm = () => {
    setValues(EMPTY_CONTACT);
    setErrors({});
    setCopyState("idle");
    setSentName("");
    setStatus("idle");
  };

  const composed = composeEnquiryText(values);
  const mailtoHref = contactEmail
    ? `mailto:${contactEmail}?subject=${encodeURIComponent(
        `Project enquiry — ${values.service || "Hollow Media"}`
      )}&body=${encodeURIComponent(composed)}`
    : "";

  const copyMessage = async () => {
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(composed);
      setCopyState("copied");
    } catch {
      setCopyState("error");
      return;
    }
    copyTimer.current = window.setTimeout(() => setCopyState("idle"), 2600);
  };

  const panelMotion = {
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: reduce ? undefined : { opacity: 0, y: -12 },
    transition: { duration: 0.5, ease: EASE_SOFT },
  };

  const fallbackCopy: Record<FallbackReason, string> = {
    not_configured: contactEmail
      ? "The enquiry form isn't connected to a delivery service in this build. Your message has been kept — send it by email instead and it will reach the studio."
      : "The enquiry form isn't connected to a delivery service in this build, so your message hasn't been sent. Your message has been kept — copy it below and keep it safe.",
    network:
      "We couldn't reach the studio's server from your connection. Your message has been kept — try again, or send it by email.",
    delivery_failed:
      "The delivery service didn't respond, so your message wasn't sent. Your message has been kept — try again, or send it by email.",
  };

  return (
    <div className="relative rounded-2xl border border-white/[0.08] bg-linear-to-b from-deep to-void p-6 md:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <m.div
            key="sent"
            ref={panelRef}
            role="status"
            tabIndex={-1}
            {...panelMotion}
            className="flex min-h-[26rem] flex-col items-start justify-center outline-none"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-lavender/40 bg-lavender/10 text-lavender">
              <Check className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="display mt-6 text-[clamp(2rem,3.4vw,2.75rem)] uppercase text-pearl">
              Message received.
            </h3>
            <p className="mt-4 max-w-[26rem] text-[15px] leading-[1.75] text-pearl/60">
              {sentName ? `Thanks, ${sentName} — ` : "Thanks — "}
              your message is on its way to the studio. We&rsquo;ll be in touch.
            </p>
            <button
              type="button"
              onClick={resetForm}
              className={buttonClass("ghost", "mt-8")}
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Send another message</span>
            </button>
          </m.div>
        ) : status === "fallback" ? (
          <m.div
            key="fallback"
            ref={panelRef}
            role="status"
            tabIndex={-1}
            {...panelMotion}
            className="flex min-h-[26rem] flex-col items-start justify-center outline-none"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-holo-pink/40 bg-holo-pink/10 text-holo-pink">
              <Mail className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="display mt-6 text-[clamp(2rem,3.4vw,2.75rem)] uppercase text-pearl">
              Your message wasn&rsquo;t sent yet.
            </h3>
            <p className="mt-4 max-w-[28rem] text-[15px] leading-[1.75] text-pearl/60">
              {fallbackCopy[fallbackReason]}
            </p>
            {fallbackReason === "not_configured" && !contactEmail ? (
              <p className="mt-3 max-w-[28rem] text-[13px] leading-relaxed text-pearl/45">
                No contact email is configured for this site yet — copy your
                message and keep it safe.
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {contactEmail ? (
                <a
                  href={mailtoHref}
                  className={buttonClass("primary", "h-11 px-5 text-[12px]")}
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Email it instead</span>
                </a>
              ) : null}
              <button
                type="button"
                onClick={copyMessage}
                className={buttonClass("ghost", "h-11 px-5 text-[12px]")}
              >
                {copyState === "copied" ? (
                  <Check className="h-4 w-4 text-lavender" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                )}
                <span>
                  {copyState === "copied"
                    ? "Copied"
                    : copyState === "error"
                      ? "Copy failed"
                      : "Copy message"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="text-[12px] uppercase tracking-[0.22em] text-pearl/50 underline-offset-4 transition-colors hover:text-lavender hover:underline"
              >
                Back to form
              </button>
            </div>

            {copyState === "error" ? (
              <label className="mt-5 w-full">
                <span className="text-[10px] uppercase tracking-[0.24em] text-pearl/45">
                  Select and copy your message
                </span>
                <textarea
                  readOnly
                  value={composed}
                  rows={6}
                  onFocus={(event) => event.currentTarget.select()}
                  className={`${inputClass} mt-2 font-sans text-[13px]`}
                />
              </label>
            ) : null}
          </m.div>
        ) : (
          <m.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={handleSubmit}
            {...panelMotion}
            className="flex flex-col gap-6"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <FieldShell id={fid("name")} label="Name" error={errors.name}>
                <input
                  id={fid("name")}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={(event) => setField("name", event.target.value)}
                  onBlur={(event) => validateField("name", event.target.value)}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? `${fid("name")}-error` : undefined}
                  placeholder="Your name"
                  className={inputClass}
                />
              </FieldShell>

              <FieldShell id={fid("email")} label="Email" error={errors.email}>
                <input
                  id={fid("email")}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={(event) => setField("email", event.target.value)}
                  onBlur={(event) => validateField("email", event.target.value)}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? `${fid("email")}-error` : undefined}
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </FieldShell>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <FieldShell id={fid("company")} label="Company" optional error={errors.company}>
                <input
                  id={fid("company")}
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={values.company}
                  onChange={(event) => setField("company", event.target.value)}
                  onBlur={(event) => validateField("company", event.target.value)}
                  aria-invalid={errors.company ? true : undefined}
                  aria-describedby={errors.company ? `${fid("company")}-error` : undefined}
                  placeholder="Studio or brand"
                  className={inputClass}
                />
              </FieldShell>

              <FieldShell id={fid("service")} label="Service required" error={errors.service}>
                <div className="relative">
                  <select
                    id={fid("service")}
                    name="service"
                    required
                    value={values.service}
                    onChange={(event) => setField("service", event.target.value)}
                    onBlur={(event) => validateField("service", event.target.value)}
                    aria-invalid={errors.service ? true : undefined}
                    aria-describedby={errors.service ? `${fid("service")}-error` : undefined}
                    className={`${inputClass} appearance-none pr-10 ${values.service ? "" : "text-pearl/40"}`}
                  >
                    <option value="" disabled>
                      Choose a service
                    </option>
                    {SERVICE_CHOICES.map((choice) => (
                      <option key={choice} value={choice} className="text-pearl">
                        {choice}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-pearl/40"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
              </FieldShell>
            </div>

            <FieldShell id={fid("budget")} label="Project budget" optional error={errors.budget}>
              <div className="relative">
                <select
                  id={fid("budget")}
                  name="budget"
                  value={values.budget}
                  onChange={(event) => setField("budget", event.target.value)}
                  onBlur={(event) => validateField("budget", event.target.value)}
                  aria-invalid={errors.budget ? true : undefined}
                  aria-describedby={errors.budget ? `${fid("budget")}-error` : undefined}
                  className={`${inputClass} appearance-none pr-10 ${values.budget ? "" : "text-pearl/40"}`}
                >
                  <option value="">Prefer not to say</option>
                  {BUDGET_CHOICES.map((choice) => (
                    <option key={choice} value={choice} className="text-pearl">
                      {choice}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-pearl/40"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
            </FieldShell>

            <FieldShell id={fid("message")} label="Message" error={errors.message}>
              <textarea
                id={fid("message")}
                name="message"
                required
                rows={5}
                value={values.message}
                onChange={(event) => setField("message", event.target.value)}
                onBlur={(event) => validateField("message", event.target.value)}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? `${fid("message")}-error` : undefined}
                placeholder="Tell us about the idea, the challenge or the thing that hasn't been done before."
                className={`${inputClass} resize-y`}
              />
            </FieldShell>

            <div
              className="pointer-events-none absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden"
              aria-hidden="true"
            >
              <label htmlFor={fid("website")}>Leave this field empty</label>
              <input
                id={fid("website")}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(event) =>
                  setValues((current) => ({ ...current, website: event.target.value }))
                }
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "submitting"}
                className={buttonClass("primary", "w-full sm:w-auto")}
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <span>Start a Conversation</span>
                    <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </>
                )}
              </button>
              <p className="max-w-[18rem] text-[11px] leading-relaxed text-pearl/40">
                {configured
                  ? "Your message is delivered straight to the studio."
                  : "Delivery isn't connected in this preview — you'll get an email fallback if you submit."}
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
