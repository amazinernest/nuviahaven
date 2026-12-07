import { NextResponse } from "next/server";
import { organization } from "@/lib/organization";
import {
  buildGoogleCalendarUrl,
  buildIcsContent,
  webinars,
} from "@/lib/webinars";

type RegistrationPayload = {
  webinarSlug?: string;
  name?: string;
  email?: string;
  phone?: string;
  reminderPreference?: string;
  question?: string;
};

async function sendResendEmail(
  apiKey: string,
  payload: Record<string, unknown>
) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(
      `Resend API error (${response.status}): ${errText || response.statusText}`
    );
  }

  return response.json();
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email service is not configured yet (missing RESEND_API_KEY in Vercel Environment Variables).",
      },
      { status: 500 }
    );
  }

  let body: RegistrationPayload;
  try {
    body = (await request.json()) as RegistrationPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() || "";
  const email = body.email?.trim() || "";
  const phone = body.phone?.trim() || "Not provided";
  const reminderPreference = body.reminderPreference?.trim() || "both";
  const question = body.question?.trim() || "None";

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid name and email address." },
      { status: 400 }
    );
  }

  const webinar =
    webinars.find((w) => w.slug === body.webinarSlug) ?? webinars[0];

  if (!webinar) {
    return NextResponse.json(
      { ok: false, error: "Webinar not found." },
      { status: 404 }
    );
  }

  const fromAddress =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Nuvia Haven <onboarding@resend.dev>";
  const adminEmail =
    process.env.WEBINAR_NOTIFY_EMAIL?.trim() || organization.email;

  const googleCalUrl = buildGoogleCalendarUrl(webinar);
  const icsContent = buildIcsContent(webinar);
  const icsBase64 = Buffer.from(icsContent, "utf-8").toString("base64");

  const registrantHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #03200C; background: #FAF4DF; padding: 32px; border-radius: 16px;">
      <p style="font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #E4572C; font-weight: 700; margin: 0 0 12px;">
        Nuvia Haven Charity Foundation &bull; Live Webinar
      </p>
      <h1 style="font-size: 24px; line-height: 1.2; margin: 0 0 16px; color: #03200C;">
        You're registered, ${escapeHtml(name)}!
      </h1>
      <p style="font-size: 15px; line-height: 1.6; color: #3A5244; margin: 0 0 20px;">
        Thank you for registering for our upcoming live webinar:
        <strong style="color: #03200C;">${escapeHtml(webinar.title)}</strong>
        with <strong>${escapeHtml(webinar.speaker.name)}</strong>.
      </p>

      <div style="background: #FFFFFF; border: 1px solid rgba(3, 32, 12, 0.12); border-radius: 12px; padding: 20px; margin-bottom: 24px;">
        <p style="margin: 0 0 8px; font-size: 14px;"><strong>Date:</strong> ${escapeHtml(webinar.dateLabel)}</p>
        <p style="margin: 0 0 8px; font-size: 14px;"><strong>Time:</strong> ${escapeHtml(webinar.timeLabel)}</p>
        <p style="margin: 0 0 8px; font-size: 14px;"><strong>Meeting ID:</strong> ${escapeHtml(webinar.zoom.meetingId)}</p>
        <p style="margin: 0; font-size: 14px;"><strong>Passcode:</strong> ${escapeHtml(webinar.zoom.passcode)}</p>
      </div>

      <div style="margin-bottom: 24px;">
        <a href="${webinar.zoom.joinUrl}" style="display: inline-block; background: #E4572C; color: #FAF4DF; text-decoration: none; font-weight: 700; font-size: 14px; padding: 12px 24px; border-radius: 9999px; margin-right: 10px;">
          Join Zoom Meeting
        </a>
        <a href="${googleCalUrl}" style="display: inline-block; background: #204C39; color: #FAF4DF; text-decoration: none; font-weight: 700; font-size: 14px; padding: 12px 24px; border-radius: 9999px;">
          Add to Google Calendar
        </a>
      </div>

      <p style="font-size: 13px; line-height: 1.5; color: #3A5244; margin: 0;">
        We've also attached a calendar invite (<code>${webinar.slug}.ics</code>) to this email so your calendar app can remind you on the day.
      </p>
    </div>
  `;

  const adminHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; color: #03200C;">
      <h2 style="margin: 0 0 12px;">New Webinar Registration</h2>
      <p style="margin: 0 0 16px; color: #3A5244;"><strong>Webinar:</strong> ${escapeHtml(webinar.shortTitle)} (${escapeHtml(webinar.dateLabel)})</p>
      <table style="border-collapse: collapse; width: 100%; font-size: 14px;">
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Name</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Email</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Phone / WhatsApp</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(phone)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Reminder Preference</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(reminderPreference)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Question</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(question)}</td></tr>
      </table>
    </div>
  `;

  try {
    // 1. Notify Nuvia Haven team
    await sendResendEmail(apiKey, {
      from: fromAddress,
      to: [adminEmail],
      reply_to: email,
      subject: `New Webinar Registration: ${name} — ${webinar.shortTitle}`,
      html: adminHtml,
    });

    // 2. Send confirmation + .ics calendar invite to registrant
    await sendResendEmail(apiKey, {
      from: fromAddress,
      to: [email],
      reply_to: organization.email,
      subject: `You're Registered: ${webinar.shortTitle} (${webinar.dateLabel})`,
      html: registrantHtml,
      attachments: [
        {
          filename: `${webinar.slug}.ics`,
          content: icsBase64,
        },
      ],
    });

    return NextResponse.json({ ok: true, emailSent: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to send email.";
    return NextResponse.json(
      { ok: false, error: message },
      { status: 502 }
    );
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
