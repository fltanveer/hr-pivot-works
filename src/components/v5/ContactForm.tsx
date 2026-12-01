"use client";

import { useId } from "react";
import { StatusLine, useForm } from "@/components/sections/Forms";
import { Arrow } from "./ui";

function Field({ label, name, type = "text", autoComplete, error, textarea }: { label: string; name: string; type?: string; autoComplete?: string; error?: string; textarea?: boolean }) {
  const id = useId();
  const props = {
    id,
    name,
    autoComplete,
    className: "input mt-2",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-err` : undefined,
  };
  return (
    <div>
      <label htmlFor={id} className="text-[13px] font-semibold text-[var(--ink)]">
        {label}
      </label>
      {textarea ? <textarea rows={4} {...props} /> : <input type={type} {...props} />}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-[13px] text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  );
}

/** Three fields, one action. Same delivery as the classic form (endpoint or pre-filled email). */
export function ContactForm() {
  const { errors, status, onSubmit } = useForm("contact", ["name", "email", "message"]);
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field label="Full name" name="name" autoComplete="name" error={errors.name} />
      <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      <Field label="Message (optional)" name="message" textarea />
      <button type="submit" className="btn w-full justify-between" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
        <span className="arr">
          <Arrow size={14} />
        </span>
      </button>
      <StatusLine status={status} />
      <p className="muted text-[13px]">Everything you share is treated as confidential.</p>
    </form>
  );
}
