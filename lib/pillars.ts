export type Pillar = {
  slug: string;
  title: string;
  summary: string;
  serves: string;
  whatWeProvide: string[];
};

/**
 * The organization works through five core service pillars. This single
 * framework appears consistently across the site (homepage, about, our work,
 * programs, and footer).
 */
export const pillars: Pillar[] = [
  {
    slug: "child-protection-shelter",
    title: "Child Protection and Safe Shelter",
    summary:
      "Rescuing street-connected children from abuse, exploitation, and neglect, and providing safe, nurturing places to call home.",
    serves: "Vulnerable and street-connected children",
    whatWeProvide: [
      "Safe shelters and protective environments",
      "Rescue and reintegration support",
      "Emotional care and a sense of belonging",
    ],
  },
  {
    slug: "education-empowerment",
    title: "Education and Empowerment",
    summary:
      "Opening doors to learning and opportunity through scholarships, tutoring, and vocational training that help children and young people thrive.",
    serves: "Children and young people",
    whatWeProvide: [
      "School scholarships and learning materials",
      "Tutoring and after-school support",
      "Vocational and skills training",
    ],
  },
  {
    slug: "older-people-care",
    title: "Older People Care",
    summary:
      "Residential care facilities and day support that give older people a safe home, good nutrition, healthcare access, and companionship.",
    serves: "Older people in need of care and companionship",
    whatWeProvide: [
      "Residential care facilities",
      "Health access and nutrition",
      "Companionship and personal support",
    ],
  },
  {
    slug: "healthcare-wellbeing",
    title: "Healthcare and Well-being",
    summary:
      "Connecting vulnerable children and older people with medical care, health awareness, and the support they need to live well.",
    serves: "Children and older people",
    whatWeProvide: [
      "Access to medical care",
      "Health awareness and check-ups",
      "Safe, healthy living conditions",
    ],
  },
  {
    slug: "basic-needs-community",
    title: "Basic Needs and Community Support",
    summary:
      "Meeting everyday needs — food, clothing, and sanitation — while strengthening the communities where our work takes root.",
    serves: "Families and communities in Ibadan and beyond",
    whatWeProvide: [
      "Nutritious meals and clothing",
      "Sanitation and hygiene support",
      "Community development and outreach",
    ],
  },
];

export const getPillar = (slug: string) =>
  pillars.find((p) => p.slug === slug);