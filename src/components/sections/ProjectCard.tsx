import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/cn";

export default function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <article className={className}>
      <Link href={`/work/${project.slug}`} className="group block">
        <div
          className={cn(
            "relative overflow-hidden rounded-md bg-deep",
            project.orientation === "portrait" ? "aspect-[4/5]" : "aspect-[16/10]"
          )}
        >
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            quality={85}
            className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-void/55 via-transparent to-transparent"
            aria-hidden="true"
          />
          <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-void/40 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-pearl/70 backdrop-blur-md">
            Concept
          </span>
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.06] transition-[box-shadow] duration-500 group-hover:ring-lavender/40"
            aria-hidden="true"
          />
        </div>

        <div className="mt-5 flex items-start justify-between gap-6 md:mt-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-lavender/80 md:text-[11px]">
              {project.category}{" "}
              <span className="text-pearl/35">· Concept study</span>
            </p>
            <h3 className="display mt-2 text-[clamp(1.6rem,2.4vw,2.35rem)] uppercase leading-none tracking-[-0.02em] text-pearl">
              {project.title}
            </h3>
            <p className="mt-3 max-w-[34rem] text-[14px] leading-relaxed text-pearl/55 md:text-[15px]">
              {project.tagline}
            </p>
          </div>

          <span
            className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-pearl transition-colors duration-500 group-hover:border-lavender group-hover:bg-lavender group-hover:text-void"
            aria-hidden="true"
          >
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
