import { images } from "@/lib/images";

export type Program = {
  slug: string;
  title: string;
  description: string;
  image: (typeof images)[keyof typeof images];
  href: string;
};

/**
 * Programs are grounded in the organization's documented work and map onto
 * the five core service pillars.
 */
export const programs: Program[] = [
  {
    slug: "safe-shelter",
    title: "Safe Shelter for Children",
    description:
      "Rescuing street-connected children from harm and providing safe shelters, nutritious meals, clothing, healthcare, and the care they deserve.",
    image: images.heroChildren,
    href: "/children",
  },
  {
    slug: "education",
    title: "Education and Empowerment",
    description:
      "Scholarships, tutoring, and vocational training that give vulnerable children and young people a real path forward.",
    image: images.childhoodEducation,
    href: "/children",
  },
  {
    slug: "older-people",
    title: "Older People Care",
    description:
      "Residential care facilities, day support, medical assistance, and companionship that restore dignity in later life.",
    image: images.olderCare,
    href: "/older-people",
  },
  {
    slug: "healthcare",
    title: "Healthcare and Nutrition",
    description:
      "Access to medical care and good nutrition so the people we serve can live with strength and well-being.",
    image: images.communityMeal,
    href: "/our-work",
  },
  {
    slug: "basic-needs",
    title: "Basic Necessities and Outreach",
    description:
      "Food, clothing, and essential supplies delivered through respectful community outreach.",
    image: images.outreach,
    href: "/our-work",
  },
  {
    slug: "community",
    title: "Community Development",
    description:
      "Health awareness, sanitation, and programs that strengthen neighborhoods and families.",
    image: images.childStudy,
    href: "/our-work",
  },
];