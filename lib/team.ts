export type TeamMember = {
  id: string;
  name: string;
  role: string;
  /** Official portrait. Stored locally in public/images/team so the site is
   *  self-contained and no longer depends on the unreachable WordPress media
   *  library. */
  photo: string;
  bio: string;
};

/**
 * The real Nuvia Haven team, with portraits supplied by the foundation and
 * stored in this repository. The TeamPhoto component still shows a dignified
 * initials mark as a graceful fallback if an image fails to load.
 */
export const team: TeamMember[] = [
  {
    id: "olonisakin-funmilayo",
    name: "Olonisakin Funmilayo",
    role: "Founder",
    bio: "Founded Nuvia Haven on a conviction that every street-connected child and older person deserves safety, dignity, and a fair chance in life.",
    photo: "/images/team/olonisakin-funmilayo.jpg",
  },
  {
    id: "babatunde-ayodeji",
    name: "Babatunde Ayodeji",
    role: "Brand Ambassador",
    bio: "Champions the foundation's message and builds the public trust that sustains its work.",
    photo: "/images/team/babatunde-ayodeji.jpg",
  },
  {
    id: "olaniyi-ige",
    name: "Olaniyi Ige",
    role: "Outreach and Program Coordinator",
    bio: "Leads day-to-day outreach and coordination, connecting shelter, care, and education with the people who need them most.",
    photo: "/images/team/olaniyi-ige.jpg",
  },
  {
    id: "ifeoluwa-oluwatade",
    name: "Ifeoluwa Oluwatade",
    role: "Innovation and Development Lead",
    bio: "Drives new ideas and programs that help the foundation grow its reach and deepen its impact.",
    photo: "/images/team/ifeoluwa-oluwatade.jpg",
  },
  {
    id: "raji-naseem-akorede",
    name: "Raji Naseem Akorede",
    role: "Research and Admin",
    bio: "Keeps the foundation organized and evidence-led, ensuring our programs are well run and well understood.",
    photo: "/images/team/raji-naseem-akorede.jpg",
  },
  {
    id: "ernest-okpako",
    name: "Dr. Ernest Okpako",
    role: "Strategic Officer and Digital Presence Lead",
    bio: "Guides the foundation's strategy and helps share its work honestly with the wider world.",
    photo: "/images/team/ernest-okpako.jpg",
  },
  {
    id: "kehinde-olonisakin",
    name: "Dr. Kehinde Olonisakin",
    role: "Advisor",
    bio: "Provides steady counsel and expertise that help the foundation stay true to its mission.",
    photo: "/images/team/kehinde-olonisakin.jpg",
  },
  {
    id: "david-william-overduin",
    name: "Dr. David William Overduin",
    role: "Advisor",
    bio: "Brings international perspective and professional guidance to the foundation's leadership.",
    photo: "/images/team/david-william-overduin.jpg",
  },
  {
    id: "akanksha-singh",
    name: "Dr. Akanksha Singh",
    role: "Advisor",
    bio: "Supports the foundation with insight and encouragement drawn from a deep commitment to social good.",
    photo: "/images/team/akanksha-singh.jpg",
  },
];