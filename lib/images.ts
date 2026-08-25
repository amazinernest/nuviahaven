export type ImageRef = {
  id: string;
  src: string;
  alt: string;
  credit?: string;
};

/**
  Official Nuvia Haven photographs capturing real outreach, youth empowerment,
  older people care, and team dedication in Nigeria.
 */
export const images = {
  heroChildren: {
    id: "haven-youth-bridge",
    src: "/images/organization/youth-community-bridge.jpg",
    alt: "Nuvia Haven outreach team conducting community support for street-connected children under the overpass",
  },
  olderMan: {
    id: "haven-elderly-care-man",
    src: "/images/organization/elderly-care-gathering.jpg",
    alt: "Elderly community members receiving care, respect, and support outdoors in Ibadan",
  },
  olderWoman: {
    id: "haven-elderly-care-woman",
    src: "/images/organization/elderly-care-gathering.jpg",
    alt: "Elderly woman conversing with a Nuvia Haven caregiver during an outdoor care gathering",
  },
  olderCare: {
    id: "haven-elderly-care-group",
    src: "/images/organization/elderly-care-gathering.jpg",
    alt: "Older people gathering outdoors in a comfortable, supportive environment cared for by Nuvia Haven",
  },
  olderPerson: {
    id: "haven-elderly-care-dignity",
    src: "/images/organization/elderly-care-gathering.jpg",
    alt: "Elderly beneficiary living with dignity, companionship, and health support",
  },
  childhoodEducation: {
    id: "haven-youth-underpass",
    src: "/images/organization/youth-outreach-underpass.jpg",
    alt: "Nuvia Haven research assistant conducting an educational outreach session with street-connected youth",
  },
  childStudy: {
    id: "haven-youth-learning",
    src: "/images/organization/youth-outreach-underpass.jpg",
    alt: "Street-connected young people listening attentively to Nuvia Haven outreach mentors",
  },
  communityMeal: {
    id: "haven-impact-collage",
    src: "/images/organization/haven-impact-collage.jpg",
    alt: "Collage highlighting Nuvia Haven team members, field research, and youth outreach initiatives",
  },
  outreach: {
    id: "haven-team-building",
    src: "/images/organization/haven-team-building.jpg",
    alt: "Nuvia Haven dedicated staff and volunteers in branded t-shirts outside the foundation facility",
  },
  impactCollage: {
    id: "haven-impact-overview",
    src: "/images/organization/haven-impact-collage.jpg",
    alt: "Four-panel snapshot of Nuvia Haven team, community work, and street-connected youth outreach",
  },
} satisfies Record<string, ImageRef>;