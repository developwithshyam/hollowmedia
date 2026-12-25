export type ProcessStage = {
  number: string;
  title: string;
  description: string;
};

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the problem, explore the possibilities and define the direction.",
  },
  {
    number: "02",
    title: "Conceptualize",
    description:
      "Transform ideas into strategies, concepts and creative systems.",
  },
  {
    number: "03",
    title: "Create",
    description:
      "Design, develop, produce and execute with attention to detail.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Launch, optimize and evolve the final experience.",
  },
];
