export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Work", href: "/our-work" },
  { label: "Webinars", href: "/webinars" },
  { label: "Gallery", href: "/gallery" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  category: "Youth Outreach" | "Elderly Care" | "Team & Foundation" | "Impact Showcase";
  description: string;
};

/**
  Official photographs of Nuvia Haven's programs, street-connected youth outreach,
  older people care, and team members.
 */
export const galleryItems: GalleryItem[] = [
  {
    src: "/images/organization/haven-team-building.jpg",
    alt: "Nuvia Haven team members standing together outside the foundation building in Ibadan",
    title: "Nuvia Haven Dedicated Team",
    category: "Team & Foundation",
    description: "Volunteers and staff members wearing branded HAVEN shirts in front of our main center.",
  },
  {
    src: "/images/organization/elderly-care-gathering.jpg",
    alt: "Elderly men and women gathered outdoors receiving care and companionship",
    title: "Elderly Care & Community Gathering",
    category: "Elderly Care",
    description: "Community elders seated in our outdoor courtyard receiving physical care, health checks, and joyful companionship.",
  },
  {
    src: "/images/organization/youth-outreach-underpass.jpg",
    alt: "Research assistant engaging street-connected youth under the flyover",
    title: "Field Outreach & Mentorship",
    category: "Youth Outreach",
    description: "Our research assistant holding an interactive learning and mentorship session under the overpass.",
  },
  {
    src: "/images/organization/youth-community-bridge.jpg",
    alt: "Large gathering of street-connected children listening to outreach facilitators",
    title: "Street-Connected Youth Support",
    category: "Youth Outreach",
    description: "Field workers registering and supporting vulnerable children with basic necessities and educational guidance.",
  },
  {
    src: "/images/organization/haven-impact-collage.jpg",
    alt: "4-panel collage demonstrating Nuvia Haven's multi-faceted outreach programs",
    title: "Nuvia Haven Impact Overview",
    category: "Impact Showcase",
    description: "A composite view of our team, youth outreach underpasses, and community engagement in action.",
  },
];