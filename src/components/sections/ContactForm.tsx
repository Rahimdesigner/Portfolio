"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { profile } from "@/data/portfolio";
import {
  CONTACT_LIMITS,
  validateContact,
  type ContactErrors,
  type ContactInput,
} from "@/lib/contact";
import { AlertIcon, CheckCircleIcon, SendIcon, SpinnerIcon } from "@/components/ui/icons";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success" }
  | { state: "error"; message: string; fallback: boolean };

const EMPTY: ContactInput = { name: "", email: "", subject: "", message: "" };
const ORDER = ["name", "email", "subject", "message"] as const;

const fieldClass = (invalid: boolean) =>
  `w-full bg-white px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-magenta ${
    invalid ? "ring-2 ring-red-400" : ""
  }`;

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const honeypot = useRef<HTMLInputElement>(null);
  const sending = status.state === "sending";

  function onChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const key = e.target.name as keyof ContactInput;
    const next = { ...values, [key]: e.target.value };
    setValues(next);
    // Re-validate a field live once it has shown an error, so it clears as soon as it's fixed.
    if (errors[key]) {
      const result = validateContact(next);
      setErrors((prev) => ({ ...prev, [key]: result.ok ? undefined : result.errors[key] }));
    }
    if (status.state === "success" || status.state === "error") setStatus({ state: "idle" });
  }

  function onBlur(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const key = e.target.name as keyof ContactInput;
    if (!values[key]) return;
    const result = validateContact(values);
    setErrors((prev) => ({ ...prev, [key]: result.ok ? undefined : result.errors[key] }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    const result = validateContact(values);
    if (!result.ok) {
      setErrors(result.errors);
      setStatus({ state: "idle" });
      const first = ORDER.find((k) => result.errors[k]);
      if (first) (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus({ state: "sending" });

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20_000);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, website: honeypot.current?.value ?? "" }),
        signal: controller.signal,
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        errors?: ContactErrors;
        fallback?: boolean;
      };

      if (res.ok) {
        setValues(EMPTY);
        setStatus({ state: "success" });
      } else {
        if (data.errors) setErrors(data.errors);
        setStatus({
          state: "error",
          message: data.error ?? "Something went wrong. Please try again.",
          fallback: Boolean(data.fallback),
        });
      }
    } catch (err) {
      const aborted = err instanceof DOMException && err.name === "AbortError";
      setStatus({
        state: "error",
        message: aborted
          ? "The request timed out. Please try again."
          : "Network error. Check your connection and try again.",
        fallback: true,
      });
    } finally {
      clearTimeout(timeout);
    }
  }

  const describe = (key: keyof ContactInput) => (errors[key] ? `${key}-error` : undefined);
  const fieldError = (key: keyof ContactInput) =>
    errors[key] && (
      <p id={`${key}-error`} className="mt-1.5 text-xs font-semibold text-red-300">
        {errors[key]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="sr-only">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            maxLength={CONTACT_LIMITS.nameMax}
            value={values.name}
            onChange={onChange}
            onBlur={onBlur}
            disabled={sending}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describe("name")}
            className={fieldClass(Boolean(errors.name))}
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            maxLength={CONTACT_LIMITS.emailMax}
            value={values.email}
            onChange={onChange}
            onBlur={onBlur}
            disabled={sending}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe("email")}
            className={fieldClass(Boolean(errors.email))}
          />
          {fieldError("email")}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="subject" className="sr-only">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="Let's discuss an opportunity"
          maxLength={CONTACT_LIMITS.subjectMax}
          value={values.subject}
          onChange={onChange}
          onBlur={onBlur}
          disabled={sending}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={describe("subject")}
          className={fieldClass(Boolean(errors.subject))}
        />
        {fieldError("subject")}
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="sr-only">
          Your message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="A few details about your role or project…"
          maxLength={CONTACT_LIMITS.messageMax}
          value={values.message}
          onChange={onChange}
          onBlur={onBlur}
          disabled={sending}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describe("message")}
          className={`${fieldClass(Boolean(errors.message))} resize-y`}
        />
        {fieldError("message")}
      </div>

      {/* Honeypot – hidden from people and assistive tech, bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input ref={honeypot} id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-col items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className="bg-brand-gradient-deep inline-flex min-w-48 items-center justify-center gap-2 px-8 py-3.5 text-xs font-bold tracking-[0.2em] text-white uppercase shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {sending ? (
            <>
              <SpinnerIcon width={16} height={16} />
              Sending…
            </>
          ) : (
            <>
              <SendIcon width={16} height={16} />
              Send message
            </>
          )}
        </button>

        <div role="status" aria-live="polite" className="min-h-5 text-center text-sm">
          {status.state === "success" && (
            <p className="flex items-center justify-center gap-2 font-semibold text-emerald-300">
              <CheckCircleIcon width={18} height={18} className="shrink-0" />
              Thanks! Your message has been sent. I&apos;ll get back to you soon.
            </p>
          )}
          {status.state === "error" && (
            <p className="flex items-start justify-center gap-2 font-semibold text-red-300">
              <AlertIcon width={18} height={18} className="mt-0.5 shrink-0" />
              <span>
                {status.message}
                {status.fallback && (
                  <>
                    {" "}
                    You can also email me directly at{" "}
                    <a href={profile.emailComposeHref} target="_blank" rel="noopener noreferrer" className="underline">
                      {profile.email}
                      <span className="sr-only"> (opens Gmail in a new tab)</span>
                    </a>
                    .
                  </>
                )}
              </span>
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
