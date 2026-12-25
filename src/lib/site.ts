function clean(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export type SocialLink = { label: string; href: string };

const socialCandidates: Array<{ label: string; href: string | undefined }> = [
  { label: "Instagram", href: clean(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM) },
  { label: "LinkedIn", href: clean(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN) },
  { label: "Behance", href: clean(process.env.NEXT_PUBLIC_SOCIAL_BEHANCE) },
  { label: "Dribbble", href: clean(process.env.NEXT_PUBLIC_SOCIAL_DRIBBBLE) },
  { label: "X", href: clean(process.env.NEXT_PUBLIC_SOCIAL_X) },
];

export const site = {
  name: "Hollow Media",
  tagline: "Ideas beyond the ordinary.",
  title: "Hollow Media — Independent Creative & Digital Studio",
  description:
    "Hollow Media is a multidisciplinary creative and digital studio specializing in branding, design, video production, photography, web development, marketing and automation.",
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/+$/, ""),
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  socials: socialCandidates.filter((social): social is SocialLink => Boolean(social.href)),
  /**
   * Primary navigation. Hash links point at sections of the home page; routes
   * without a hash are dedicated pages (`/work`, `/contact`).
   */
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ],
  cta: { label: "Start a project", href: "/contact" },
  metaLine: "Design · Media · Technology",
};
