export type Service = {
  number: string;
  id: string;
  name: string;
  tagline: string;
  items: string[];
  image: { src: string; alt: string; width: number; height: number };
};

export const SERVICES: Service[] = [
  {
    number: "01",
    id: "brand-design",
    name: "Brand & Design",
    tagline: "Identities that leave an impression.",
    items: [
      "Brand strategy",
      "Visual identity",
      "Graphic design",
      "Art direction",
      "Packaging and print",
      "Campaign design",
    ],
    image: {
      src: "/assets/service-brand-design.webp",
      alt: "Sculptural chrome plate with a hollow circular aperture floating in a violet void",
      width: 1600,
      height: 2000,
    },
  },
  {
    number: "02",
    id: "film-photography",
    name: "Film & Photography",
    tagline: "Stories worth experiencing.",
    items: [
      "Video production",
      "Commercial films",
      "Product photography",
      "Creative direction",
      "Editing and post-production",
      "Motion graphics",
    ],
    image: {
      src: "/assets/service-film-photography.webp",
      alt: "Cinematic chrome aperture ring with a translucent glass lens in a dark void",
      width: 1600,
      height: 2000,
    },
  },
  {
    number: "03",
    id: "digital-development",
    name: "Digital & Development",
    tagline: "Experiences engineered for possibility.",
    items: [
      "Website design",
      "Web development",
      "Custom software",
      "E-commerce",
      "Web applications",
      "UI/UX design",
    ],
    image: {
      src: "/assets/service-digital-development.webp",
      alt: "Stacked translucent glass cubes with chrome edges floating in a violet void",
      width: 1600,
      height: 2000,
    },
  },
  {
    number: "04",
    id: "marketing-social",
    name: "Marketing & Social",
    tagline: "Creative that moves people.",
    items: [
      "Digital marketing",
      "Social media management",
      "Content strategy",
      "Paid advertising",
      "Campaign management",
      "Creative content production",
    ],
    image: {
      src: "/assets/service-marketing-social.webp",
      alt: "Orbiting chrome rings and shards around an iridescent sphere in a dark void",
      width: 1600,
      height: 2000,
    },
  },
  {
    number: "05",
    id: "automation-innovation",
    name: "Automation & Innovation",
    tagline: "Make possibilities work smarter.",
    items: [
      "Business automation",
      "Workflow systems",
      "AI integrations",
      "Process optimization",
      "Custom integrations",
      "Digital transformation",
    ],
    image: {
      src: "/assets/service-automation-innovation.webp",
      alt: "Interconnected chrome lattice and spheres forming a geometric network in a dark void",
      width: 1600,
      height: 2000,
    },
  },
];
