import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import ActionLink from "@/components/ui/ActionLink";
import Reveal from "@/components/motion/Reveal";
import { PROJECTS, getProject, type Project } from "@/lib/projects";
import { cn } from "@/lib/cn";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Concept study not found" };
  }

  const title = `${project.title} — Concept Study`;
  const description = `${project.summary} A concept study by Hollow Media — illustrative work, not a client engagement.`;

  return {
    title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      siteName: "Hollow Media",
      locale: "en_US",
      title,
      description,
      url: `/work/${project.slug}`,
      images: [
        {
          url: project.image.src,
          width: project.image.width,
          height: project.image.height,
          alt: project.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: project.image.src,
          width: project.image.width,
          height: project.image.height,
          alt: project.image.alt,
        },
      ],
    },
  };
}

function MetaList({ project, horizontal }: { project: Project; horizontal?: boolean }) {
  return (
    <dl className={horizontal ? "grid gap-8 sm:grid-cols-3" : "space-y-6"}>
      <div>
        <dt className="text-[10px] uppercase tracking-[0.26em] text-pearl/35">
          Category
        </dt>
        <dd className="mt-2 text-[15px] text-pearl/80">{project.category}</dd>
      </div>
      <div>
        <dt className="text-[10px] uppercase tracking-[0.26em] text-pearl/35">
          Disciplines
        </dt>
        <dd className="mt-2 text-[15px] leading-relaxed text-pearl/80">
          {project.discipline.join(" · ")}
        </dd>
      </div>
      <div>
        <dt className="text-[10px] uppercase tracking-[0.26em] text-pearl/35">
          Status
        </dt>
        <dd className="mt-2 text-[15px] text-pearl/80">
          Concept study — Not a client engagement
        </dd>
      </div>
    </dl>
  );
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const index = PROJECTS.findIndex((item) => item.slug === project.slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const isPortrait = project.orientation === "portrait";

  return (
    <article className="relative overflow-hidden bg-void pb-24 pt-28 md:pb-32 md:pt-36">
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[40rem] w-[40rem] max-w-[150vw] rounded-full bg-[radial-gradient(circle,rgba(113,52,184,0.14),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-pearl/55 transition-colors duration-300 hover:text-lavender"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            All work
          </Link>
          <span className="rounded-full border border-white/15 bg-void/40 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-pearl/60">
            Concept study
          </span>
        </div>

        <header className="mt-14 md:mt-20">
          <Eyebrow>{project.category}</Eyebrow>
          <h1 className="display mt-5 break-words text-[clamp(2.7rem,8vw,7.5rem)] uppercase text-pearl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-[34rem] font-display text-[clamp(1.25rem,2.2vw,1.9rem)] leading-[1.25] tracking-[-0.01em] text-lavender">
            {project.tagline}
          </p>
        </header>

        {isPortrait ? (
          <div className="mt-14 grid items-end gap-x-8 gap-y-10 md:mt-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-deep">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  quality={85}
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.06]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-pearl/40">
                Concept study — illustrative project, not a client engagement.
              </p>
            </div>
            <aside className="lg:col-span-4 lg:col-start-9">
              <MetaList project={project} />
            </aside>
          </div>
        ) : (
          <div className="mt-14 md:mt-20">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-deep">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                preload
                fetchPriority="high"
                sizes="100vw"
                quality={85}
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.06]"
                aria-hidden="true"
              />
            </div>
            <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-pearl/40">
              Concept study — illustrative project, not a client engagement.
            </p>
            <aside className="mt-10 border-t border-white/[0.07] pt-8">
              <MetaList project={project} horizontal />
            </aside>
          </div>
        )}

        <section className="mt-20 grid gap-x-8 gap-y-8 md:mt-28 lg:grid-cols-12">
          <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-lavender/80 lg:col-span-4">
            {`( Overview )`}
          </h2>
          <div className="space-y-6 lg:col-span-7 lg:col-start-6">
            {project.overview.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p
                  className={cn(
                    "leading-[1.85] text-pearl/70",
                    i === 0 ? "text-[17px] md:text-[18px]" : "text-[16px] md:text-[17px]"
                  )}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-20 md:mt-28">
          <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-lavender/80">
            {`( Direction )`}
          </h2>
          <div className="mt-8 grid gap-x-8 gap-y-10 border-t border-white/[0.08] pt-10 md:grid-cols-3">
            {project.direction.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <span className="display block text-[2.1rem] text-lavender/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-lg font-medium tracking-[-0.01em] text-pearl">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.75] text-pearl/60">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-20 flex flex-col gap-8 rounded-2xl border border-white/[0.08] bg-linear-to-b from-deep to-void p-8 md:mt-28 md:flex-row md:items-end md:justify-between md:p-12">
          <div>
            <h2 className="display text-[clamp(2rem,4vw,3.5rem)] uppercase text-pearl">
              Have a project in mind?
            </h2>
            <p className="mt-4 max-w-[28rem] text-[16px] leading-[1.75] text-pearl/60">
              Let&rsquo;s make something that doesn&rsquo;t exist yet.
            </p>
          </div>
          <ActionLink href="/contact" className="shrink-0">
            Start a Conversation
          </ActionLink>
        </section>

        <Link
          href={`/work/${next.slug}`}
          className="group mt-14 flex items-center justify-between gap-6 border-t border-white/[0.08] pt-8"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-pearl/35">
              Next concept study
            </p>
            <p className="display mt-3 text-[clamp(1.6rem,3vw,2.6rem)] uppercase text-pearl transition-colors duration-300 group-hover:text-lavender">
              {next.title}
            </p>
          </div>
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-pearl transition-colors duration-500 group-hover:border-lavender group-hover:bg-lavender group-hover:text-void"
            aria-hidden="true"
          >
            <ArrowRight
              className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </span>
        </Link>
      </div>
    </article>
  );
}
