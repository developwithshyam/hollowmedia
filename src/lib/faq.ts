export type FaqItem = {
  question: string;
  answer: string;
};

/** Questions we hear before a project starts — answered plainly. */
export const SERVICE_FAQS: FaqItem[] = [
  {
    question: "How does a project start?",
    answer:
      "With a short conversation about the problem, the audience and the ambition. From there we scope a focused first phase and a clear path forward.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Timelines depend on scope — a focused identity or landing page can take a few weeks, a full brand and digital build a few months. We agree on milestones before we start.",
  },
  {
    question: "Do you work with existing brands?",
    answer:
      "Yes. We can evolve what you already have, refresh a single touchpoint, or rebuild the system from the ground up.",
  },
  {
    question: "Can you handle strategy and execution?",
    answer:
      "Both. Strategy, design, development, content and automation sit in the same studio, so nothing gets lost between hand-offs.",
  },
  {
    question: "How do you price work?",
    answer:
      "Fixed-scope proposals per project, or ongoing monthly retainers for marketing and automation support. You always know what is included.",
  },
  {
    question: "Do you work remotely?",
    answer:
      "We are a remote-native studio collaborating across time zones, languages and disciplines — wherever the idea lives, we can meet it there.",
  },
];
