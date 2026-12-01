"use client";

import { useId } from "react";
import { StatusLine, useForm } from "@/components/sections/Forms";

function Field({ label, name, type = "text", autoComplete, error, textarea }: { label: string; name: string; type?: string; autoComplete?: string; error?: string; textarea?: boolean }) {
  const id = useId();
  const props = {
    id,
    name,
    className: "input",
    placeholder: label,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-err` : undefined,
  };
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {textarea ? <textarea rows={5} {...props} /> : <input type={type} {...props} />}
      {error && (
        <p id={`${id}-err`} className="mt-2 text-[14px] text-[#e30000]">
          {error}
        </p>
      )}
    </div>
  );
}

/** Same delivery as the classic contact form (endpoint or pre-filled email), in Apple form styling. */
export function ContactForm() {
  const { errors, status, onSubmit } = useForm("contact", ["name", "email", "message"]);
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Field label="Your name" name="name" autoComplete="name" error={errors.name} />
      <Field label="Your email" name="email" type="email" autoComplete="email" error={errors.email} />
      <Field label="Your message (optional)" name="message" textarea />
      <div className="flex flex-wrap items-center gap-5 pt-2">
        <button type="submit" className="pill" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="t-small sub">Everything you share is treated as confidential.</p>
      </div>
      <StatusLine status={status} />
    </form>
  );
}
