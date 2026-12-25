import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";

const TITLE = "Contact — Start a Project";
const DESCRIPTION =
  "Have an idea, a challenge or something that hasn't been done before? Tell Hollow Media about it — brand, film, digital, marketing or automation.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Hollow Media",
    title: TITLE,
    description: DESCRIPTION,
    url: "/contact",
    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hollow Media — Ideas beyond the ordinary. Abstract chrome sculpture floating in a dark violet void.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hollow Media — Ideas beyond the ordinary. Abstract chrome sculpture floating in a dark violet void.",
      },
    ],
  },
};

export default function ContactPage() {
  return <Contact standalone />;
}
