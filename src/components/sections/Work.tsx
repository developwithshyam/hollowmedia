import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import ActionLink from "@/components/ui/ActionLink";
import Reveal from "@/components/motion/Reveal";
import { getProject, type Project } from "@/lib/projects";
import { cn } from "@/lib/cn";

function requireProject(slug: string): Project {
  const project = getProject(slug);
  if (!project) throw new Error(`Missing concept study: ${slug}`);
  return project;
}

/** Featured stack — the lead studies, in the order they appear on the home page. */
const FEATURED = ["nocturne", "parallax", "afterimage", "orbital", "signal-noise"];

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const landscape = project.orientation === "landscape";

  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="media-frame rounded-[1.4rem] border border-white/[0.08] bg-deep/70 p-1.5 backdrop-blur-sm transition-colors duration-500 group-hover:border-lavender/30 md:p-2.5">
        <div className="flex items-center justify-between gap-4 px-2.5 py-2 md:px-3 md:py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-pearl/15" />
            <span className="h-2 w-2 rounded-full bg-pearl/15" />
            <span className="h-2 w-2 rounded-full bg-lavender/50" />
          </div>
          <span className="truncate font-mono text-[10px] uppercase tracking-[0.08em] text-pearl/35">
            {`( /work/${project.slug} )`}
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-pearl/40 transition-colors duration-500 group-hover:text-lavender"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>

        <div
          className={cn(
            "relative overflow-hidden rounded-[1rem] bg-void",
            landscape
              ? "aspect-[16/10] md:aspect-[16/9]"
              : "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[5/4]"
          )}
        >
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 88vw, 100vw"
            quality={85}
            className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-void via-void/25 via-35% to-transparent to-70%"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 md:p-8">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-lavender/85 md:text-[11px]">
                {`( ${String(index + 1).padStart(2, "0")} — ${project.category} )`}
              </p>
              <h3 className="display mt-3 text-[clamp(1.8rem,4.4vw,4rem)] uppercase leading-[0.92] text-pearl">
                {project.title}
              </h3>
              <p className="mt-3 hidden max-w-[34rem] text-[14px] leading-relaxed text-pearl/60 md:block md:text-[15px]">
                {project.tagline}
              </p>
            </div>
            <span
              className="mb-1 hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-void/30 text-pearl backdrop-blur-md transition-colors duration-500 group-hover:border-lavender group-hover:bg-lavender group-hover:text-void md:flex"
              aria-hidden="true"
            >
              <ArrowUpRight
                className="h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </span>
          </div>

          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.06]"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}

export default function Work() {
  const projects = FEATURED.map(requireProject);

  return (
    <section id="work" className="relative bg-void pb-24 pt-20 md:pb-36 md:pt-28">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow>Featured work</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-6 text-[clamp(2.7rem,6.4vw,6rem)] uppercase text-pearl">
                Good things
                <br />
                in the <span className="metal-text">void.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <Reveal delay={0.16}>
              <p className="max-w-xs border-l border-lavender/25 pl-5 text-[15px] leading-[1.75] text-pearl/60 md:text-[16px]">
                Every project begins with a different possibility.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <ActionLink href="/work" variant="ghost" className="mt-7">
                See all work
              </ActionLink>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 flex items-start gap-3 border-t border-white/[0.07] pt-5 text-[10px] uppercase tracking-[0.22em] text-pearl/40 md:text-[11px]">
            <Info className="mt-px h-4 w-4 shrink-0 text-lavender/60" strokeWidth={1.5} aria-hidden="true" />
            <span>
              Concept studies — illustrative projects created to explore possible
              directions. Not client engagements.
            </span>
          </p>
        </Reveal>

        <div className="mt-14 space-y-14 md:mt-20 md:space-y-20">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={0.05}>
              <div
                className={cn(
                  "lg:w-[88%]",
                  index % 2 === 0 ? "lg:mr-auto" : "lg:ml-auto"
                )}
              >
                <FeaturedCard project={project} index={index} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
