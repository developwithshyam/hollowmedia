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
  /**
   * WhatsApp — the contact form opens a chat here with the enquiry pre-filled.
   * Change the number in this one place: `number` is international format,
   * digits only (country code first); `display` is what visitors see.
   */
  whatsapp: {
    number: "919446791982",
    display: "+91 9446791982",
  },
  socials: socialCandidates.filter((social): social is SocialLink => Boolean(social.href)),
  /**
   * Primary navigation. Every entry is a dedicated page.
   */
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ],
  cta: { label: "Start a project", href: "/contact" },
  metaLine: "Design · Media · Technology",
};
