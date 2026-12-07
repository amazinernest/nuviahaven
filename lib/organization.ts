export type SocialLink = {
  label: string;
  href: string | null;
};

export type OpeningHour = {
  days: string;
  hours: string;
};

/**
 * Single source of truth for how the organization is described and reached.
 * Contact details and text live here so the whole site can be updated from
 * one place.
 *
 * Contact values are overridable at build time through environment variables
 * (e.g. NEXT_PUBLIC_CONTACT_EMAIL). Leave the env vars unset to use the
 * verified values below.
 */
export const organization = {
  /** Registered / public name */
  name: "Nuvia Haven Charity Foundation",
  shortName: "Nuvia Haven",
  legalType: "Charity Foundation",
  region: "Ibadan, Nigeria",
  country: "Nigeria",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://nuviahaven.org",

  /** One official email, used consistently across the site. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "support@nuviahaven.org",

  /**
   * One official phone number in Nigerian international format (+234).
   * `phone` is the display form; `phoneRaw` is the tel: link form.
   */
  phone: "+234 813 746 7192",
  phoneRaw: "+2348137467192",

  /** Office location at city level — no unverified street address. */
  location: "Ibadan, Nigeria",

  tagline:
    "A Nigerian charity foundation caring for vulnerable children and older people with safety, dignity, opportunity, and hope.",

  description:
    "Nuvia Haven Charity Foundation is a Nigerian nonprofit dedicated to vulnerable children, including street-connected children, and older people. We provide shelter, healthcare, education, basic necessities, and compassionate community-based care across Ibadan and beyond.",

  /** Working hours — no 24/7 phone line implied. */
  openingHours: [
    { days: "Monday – Friday", hours: "9:00 AM – 6:00 PM" },
    { days: "Saturday", hours: "Closed" },
    { days: "Sunday", hours: "Closed" },
  ] as OpeningHour[],

  hoursNote:
    "Our office is open during the hours above. Outside of these hours you are welcome to email us and we will respond when the office reopens.",

  mission:
    "The Nuvia Haven Charity Foundation exists to create safe, dignified, and hopeful lives for the most vulnerable members of our society — street-connected children and older people who have been abandoned, neglected, or are living in difficult conditions. We provide shelter, healthcare, nutrition, education, and basic necessities, working with families and communities to reduce the cycle of poverty and neglect and help people rebuild their lives with dignity.",

  vision:
    "A society where every vulnerable child and older person can live with safety, dignity, opportunity, and hope.",

  aim:
    "The primary aims of the Nuvia Haven Charity Foundation are to provide a safe and nurturing environment for street children and older people, particularly through access to healthcare, basic necessities, and education.",

  sdgs: [
    {
      number: 3,
      title: "Good Health and Well-being",
      note: "Ensuring access to healthcare for the people we serve.",
    },
    {
      number: 4,
      title: "Quality Education",
      note: "Opening doors to learning and opportunity for vulnerable children.",
    },
  ],

  coreValues: [
    {
      title: "Compassion",
      description:
        "We meet every person we serve with warmth, humility, and genuine care.",
    },
    {
      title: "Dignity",
      description:
        "We treat each child and older person with the respect they deserve.",
    },
    {
      title: "Integrity",
      description:
        "We are transparent, accountable, and honest in everything we do.",
    },
    {
      title: "Hope",
      description:
        "We believe every life can be rebuilt, and we act on that belief daily.",
    },
    {
      title: "Community",
      description:
        "We work shoulder-to-shoulder with families, neighborhoods, and partners.",
    },
  ],

  /**
   * Framework statistics shown in the impact strip. These are verifiable
   * structural facts (pillars, SDGs, team). Replace `value` with official
   * outreach figures once verified — every consumer reads from this one place.
   */
  impactStats: [
    { value: 5, suffix: "", label: "Core service pillars" },
    { value: 9, suffix: "", label: "Team members and advisors" },
    { value: 2, suffix: "", label: "UN SDGs aligned to our mission" },
    { value: 100, suffix: "%", label: "Commitment to those we serve" },
  ],

  socials: [
    {
      label: "Facebook",
      href: null,
    },
    {
      label: "X (Twitter)",
      href: null,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/nuviahaven",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/nuvia-haven/home/",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@NuviaHaven",
    },
  ] as SocialLink[],
} as const;