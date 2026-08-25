"use client";

import { useState, type FormEvent } from "react";
import { organization } from "@/lib/organization";
import { cn } from "@/lib/utils";

type FormStatus =
  | { key: "idle" }
  | { key: "submitting" }
  | { key: "success" }
  | { key: "error"; message: string }
  | { key: "awaiting-service" };

type FieldState = {
  value: string;
  error: string | null;
};

const initial: Record<string, FieldState> = {
  name: { value: "", error: null },
  email: { value: "", error: null },
  phone: { value: "", error: null },
  subject: { value: "", error: null },
  message: { value: "", error: null },
};

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();

export default function ContactForm() {
  const [fields, setFields] = useState(initial);
  const [status, setStatus] = useState<FormStatus>({ key: "idle" });

  const setField = (name: string, value: string) =>
    setFields((prev) => ({
      ...prev,
      [name]: { ...prev[name], value, error: null },
    }));

  const validate = () => {
    const next: Record<string, FieldState> = { ...fields };
    let valid = true;

    if (!next.name.value.trim()) {
      next.name.error = "Please tell us your name.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.value.trim())) {
      next.email.error = "Please enter a valid email address.";
      valid = false;
    }
    if (next.phone.value.trim() && !/^[+\d][\d\s()-]{6,}$/.test(next.phone.value.trim())) {
      next.phone.error = "Please enter a valid phone number.";
      valid = false;
    }
    if (!next.subject.value.trim()) {
      next.subject.error = "Please add a short subject.";
      valid = false;
    }
    if (next.message.value.trim().length < 10) {
      next.message.error = "Please write a message of at least 10 characters.";
      valid = false;
    }
    setFields(next);
    return valid;
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus({ key: "submitting" });

    if (!endpoint) {
      setStatus({ key: "awaiting-service" });
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name.value.trim(),
          email: fields.email.value.trim(),
          phone: fields.phone.value.trim(),
          subject: fields.subject.value.trim(),
          message: fields.message.value.trim(),
          source: "nuvia-haven-website",
        }),
      });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      setFields(initial);
      setStatus({ key: "success" });
    } catch {
      setStatus({
        key: "error",
        message:
          "Sorry — we could not send your message right now. Please try again shortly, or email us directly.",
      });
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {status.key === "success" && (
        <StatusBanner tone="success">
          Thank you — your message has been sent and our team will get back to
          you soon.
        </StatusBanner>
      )}

      {status.key === "error" && (
        <StatusBanner tone="error">{status.message}</StatusBanner>
      )}

      {status.key === "awaiting-service" && (
        <StatusBanner tone="info">
          We are connecting a secure email service to receive messages directly
          on this form. Meanwhile, please email{" "}
          <a
            href={`mailto:${organization.email}`}
            className="font-semibold underline underline-offset-4"
          >
            {organization.email}
          </a>{" "}
          or call{" "}
          <a
            href={`tel:${organization.phoneRaw}`}
            className="font-semibold underline underline-offset-4"
          >
            {organization.phone}
          </a>{" "}
          during office hours.
        </StatusBanner>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Name"
          name="name"
          type="text"
          autoComplete="name"
          required
          state={fields.name}
          onChange={setField}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
          state={fields.email}
          onChange={setField}
        />
        <Field
          label="Phone (optional)"
          name="phone"
          type="tel"
          autoComplete="tel"
          state={fields.phone}
          onChange={setField}
        />
        <Field
          label="Subject"
          name="subject"
          type="text"
          required
          state={fields.subject}
          onChange={setField}
        />
      </div>
      <Field
        label="Message"
        name="message"
        type="textarea"
        required
        state={fields.message}
        onChange={setField}
      />

      <button
        type="submit"
        disabled={status.key === "submitting"}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-base font-semibold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-10px_rgba(228,163,53,0.55)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status.key === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  state,
  onChange,
}: {
  label: string;
  name: string;
  type?: "text" | "email" | "tel" | "textarea";
  required?: boolean;
  autoComplete?: string;
  state: FieldState;
  onChange: (name: string, value: string) => void;
}) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const invalid = Boolean(state.error);

  const shared = cn(
    "w-full rounded-2xl border bg-white px-5 py-4 text-ink placeholder:text-ink-soft/50 transition-all duration-200",
    invalid
      ? "border-clay focus:border-clay focus:ring-4 focus:ring-clay/15"
      : "border-paper-line focus:border-gold focus:ring-4 focus:ring-gold/20"
  );

  return (
    <div className={cn(type !== "textarea" && "sm:col-span-1")}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-soft">
        {label}
        {required && (
          <span className="ml-0.5 text-clay" aria-hidden>
            *
          </span>
        )}
      </label>
      {type === "textarea" ? (
        <textarea
          id={id}
          name={name}
          rows={5}
          required={required}
          autoComplete={autoComplete}
          value={state.value}
          onChange={(e) => onChange(name, e.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? errorId : undefined}
          className={cn(shared, "resize-y")}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          value={state.value}
          onChange={(e) => onChange(name, e.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? errorId : undefined}
          className={shared}
        />
      )}
      {invalid && (
        <p id={errorId} className="mt-1.5 text-sm font-medium text-clay">
          {state.error}
        </p>
      )}
    </div>
  );
}

function StatusBanner({
  tone,
  children,
}: {
  tone: "success" | "error" | "info";
  children: React.ReactNode;
}) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-2xl px-5 py-4 text-[0.95rem] leading-relaxed",
        tone === "success" &&
          "bg-sage/15 text-ink ring-1 ring-sage/40",
        tone === "error" && "bg-clay/10 text-clay ring-1 ring-clay/40",
        tone === "info" && "bg-gold/10 text-ink ring-1 ring-gold/50"
      )}
    >
      {children}
    </div>
  );
}