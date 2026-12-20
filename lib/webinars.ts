export type WebinarZoomDetails = {
  joinUrl: string;
  notesUrl?: string;
  chatUrl?: string;
  meetingId: string;
  passcode: string;
  oneTapMobile?: string[];
  sip?: string;
  instructionsUrl?: string;
};

export type WebinarSpeaker = {
  name: string;
  role: string;
};

export type Webinar = {
  slug: string;
  status: "upcoming" | "past";
  badge: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string[];
  takeaways: string[];
  speaker: WebinarSpeaker;
  dateLabel: string;
  timeLabel: string;
  startIso: string;
  endIso: string;
  timezone: string;
  venue: string;
  posterImage: {
    src: string;
    alt: string;
  };
  youtubeUrl?: string;
  youtubeId?: string;
  zoom: WebinarZoomDetails;
};

export const webinars: Webinar[] = [
  {
    slug: "understanding-loneliness-older-adults",
    status: "past",
    badge: "Recorded Webinar",
    title:
      "Understanding Loneliness and Social Isolation Among Older Adults and How We Can Make a Difference",
    shortTitle:
      "Understanding Loneliness and Social Isolation Among Older Adults",
    summary:
      "Watch the full recording of our live community conversation with Prof. Oladipo Isiaka Oladele on why loneliness and social isolation affect older adults—and practical ways families, caregivers, and communities can respond with dignity and care.",
    description: [
      "As people age, changes in health, mobility, family structure, and community ties can quietly leave older adults feeling disconnected and unseen. Left unaddressed, chronic loneliness and social isolation take a serious toll on both emotional and physical well-being.",
      "In this live Nuvia Haven Charity Foundation webinar, Prof. Oladipo Isiaka Oladele will unpack the root causes and warning signs of loneliness among older adults, and share practical, compassionate steps individuals, families, and community groups can take to build meaningful connection.",
    ],
    takeaways: [
      "How to recognize the difference between solitude, loneliness, and social isolation in older adults",
      "The health, emotional, and social impacts of isolation on aging populations",
      "Practical ways families, neighbors, and volunteers can foster daily connection and dignity",
      "Live Q&A session with Prof. Oladipo Isiaka Oladele and the Nuvia Haven care team",
    ],
    speaker: {
      name: "Prof. Oladipo Isiaka Oladele",
      role: "Featured Speaker",
    },
    dateLabel: "December 19, 2026",
    timeLabel: "5:00 PM WAT (Africa/Lagos)",
    startIso: "2026-12-19T17:00:00+01:00",
    endIso: "2026-12-19T18:30:00+01:00",
    timezone: "Africa/Lagos",
    venue: "Zoom (Online)",
    posterImage: {
      src: "/images/webinars/loneliness-older-adults-webinar.jpg",
      alt: "Nuvia Haven Live Webinar poster: Understanding Loneliness and Social Isolation Among Older Adults with Prof. Oladipo Isiaka Oladele on December 19, 2026 at 5:00 PM WAT via Zoom",
    },
    youtubeUrl: "https://youtu.be/2FmRdboQAm4?si=pQ9ioA_9suKeqeNH",
    youtubeId: "2FmRdboQAm4",
    zoom: {
      joinUrl:
        "https://us02web.zoom.us/j/81172076677?pwd=ayuRNkd1p5G42qnaOg4AYOpkXIwSsj.1",
      notesUrl:
        "https://us02web.zoom.us/j/81172076677?pwd=ayuRNkd1p5G42qnaOg4AYOpkXIwSsj.1&mynotes=on",
      chatUrl: "https://us02web.zoom.us/launch/jc/81172076677",
      meetingId: "811 7207 6677",
      passcode: "12345",
      oneTapMobile: [
        "+16469313860,,81172076677#,,,,*12345# (US)",
        "+13017158592,,81172076677#,,,,*12345# (US - Washington DC)",
      ],
      sip: "81172076677@zoomcrc.com",
      instructionsUrl:
        "https://us02web.zoom.us/meetings/81172076677/invitations?signature=MjcGG10OsdM9hovXSDsdJEQJ5Bs-xOoS_P5f1Eg-drw",
    },
  },
];

export const featuredWebinar: Webinar | undefined =
  webinars.find((w) => w.status === "upcoming") ?? webinars[0];

/** Formats an ISO timestamp into compact UTC YYYYMMDDTHHMMSSZ for calendar links. */
function toUtcCalendarStamp(iso: string): string {
  return new Date(iso)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

function buildEventDetailsText(webinar: Webinar): string {
  const lines = [
    `Nuvia Haven Charity Foundation — ${webinar.badge}`,
    `Topic: ${webinar.title}`,
    `Speaker: ${webinar.speaker.name}`,
    `Time: ${webinar.dateLabel} at ${webinar.timeLabel}`,
    "",
    `Join Zoom Meeting: ${webinar.zoom.joinUrl}`,
    `Meeting ID: ${webinar.zoom.meetingId}`,
    `Passcode: ${webinar.zoom.passcode}`,
  ];

  if (webinar.zoom.notesUrl) {
    lines.push(`Join & Take Notes: ${webinar.zoom.notesUrl}`);
  }
  if (webinar.zoom.chatUrl) {
    lines.push(`Meeting Chat: ${webinar.zoom.chatUrl}`);
  }
  if (webinar.zoom.sip) {
    lines.push(`Join by SIP: ${webinar.zoom.sip}`);
  }

  return lines.join("\n");
}

/**
 * Generates a Google Calendar "Add Event" URL pre-filled with the webinar
 * time, Zoom link, and meeting credentials.
 */
export function buildGoogleCalendarUrl(webinar: Webinar): string {
  const start = toUtcCalendarStamp(webinar.startIso);
  const end = toUtcCalendarStamp(webinar.endIso);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Nuvia Haven Live Webinar: ${webinar.shortTitle}`,
    dates: `${start}/${end}`,
    ctz: webinar.timezone,
    location: webinar.zoom.joinUrl,
    details: buildEventDetailsText(webinar),
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/**
 * Generates an RFC 5545 .ics calendar invite with day-before and 30-minute
 * reminder alarms for Apple Calendar, Outlook, and other calendar apps.
 */
export function buildIcsContent(webinar: Webinar): string {
  const start = toUtcCalendarStamp(webinar.startIso);
  const end = toUtcCalendarStamp(webinar.endIso);
  const now = toUtcCalendarStamp(new Date().toISOString());
  const description = escapeIcsText(buildEventDetailsText(webinar));
  const summary = escapeIcsText(
    `Nuvia Haven Live Webinar: ${webinar.shortTitle}`
  );
  const location = escapeIcsText(webinar.zoom.joinUrl);

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nuvia Haven Charity Foundation//Live Webinars//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${webinar.slug}@nuviahaven.org`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    `URL:${webinar.zoom.joinUrl}`,
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:Reminder: ${summary} is tomorrow.`,
    "END:VALARM",
    "BEGIN:VALARM",
    "TRIGGER:-PT30M",
    "ACTION:DISPLAY",
    `DESCRIPTION:Reminder: ${summary} starts in 30 minutes.`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
