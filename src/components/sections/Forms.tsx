"use client";

import { useId, useState, type FormEvent } from "react";
import { SITE } from "@/content/site";
import { Arrow } from "@/components/site/ui";

/**
 * Contact and newsletter forms.
 *
 * If NEXT_PUBLIC_FORM_ENDPOINT is set (Formspree, Basin, a CRM webhook…),
 * the form posts JSON to it. Until then it opens a pre-filled email to Prue,
 * so nothing a visitor writes is silently lost.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = "idle" | "sending" | "sent" | "mail" | "error";

async function deliver(kind: string, data: Record<string, string>): Promise<Status> {
  if (ENDPOINT) {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ form: kind, ...data }),
    });
    return res.ok ? "sent" : "error";
  }
  const subject = kind === "newsletter" ? "Subscribe me to Leadership & People Insight – From the Field" : `Website enquiry from ${data.name}`;
  const body = Object.entries(data)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k[0].toUpperCase()}${k.slice(1)}: ${v}`)
    .join("\n");
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return "mail";
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  optional,
  error,
  textarea,
  dark,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
  error?: string;
  textarea?: boolean;
  dark?: boolean;
}) {
  const id = useId();
  const props = {
    id,
    name,
    className: "field mt-1.5",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-err` : undefined,
    required: !optional,
    autoComplete,
  };
  return (
    <div>
      <label htmlFor={id} className={`text-sm font-semibold ${dark ? "text-white" : "text-navy-900"}`}>
        {label}
        {optional && <span className={`font-normal ${dark ? "text-navy-200" : "text-navy-600"}`}> (optional)</span>}
      </label>
      {textarea ? <textarea rows={5} {...props} /> : <input type={type} {...props} />}
      {error && (
        <p id={`${id}-err`} className={`mt-1.5 text-sm ${dark ? "text-[#ffb4ab]" : "text-[#b3261e]"}`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function useForm(kind: string, fields: string[]) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fields.map((f) => [f, String(fd.get(f) ?? "").trim()]));
    const next: Record<string, string> = {};
    if ("name" in data && !data.name) next.name = "Enter your name.";
    if ("firstName" in data && !data.firstName) next.firstName = "Enter your first name.";
    if (!data.email) next.email = "Enter your email address.";
    else if (!EMAIL_RE.test(data.email)) next.email = "Enter an email address like name@company.com.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("sending");
    try {
      setStatus(await deliver(kind, data));
    } catch {
      setStatus("error");
    }
  }
  return { errors, status, onSubmit };
}

export function StatusLine({ status, dark }: { status: Status; dark?: boolean }) {
  const text =
    status === "sent"
      ? "Thank you. Prue will reply personally."
      : status === "mail"
        ? "Your email app should now be open with the message ready to send."
        : status === "error"
          ? `That didn’t send. Please email ${SITE.email} instead.`
          : "";
  return (
    <p role="status" aria-live="polite" className={`min-h-6 text-sm ${dark ? "text-navy-100" : "text-navy-700"}`}>
      {text}
    </p>
  );
}

export function ContactForm() {
  const { errors, status, onSubmit } = useForm("contact", ["name", "email", "message"]);
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field label="Your name" name="name" autoComplete="name" error={errors.name} />
      <Field label="Your email" name="email" type="email" autoComplete="email" error={errors.email} />
      <Field label="Your message" name="message" textarea optional />
      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
        <Arrow />
      </button>
      <StatusLine status={status} />
      <p className="text-sm text-navy-600">Everything you share is treated as confidential.</p>
    </form>
  );
}

export function NewsletterForm() {
  const { errors, status, onSubmit } = useForm("newsletter", ["firstName", "lastName", "email"]);
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name" name="firstName" autoComplete="given-name" error={errors.firstName} dark />
        <Field label="Last name" name="lastName" autoComplete="family-name" optional dark />
      </div>
      <Field label="Email address" name="email" type="email" autoComplete="email" error={errors.email} dark />
      <button type="submit" className="btn btn-light w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? "Joining…" : "Subscribe to From the Field"}
        <Arrow />
      </button>
      <StatusLine status={status} dark />
    </form>
  );
}
