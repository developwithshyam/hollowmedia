"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type Ref,
} from "react";
import { m, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import ActionLink from "@/components/ui/ActionLink";
import Reveal from "@/components/motion/Reveal";
import ProjectCard from "@/components/sections/ProjectCard";
import { PROJECTS, type Project } from "@/lib/projects";

const TOTAL = PROJECTS.length;

/**
 * The stack geometry below is fitted to the reference deck:
 * - the front card sits centred (scale 1); each card behind shrinks by a
 *   geometric falloff and peeks `peek` px higher;
 * - as scroll advances one step, the front card drops out of the stage on a
 *   power ease-in while every other card advances one depth continuously.
 */
const MAX_DEPTH = 5;
const SCALE_FLOOR = 0.179;
const SCALE_FALLOFF = 0.855;
const EXIT_EASE = 2.6;

function cardTags(project: Project) {
  const category = project.category.toLowerCase();
  return [
    project.category,
    ...project.discipline.filter(
      (item) => !category.includes(item.toLowerCase())
    ),
  ].slice(0, 3);
}

function WorkHeading() {
  return (
    <div className="container-x">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Reveal>
            <Eyebrow>Featured work</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="work-heading" className="section-title mt-6 text-pearl">
              Good things
              <br />
              in the <span className="metal-text">void.</span>
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-4 lg:pb-2">
          <Reveal delay={0.16}>
            <p className="max-w-xs border-l border-lavender/25 pl-5 text-[15px] leading-[1.75] text-pearl/65 md:text-[16px]">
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
    </div>
  );
}

function DeckCard({
  project,
  index,
  active,
  cardRef,
}: {
  project: Project;
  index: number;
  active: boolean;
  cardRef: Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={cardRef}
      className="work-card"
      style={{ zIndex: TOTAL - index }}
      aria-hidden={active ? undefined : true}
    >
      <Link
        href={`/work/${project.slug}`}
        tabIndex={active ? 0 : -1}
        className="group relative block h-full w-full overflow-hidden rounded-[1.25rem] bg-deep shadow-[0_48px_120px_-42px_rgba(0,0,0,0.95)] outline-none focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2 focus-visible:ring-offset-void"
      >
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 768px) 1240px, 92vw"
          quality={85}
          priority={index === 0}
          className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(8,6,13,0.86)_0%,rgba(8,6,13,0.38)_42%,rgba(8,6,13,0.04)_72%,transparent_100%)]"
          aria-hidden="true"
        />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-8 lg:p-10">
          <div className="min-w-0">
            <h3 className="display text-[clamp(1.55rem,3.7vw,3.7rem)] uppercase leading-[0.92] text-pearl">
              {project.title}
            </h3>
            <ul
              className="mt-3.5 flex flex-wrap gap-1.5 md:mt-5 md:gap-2"
              aria-label="Disciplines"
            >
              {cardTags(project).map((tag) => (
                <li
                  key={tag}
                  className="label rounded-full border border-white/15 bg-void/70 px-2.5 py-1 text-[9px] text-pearl/80 md:px-3 md:text-[10px]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          <span
            className="mb-1 hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-void/60 text-pearl transition-colors duration-500 group-hover:border-lavender group-hover:bg-lavender group-hover:text-void sm:flex"
            aria-hidden="true"
          >
            <ArrowUpRight
              className="h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </span>
        </div>

        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.08]"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}

export default function Work() {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Card geometry is measured on mount/resize only — reading offsetHeight in
  // the scroll handler would force a layout after every frame's style writes.
  const metrics = useRef({ cardH: 0, peek: 0, exitDist: 0 });
  const lastPointer = useRef(-1);
  const measure = useCallback(() => {
    const first = cardRefs.current[0];
    if (!first) return;
    const cardH = first.offsetHeight;
    const vh = window.innerHeight;
    const peek = Math.min(18, Math.max(10, vh * 0.02));
    metrics.current = {
      cardH,
      peek,
      exitDist: Math.max(2 * cardH - peek, vh),
    };
  }, []);

  const sync = useCallback((progress: number) => {
    const cards = cardRefs.current;
    if (!cards[0]) return;
    if (!metrics.current.cardH) measure();
    const { cardH, peek, exitDist } = metrics.current;
    if (!cardH) return;
    const p = Math.max(0, Math.min(1, progress)) * (TOTAL - 1);
    const nextActive = Math.round(p);

    for (let i = 0; i < cards.length; i += 1) {
      const el = cards[i];
      if (!el) continue;

      const d = i - p;
      let y: number;
      let s: number;
      let o: number;
      let hidden = false;

      if (d >= 0) {
        const depth = Math.min(d, MAX_DEPTH);
        s = SCALE_FLOOR + (1 - SCALE_FLOOR) * Math.pow(SCALE_FALLOFF, depth);
        y = -(cardH / 2) * (1 - s) - peek * depth;
        hidden = d > MAX_DEPTH;
        o = hidden ? 0 : 1;
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
      } else {
        const t = Math.min(-d, 1);
        s = 1;
        y = exitDist * Math.pow(t, EXIT_EASE);
        o = t >= 1 ? 0 : 1;
        hidden = t >= 1;
        if (!hidden) {
          el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
        }
      }

      el.style.opacity = String(o);
      el.style.visibility = hidden ? "hidden" : "visible";
    }

    if (lastPointer.current !== nextActive) {
      lastPointer.current = nextActive;
      for (let i = 0; i < cards.length; i += 1) {
        const el = cards[i];
        if (el) el.style.pointerEvents = i === nextActive ? "auto" : "none";
      }
    }

    setActive((prev) => (prev === nextActive ? prev : nextActive));
  }, [measure]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (reduced) return;
    sync(value);
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduced) return;
    measure();
    sync(scrollYProgress.get());
    const onResize = () => {
      measure();
      sync(scrollYProgress.get());
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
    };
  }, [reduced, scrollYProgress, sync, measure]);

  if (reduced) {
    return (
      <section
        id="work"
        aria-labelledby="work-heading"
        className="relative bg-void pb-24 pt-20 md:pb-36 md:pt-28"
      >
        <WorkHeading />
        <div className="container-x mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 3) * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative bg-void pb-12 pt-20 md:pb-16 md:pt-28"
    >
      <WorkHeading />

      <div
        ref={trackRef}
        className="work-track relative mt-10 w-full md:mt-14"
        style={{ "--work-count": TOTAL } as CSSProperties}
      >
        <div className="work-stage sticky top-0 isolate grid w-full place-items-center overflow-hidden">
          {PROJECTS.map((project, index) => (
            <DeckCard
              key={project.slug}
              project={project}
              index={index}
              active={active === index}
              cardRef={(node) => {
                cardRefs.current[index] = node;
              }}
            />
          ))}

          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2.5 md:bottom-6">
            <div className="relative h-px w-28 overflow-hidden bg-white/15 md:w-36">
              <m.div
                style={{ scaleX: scrollYProgress }}
                className="absolute inset-0 origin-left bg-lavender"
                aria-hidden="true"
              />
            </div>
            <span className="label text-pearl/55">
              {`${String(active + 1).padStart(2, "0")} / ${String(TOTAL).padStart(2, "0")}`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
