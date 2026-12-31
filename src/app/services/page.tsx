import type { Metadata } from "next";
import ActionLink from "@/components/ui/ActionLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import ServiceDetails from "@/components/sections/ServiceDetails";
import Approach from "@/components/sections/Approach";
import Faq from "@/components/sections/Faq";
import CtaBand from "@/components/sections/CtaBand";
import { SERVICES } from "@/lib/services";
import { SERVICE_FAQS } from "@/lib/faq";

const TITLE = "Services — Branding, Design, Web, Marketing & Automation";
const DESCRIPTION =
  "Six disciplines under one studio: branding, graphics designing, digital marketing, web development, SEO & GEO and automations for ambitious brands.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Hollow Media",
    title: TITLE,
    description: DESCRIPTION,
    url: "/services",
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

const MODELS = [
  {
    number: "01",
    title: "Project",
    description:
      "A defined scope with a clear outcome — strategy, design and build from brief to launch.",
  },
  {
    number: "02",
    title: "Retainer",
    description:
      "Ongoing creative, marketing and automation support, planned month by month.",
  },
  {
    number: "03",
    title: "Partner",
    description:
      "An embedded creative team that grows with your brand, product and audience.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <header className="relative overflow-hidden bg-void pb-12 pt-32 md:pb-16 md:pt-44">
        <div
          className="pointer-events-none absolute -right-40 -top-24 h-[42rem] w-[42rem] max-w-[150vw] rounded-full bg-[radial-gradient(circle,rgba(113,52,184,0.18),transparent_65%)]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -bottom-[0.18em] right-0 select-none whitespace-nowrap font-display text-[18vw] font-semibold uppercase leading-none tracking-[-0.05em] text-pearl/[0.03]"
          aria-hidden="true"
        >
          Services
        </span>

        <div className="container-x relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <Eyebrow>Services &amp; expertise</Eyebrow>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="page-title mt-6 text-pearl">
                  What we
                  <br />
                  bring into
                  <br />
                  <span className="metal-text">existence.</span>
                </h1>
              </Reveal>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <Reveal delay={0.14}>
                <p className="max-w-sm border-l border-lavender/25 pl-5 text-[15px] leading-[1.75] text-pearl/65 md:text-[16px]">
                  Six disciplines, one studio — from the first idea to the final
                  experience.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ActionLink href="/contact">Start a project</ActionLink>
                  <ActionLink href="/work" variant="ghost">
                    See the work
                  </ActionLink>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.14} className="mt-14 border-t border-white/[0.07] pt-6 md:mt-20">
            <nav aria-label="Services index">
              <ul className="flex flex-wrap gap-2">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href={`#${service.id}`}
                      className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-[12.5px] font-medium text-pearl/70 transition-colors duration-300 hover:border-lavender/40 hover:text-lavender"
                    >
                      <span className="label text-lavender/50 transition-colors duration-300 group-hover:text-lavender">
                        {service.number}
                      </span>
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
        </div>
      </header>

      <ServiceDetails />

      <section
        aria-labelledby="models-heading"
        className="relative overflow-hidden border-t border-white/[0.06] bg-void py-24 md:py-36"
      >
        <div className="container-x relative">
          <div className="flex items-end justify-between gap-6 border-b border-white/[0.08] pb-5">
            <h2
              id="models-heading"
              className="section-title max-w-[12ch] text-pearl"
            >
              Ways to work together.
            </h2>
            <span className="label hidden text-pearl/40 md:block">
              03 models
            </span>
          </div>

          <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
            {MODELS.map((model, index) => (
              <Reveal key={model.title} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-linear-to-b from-deep to-void p-6 transition-colors duration-500 hover:border-lavender/30 md:p-8">
                  <span className="display text-[2.2rem] leading-none text-lavender/40">
                    {model.number}
                  </span>
                  <h3 className="display mt-5 text-[1.4rem] uppercase text-pearl">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-pearl/65">
                    {model.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Approach />

      <Faq items={SERVICE_FAQS} />

      <CtaBand
        eyebrow="Start a project"
        title="Ready when you are."
        description="Tell us what you're building and where it needs to go. We'll help shape the next step."
        action="Start a conversation"
      />
    </>
  );
}
