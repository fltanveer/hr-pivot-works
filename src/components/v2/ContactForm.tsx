"use client";

import { useId } from "react";
import { StatusLine, useForm } from "@/components/sections/Forms";
import { ArrowRight } from "./ui";

function Field({ label, name, type = "text", autoComplete, error, textarea }: { label: string; name: string; type?: string; autoComplete?: string; error?: string; textarea?: boolean }) {
  const id = useId();
  const props = {
    id,
    name,
    className: "field",
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-err` : undefined,
  };
  return (
    <div>
      <label htmlFor={id} className="label text-[var(--on-night-2)]">
        {label}
      </label>
      {textarea ? <textarea rows={4} {...props} /> : <input type={type} {...props} />}
      {error && (
        <p id={`${id}-err`} className="mt-2 text-sm text-[#ffb4ab]">
          {error}
        </p>
      )}
    </div>
  );
}

/** Same delivery as the classic contact form (endpoint or pre-filled email), styled for v2. */
export function ContactForm() {
  const { errors, status, onSubmit } = useForm("contact", ["name", "email", "message"]);
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <Field label="Your name" name="name" autoComplete="name" error={errors.name} />
      <Field label="Your email" name="email" type="email" autoComplete="email" error={errors.email} />
      <Field label="Your message (optional)" name="message" textarea />
      <button type="submit" className="btn2" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
        <span className="dot">
          <ArrowRight />
        </span>
      </button>
      <StatusLine status={status} dark />
      <p className="text-sm text-[var(--on-night-2)]">Everything you share is treated as confidential.</p>
    </form>
  );
}
