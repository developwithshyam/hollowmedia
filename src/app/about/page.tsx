import type { Metadata } from "next";
import ActionLink from "@/components/ui/ActionLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import About from "@/components/sections/About";
import Principles from "@/components/sections/Principles";
import ServicePreview from "@/components/sections/ServicePreview";
import CtaBand from "@/components/sections/CtaBand";

const TITLE = "About — Void to Vision";
const DESCRIPTION =
  "Hollow Media is a multidisciplinary creative and digital studio bringing together design, media, technology and innovation.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Hollow Media",
    title: TITLE,
    description: DESCRIPTION,
    url: "/about",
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

export default function AboutPage() {
  return (
    <>
      <header className="relative overflow-hidden bg-void pb-8 pt-32 md:pb-12 md:pt-44">
        <div
          className="pointer-events-none absolute -left-40 top-0 h-[40rem] w-[40rem] max-w-[150vw] rounded-full bg-[radial-gradient(circle,rgba(113,52,184,0.16),transparent_65%)]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -bottom-[0.18em] right-0 select-none whitespace-nowrap font-display text-[20vw] font-semibold uppercase leading-none tracking-[-0.05em] text-pearl/[0.03]"
          aria-hidden="true"
        >
          About
        </span>

        <div className="container-x relative">
          <Reveal>
            <Eyebrow>About Hollow</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="page-title mt-6 text-pearl">
              Void to <span className="metal-text">vision.</span>
            </h1>
          </Reveal>

          <div className="mt-10 grid gap-x-8 gap-y-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <Reveal delay={0.14}>
                <p className="max-w-[36rem] font-display text-[clamp(1.25rem,2.1vw,1.85rem)] leading-[1.35] tracking-[-0.01em] text-pearl">
                  Strategy, craft and technology under one roof — building
                  brands, products and experiences that feel inevitable.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal delay={0.2}>
                <p className="max-w-[24rem] text-[15px] leading-[1.8] text-pearl/60 md:text-[16px]">
                  Independent, remote-native, and built on one belief: nothing
                  starts until someone asks a better question.
                </p>
              </Reveal>
              <Reveal delay={0.26}>
                <div className="mt-7 flex flex-wrap gap-3">
                  <ActionLink href="/contact">Start a project</ActionLink>
                  <ActionLink href="/services" variant="ghost">
                    Explore services
                  </ActionLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </header>

      <About />

      <Principles />

      <ServicePreview />

      <CtaBand
        eyebrow="Start something"
        title="Let's build what's next."
        description="Have an idea, a challenge or something that hasn't been done before? Let's make it happen."
        action="Start a conversation"
      />
    </>
  );
}
