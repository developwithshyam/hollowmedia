import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import ActionLink from "@/components/ui/ActionLink";
import Reveal from "@/components/motion/Reveal";
import ProjectCard from "@/components/sections/ProjectCard";
import { PROJECTS } from "@/lib/projects";

const TITLE = "Work — Concept Studies";
const DESCRIPTION =
  "Selected concept studies from Hollow Media — illustrative brand, digital, film and technology directions exploring what could exist next.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Hollow Media",
    title: TITLE,
    description: DESCRIPTION,
    url: "/work",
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

export default function WorkPage() {
  return (
    <div className="relative overflow-hidden bg-void pb-24 pt-32 md:pb-36 md:pt-44">
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[42rem] w-[42rem] max-w-[150vw] rounded-full bg-[radial-gradient(circle,rgba(113,52,184,0.16),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow>Selected work</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="display mt-6 text-[clamp(2.9rem,9vw,8.2rem)] uppercase leading-[0.9] tracking-[-0.035em] text-pearl">
                Ideas made
                <br />
                <span className="metal-text">real.</span>
              </h1>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <Reveal delay={0.14}>
              <p className="max-w-xs border-l border-lavender/25 pl-5 text-[15px] leading-[1.75] text-pearl/60 md:text-[16px]">
                Every project begins with a different possibility.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 flex items-start gap-3 border-t border-white/[0.07] pt-5 text-[10px] uppercase tracking-[0.22em] text-pearl/40 md:text-[11px]">
            <Info className="mt-px h-4 w-4 shrink-0 text-lavender/60" strokeWidth={1.5} aria-hidden="true" />
            <span>
              Concept studies — illustrative projects created to explore possible
              directions. Not client engagements, and no real clients or results
              are implied.
            </span>
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-16 md:mt-20 md:grid-cols-2 lg:gap-x-10">
          {PROJECTS.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={index % 2 === 0 ? 0 : 0.08}
              className={index % 2 === 1 ? "md:mt-24" : undefined}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <section aria-labelledby="work-index" className="mt-24 md:mt-32">
          <div className="flex items-end justify-between gap-6 border-b border-white/[0.08] pb-5">
            <h2
              id="work-index"
              className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-lavender/80"
            >
              {`( Index )`}
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-pearl/30">
              {`${String(PROJECTS.length).padStart(2, "0")} concept studies`}
            </span>
          </div>
          <ol>
            {PROJECTS.map((project, index) => (
              <li key={project.slug} className="border-b border-white/[0.07]">
                <Link
                  href={`/work/${project.slug}`}
                  className="group grid grid-cols-[2rem_1fr_auto] items-center gap-4 py-5 md:grid-cols-[3rem_1.3fr_0.9fr_1.4fr_1.5rem] md:gap-6 md:py-6"
                >
                  <span className="font-mono text-[11px] text-lavender/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="display text-[clamp(1.35rem,2.6vw,2.2rem)] uppercase leading-none text-pearl transition-colors duration-300 group-hover:text-lavender">
                    {project.title}
                  </span>
                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.08em] text-pearl/40 md:block">
                    {project.category}
                  </span>
                  <span className="hidden truncate text-[13px] text-pearl/50 md:block">
                    {project.discipline.join(" · ")}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-pearl/40 transition-colors duration-300 group-hover:text-lavender"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20 flex flex-col gap-8 rounded-2xl border border-white/[0.08] bg-linear-to-b from-deep to-void p-8 md:mt-28 md:flex-row md:items-end md:justify-between md:p-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-lavender/80">
              ( Next )
            </p>
            <h2 className="display mt-4 text-[clamp(2rem,4vw,3.5rem)] uppercase text-pearl">
              Your project here?
            </h2>
            <p className="mt-4 max-w-[28rem] text-[16px] leading-[1.75] text-pearl/60">
              Let&rsquo;s make something that doesn&rsquo;t exist yet.
            </p>
          </div>
          <ActionLink href="/contact" className="shrink-0">
            Start a Conversation
          </ActionLink>
        </section>
      </div>
    </div>
  );
}
