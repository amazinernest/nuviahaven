"use client";

import { useState, type FormEvent } from "react";
import {
  buildGoogleCalendarUrl,
  buildIcsContent,
  type Webinar,
} from "@/lib/webinars";
import { organization } from "@/lib/organization";
import {
  IconBell,
  IconCalendar,
  IconCheck,
  IconCopy,
  IconVideo,
} from "@/components/icons";
import { cn } from "@/lib/utils";

type ReminderPreference = "both" | "calendar" | "email";

type FormStatus =
  | { key: "idle" }
  | { key: "submitting" }
  | { key: "registered"; emailSent: boolean }
  | { key: "error"; message: string };

type FieldState = {
  value: string;
  error: string | null;
};

const initialFields: Record<"name" | "email" | "phone" | "question", FieldState> = {
  name: { value: "", error: null },
  email: { value: "", error: null },
  phone: { value: "", error: null },
  question: { value: "", error: null },
};

const customEndpoint =
  process.env.NEXT_PUBLIC_WEBINAR_FORM_ENDPOINT?.trim() ||
  process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();

const formSubmitEndpoint = `https://formsubmit.co/ajax/${organization.email}`;

export default function WebinarRegistration({ webinar }: { webinar: Webinar }) {
  const [fields, setFields] = useState(initialFields);
  const [reminderPref, setReminderPref] = useState<ReminderPreference>("both");
  const [status, setStatus] = useState<FormStatus>({ key: "idle" });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const googleCalUrl = buildGoogleCalendarUrl(webinar);

  const setField = (
    name: keyof typeof initialFields,
    value: string
  ) => {
    setFields((prev) => ({
      ...prev,
      [name]: { value, error: null },
    }));
  };

  const validate = () => {
    const next = { ...fields };
    let valid = true;

    if (!next.name.value.trim()) {
      next.name = { ...next.name, error: "Please enter your full name." };
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.value.trim())) {
      next.email = { ...next.email, error: "Please enter a valid email address." };
      valid = false;
    }
    if (
      next.phone.value.trim() &&
      !/^[+\d][\d\s()-]{6,}$/.test(next.phone.value.trim())
    ) {
      next.phone = { ...next.phone, error: "Please enter a valid phone number." };
      valid = false;
    }

    setFields(next);
    return valid;
  };

  const handleDownloadIcs = () => {
    const ics = buildIcsContent(webinar);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${webinar.slug}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus({ key: "submitting" });

    const targetEndpoint = customEndpoint || formSubmitEndpoint;
    const autoResponseMessage = [
      `Hello ${fields.name.value.trim()},`,
      "",
      `Thank you for registering for the Nuvia Haven Charity Foundation Live Webinar:`,
      `${webinar.title}`,
      `Speaker: ${webinar.speaker.name}`,
      `Date & Time: ${webinar.dateLabel} at ${webinar.timeLabel}`,
      "",
      `Join Zoom Meeting: ${webinar.zoom.joinUrl}`,
      `Meeting ID: ${webinar.zoom.meetingId}`,
      `Passcode: ${webinar.zoom.passcode}`,
      "",
      `Save the date to your Google Calendar so you receive a reminder on the day:`,
      googleCalUrl,
      "",
      `Warm regards,`,
      `${organization.name}`,
      `${organization.email} | ${organization.phone}`,
    ].join("\n");

    try {
      const payload = customEndpoint
        ? {
            type: "webinar-registration",
            webinarSlug: webinar.slug,
            webinarTitle: webinar.title,
            webinarDate: webinar.dateLabel,
            webinarTime: webinar.timeLabel,
            name: fields.name.value.trim(),
            email: fields.email.value.trim(),
            phone: fields.phone.value.trim(),
            reminderPreference: reminderPref,
            question: fields.question.value.trim(),
            zoomJoinUrl: webinar.zoom.joinUrl,
            meetingId: webinar.zoom.meetingId,
            passcode: webinar.zoom.passcode,
            source: "nuvia-haven-website",
          }
        : {
            name: fields.name.value.trim(),
            email: fields.email.value.trim(),
            _replyto: fields.email.value.trim(),
            phone: fields.phone.value.trim() || "Not provided",
            reminderPreference: reminderPref,
            question: fields.question.value.trim() || "None",
            webinar: `${webinar.shortTitle} (${webinar.dateLabel}, ${webinar.timeLabel})`,
            _subject: `Webinar Registration: ${webinar.shortTitle}`,
            _template: "table",
            _autoresponse: autoResponseMessage,
          };

      const response = await fetch(targetEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = (await response.json().catch(() => null)) as
        | { success?: boolean | string }
        | null;
      const delivered =
        data?.success === undefined ||
        data.success === true ||
        data.success === "true";

      setStatus({ key: "registered", emailSent: delivered });
    } catch {
      setStatus({ key: "registered", emailSent: false });
    }
  };

  if (status.key === "registered") {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-sage/40 bg-sage/10 p-5 text-sm leading-relaxed text-ink">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-sage text-white">
              <IconCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-ink">
                You&apos;re registered, {fields.name.value.trim()}!
              </p>
              <p className="mt-1 text-ink-soft">
                {status.emailSent
                  ? `Your registration has been submitted, and a confirmation email with your Zoom link has been sent to ${fields.email.value.trim()}. Add the event to your calendar below for a day-of reminder.`
                  : `Your seat is reserved for ${webinar.dateLabel} at ${webinar.timeLabel}. Save the event to your calendar below so you receive an automatic reminder on the day.`}
              </p>
              {!status.emailSent && (
                <p className="mt-2 text-xs text-ink-soft/90">
                  Note: Automated email reminders are pending email-service
                  connection. Use Google Calendar or the .ics file below for
                  guaranteed reminders, or email{" "}
                  <a
                    href={`mailto:${organization.email}?subject=${encodeURIComponent(`Webinar Registration: ${webinar.shortTitle}`)}`}
                    className="font-semibold text-clay underline underline-offset-4"
                  >
                    {organization.email}
                  </a>{" "}
                  if you need assistance.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Step 1: Set Calendar Reminder */}
        <div className="rounded-2xl border border-paper-line bg-paper p-5">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-clay">
            <IconBell className="h-4 w-4" />
            Step 1 — Set Your Day-Of Reminder
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Add this webinar to your calendar now so you get notified before we
            go live with the Zoom link included.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={googleCalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-10px_rgba(228,163,53,0.6)]"
            >
              <IconCalendar className="h-4 w-4" />
              Add to Google Calendar
            </a>
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper-deep"
            >
              <IconCalendar className="h-4 w-4" />
              Download .ics (Apple / Outlook)
            </button>
          </div>
        </div>

        {/* Step 2: Zoom Access Details */}
        <div className="rounded-2xl border border-paper-line bg-white p-5 shadow-sm">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-clay">
            <IconVideo className="h-4 w-4" />
            Step 2 — Zoom Access Details
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={webinar.zoom.joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-forest-mid"
            >
              <IconVideo className="h-4 w-4 text-gold" />
              Join Zoom Meeting
            </a>
            {webinar.zoom.notesUrl && (
              <a
                href={webinar.zoom.notesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-paper-line bg-paper px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-paper-deep"
              >
                Join &amp; Take Notes
              </a>
            )}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-xl bg-paper px-3.5 py-2.5">
              <div>
                <div className="font-mono text-[0.68rem] uppercase tracking-wider text-ink-soft">
                  Meeting ID
                </div>
                <div className="font-mono text-sm font-medium text-ink">
                  {webinar.zoom.meetingId}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("id", webinar.zoom.meetingId)}
                aria-label="Copy Meeting ID"
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
              >
                <IconCopy className="h-3.5 w-3.5" />
                {copiedKey === "id" ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-paper px-3.5 py-2.5">
              <div>
                <div className="font-mono text-[0.68rem] uppercase tracking-wider text-ink-soft">
                  Passcode
                </div>
                <div className="font-mono text-sm font-medium text-ink">
                  {webinar.zoom.passcode}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("passcode", webinar.zoom.passcode)}
                aria-label="Copy Passcode"
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
              >
                <IconCopy className="h-3.5 w-3.5" />
                {copiedKey === "passcode" ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <details className="mt-4 text-xs text-ink-soft">
            <summary className="cursor-pointer font-medium text-ink hover:text-clay">
              More ways to join (One-tap mobile, SIP, Meeting chat)
            </summary>
            <div className="mt-3 space-y-2 rounded-xl bg-paper p-3.5 leading-relaxed">
              {webinar.zoom.chatUrl && (
                <p>
                  <span className="font-semibold text-ink">Meeting chat:</span>{" "}
                  <a
                    href={webinar.zoom.chatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-clay"
                  >
                    Open Zoom chat
                  </a>
                </p>
              )}
              {webinar.zoom.oneTapMobile && (
                <div>
                  <span className="font-semibold text-ink">One-tap mobile:</span>
                  <ul className="mt-1 space-y-1 font-mono text-[0.72rem]">
                    {webinar.zoom.oneTapMobile.map((num) => (
                      <li key={num}>{num}</li>
                    ))}
                  </ul>
                </div>
              )}
              {webinar.zoom.sip && (
                <p>
                  <span className="font-semibold text-ink">Join by SIP:</span>{" "}
                  <span className="font-mono">{webinar.zoom.sip}</span>
                </p>
              )}
              {webinar.zoom.instructionsUrl && (
                <p>
                  <a
                    href={webinar.zoom.instructionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-clay underline underline-offset-2"
                  >
                    Full Zoom join instructions
                  </a>
                </p>
              )}
            </div>
          </details>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {status.key === "error" && (
        <div
          role="status"
          className="rounded-2xl border border-clay/40 bg-clay/10 p-4 text-sm text-clay"
        >
          {status.message}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <InputField
          label="Full Name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="e.g. Adaobi Okafor"
          state={fields.name}
          onChange={(v) => setField("name", v)}
        />
        <InputField
          label="Email Address"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          state={fields.email}
          onChange={(v) => setField("email", v)}
        />
      </div>

      <InputField
        label="Phone / WhatsApp (optional)"
        name="phone"
        type="tel"
        autoComplete="tel"
        placeholder="+234 800 000 0000"
        state={fields.phone}
        onChange={(v) => setField("phone", v)}
      />

      <div>
        <span className="mb-2 block text-sm font-medium text-ink">
          How would you like to be reminded on the day?
        </span>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {(
            [
              { id: "both", label: "Email + Google Calendar" },
              { id: "calendar", label: "Google Calendar / .ics" },
              { id: "email", label: "Email Reminder" },
            ] as const
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setReminderPref(option.id)}
              className={cn(
                "rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all",
                reminderPref === option.id
                  ? "border-gold bg-gold/15 text-ink shadow-sm"
                  : "border-paper-line bg-paper text-ink-soft hover:border-ink/30"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="webinar-question"
          className="mb-2 block text-sm font-medium text-ink"
        >
          Question for {webinar.speaker.name} (optional)
        </label>
        <textarea
          id="webinar-question"
          name="question"
          rows={3}
          value={fields.question.value}
          onChange={(e) => setField("question", e.target.value)}
          placeholder="Share a topic or question you would like addressed during the live Q&A..."
          className="w-full rounded-xl border border-paper-line bg-paper px-4 py-3 text-[0.95rem] text-ink transition-colors focus:border-ink focus:bg-white focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={status.key === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(228,163,53,0.75)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status.key === "submitting"
            ? "Reserving your seat..."
            : "Register & Get Zoom Link"}
        </button>

        <a
          href={googleCalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper-deep"
        >
          <IconCalendar className="h-4 w-4 text-clay" />
          Add to Google Calendar
        </a>
      </div>
    </form>
  );
}

function InputField({
  label,
  name,
  type,
  autoComplete,
  required,
  placeholder,
  state,
  onChange,
}: {
  label: string;
  name: string;
  type: string;
  autoComplete?: string;
  required?: boolean;
  placeholder?: string;
  state: FieldState;
  onChange: (value: string) => void;
}) {
  const id = `webinar-${name}`;
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
        {required && (
          <span className="ml-1 text-clay" aria-hidden>
            *
          </span>
        )}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        placeholder={placeholder}
        value={state.value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(state.error)}
        aria-describedby={state.error ? errorId : undefined}
        className={cn(
          "w-full rounded-xl border bg-paper px-4 py-3 text-[0.95rem] text-ink transition-colors focus:bg-white focus:outline-none",
          state.error
            ? "border-clay focus:border-clay"
            : "border-paper-line focus:border-ink"
        )}
      />
      {state.error && (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-clay">
          {state.error}
        </p>
      )}
    </div>
  );
}
