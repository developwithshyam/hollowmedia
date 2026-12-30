import type { ServiceIconName } from "@/components/ui/ServiceIcon";

export type Service = {
  number: string;
  id: string;
  name: string;
  tagline: string;
  description: string;
  deliverables: string[];
  icon: ServiceIconName;
};

export const SERVICES: Service[] = [
  {
    number: "01",
    id: "branding",
    name: "Branding",
    tagline: "Identity systems that leave an impression.",
    description:
      "Strategy, identity and voice built as one system — so every touchpoint feels unmistakably yours.",
    deliverables: [
      "Brand strategy & positioning",
      "Logo & visual identity",
      "Brand guidelines",
      "Naming & verbal identity",
      "Art direction",
      "Brand templates & assets",
    ],
    icon: "branding",
  },
  {
    number: "02",
    id: "graphics-designing",
    name: "Graphics Designing",
    tagline: "Visuals that make every message land.",
    description:
      "Editorial, packaging and campaign design that turns every message into something worth looking at.",
    deliverables: [
      "Editorial & print design",
      "Packaging & labels",
      "Campaign visuals",
      "Illustration & iconography",
      "Decks & presentations",
      "Motion graphics",
    ],
    icon: "graphics",
  },
  {
    number: "03",
    id: "digital-marketing",
    name: "Digital Marketing",
    tagline: "Campaigns that reach the people who matter.",
    description:
      "Campaigns, content and channels planned around real audiences and measured against real outcomes.",
    deliverables: [
      "Campaign strategy",
      "Social media management",
      "Paid advertising",
      "Content & copywriting",
      "Email marketing",
      "Analytics & reporting",
    ],
    icon: "marketing",
  },
  {
    number: "04",
    id: "web-development",
    name: "Web Development",
    tagline: "Fast, expressive websites and products.",
    description:
      "Fast, accessible websites and digital products — designed to feel effortless and built to scale.",
    deliverables: [
      "UX & interface design",
      "Next.js & React development",
      "E-commerce & CMS",
      "Motion & WebGL",
      "Performance & accessibility",
      "Hosting & maintenance",
    ],
    icon: "web",
  },
  {
    number: "05",
    id: "seo-geo",
    name: "SEO & GEO",
    tagline: "Found on search engines and in AI answers.",
    description:
      "Be found on search engines and cited in AI answers, with technical rigor and content that earns its place.",
    deliverables: [
      "Technical SEO audit",
      "Keyword & intent research",
      "On-page optimization",
      "Generative engine optimization",
      "Local & international SEO",
      "Reporting & roadmaps",
    ],
    icon: "seo",
  },
  {
    number: "06",
    id: "automations",
    name: "Automations",
    tagline: "Workflows and AI that run themselves.",
    description:
      "Connect the tools you already use and let workflows, data and AI handle the repetition.",
    deliverables: [
      "Workflow automation",
      "CRM & lead pipelines",
      "AI assistants & chatbots",
      "API integrations",
      "Internal tools & dashboards",
      "Ongoing optimization",
    ],
    icon: "automation",
  },
];
