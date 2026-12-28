"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EASE_OUT_EXPO, EASE_SOFT } from "@/lib/motion";
import { buttonClass } from "@/components/ui/buttonStyles";
import HeroScene from "@/components/art/HeroScene";
import { site } from "@/lib/site";

const HEADLINE = [
  { text: "WHERE NOTHING", metal: false },
  { text: "MEETS", metal: false },
  { text: "EVERYTHING.", metal: true },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_SOFT } },
};

/** Visitor's local time, rendered client-side only to avoid hydration drift. */
function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date());
    const tick = () => setTime(format());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="tabular-nums">{time ?? "--:-- --"}</span>;
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-9%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative bg-void px-2 pt-2 md:px-3 md:pt-3"
    >
      <div className="relative isolate flex min-h-[calc(100svh-0.5rem)] flex-col overflow-hidden rounded-[1.5rem] bg-deep md:min-h-[calc(100svh-0.75rem)] md:rounded-[2rem]">
        {/* Flowing liquid backdrop */}
        <m.div
          className="absolute inset-0 -z-10"
          style={reduce ? undefined : { y: sceneY, scale: sceneScale }}
        >
          <HeroScene />
        </m.div>

        {/* Scrims that keep the centred type readable over the flow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_58%_46%_at_50%_53%,rgba(8,6,13,0.6)_0%,rgba(8,6,13,0.34)_46%,transparent_74%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-void/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-linear-to-t from-void/90 via-void/40 to-transparent"
        />

        <m.div
          className="relative flex flex-1 flex-col"
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        >
          <div className="container-x flex flex-1 flex-col items-center justify-center pb-10 pt-28 text-center md:pb-14 md:pt-36">
            <m.div
              initial={reduce ? false : "hidden"}
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1, delayChildren: 0.45 } },
              }}
              className="flex w-full flex-col items-center"
            >
              <h1
                className="display mt-6 text-[clamp(2.45rem,6.2vw,5.6rem)] uppercase leading-[0.92] tracking-[-0.035em] text-pearl"
                aria-label="Where nothing meets everything."
              >
                {HEADLINE.map((line) => (
                  <span
                    key={line.text}
                    className="-mb-[0.08em] block overflow-hidden pb-[0.08em]"
                    aria-hidden="true"
                  >
                    <m.span
                      className={[
                        "block will-change-transform",
                        line.metal ? "metal-text" : "",
                      ].join(" ")}
                      variants={{
                        hidden: { y: "108%" },
                        show: {
                          y: "0%",
                          transition: { duration: 1.05, ease: EASE_OUT_EXPO },
                        },
                      }}
                    >
                      {line.text}
                    </m.span>
                  </span>
                ))}
              </h1>

              <m.p
                variants={fadeUp}
                className="mt-6 max-w-[30rem] text-[15px] leading-[1.7] text-pearl/65 md:mt-7 md:text-[17px]"
              >
                An independent creative studio turning limitless imagination
                into meaningful experiences.
              </m.p>

              <m.div
                variants={fadeUp}
                className="mt-9 flex flex-wrap items-center justify-center gap-3"
              >
                <a href="#work" className={buttonClass("primary")}>
                  <span>Explore our work</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
                <a href="#contact" className={buttonClass("ghost")}>
                  <span>Start a project</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </m.div>
            </m.div>
          </div>

          {/* Bottom bar: local time · scroll cue · studio meta */}
          <m.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.15, ease: EASE_SOFT }}
            className="container-x"
          >
            <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] py-5 md:py-6">
              <span className="label text-pearl/55">
                <LocalTime />
              </span>
              <a
                href="#intro"
                className="group hidden items-center gap-2 text-pearl/55 transition-colors duration-300 hover:text-lavender sm:inline-flex"
              >
                <span className="label">Scroll to explore</span>
                <ArrowDown
                  className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
              <span className="label text-pearl/55">{site.metaLine}</span>
            </div>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
