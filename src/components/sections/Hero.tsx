"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { EASE_OUT_EXPO, EASE_SOFT } from "@/lib/motion";
import { buttonClass } from "@/components/ui/buttonStyles";
import Eyebrow from "@/components/ui/Eyebrow";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import { site } from "@/lib/site";

const HEADLINE = [
  { text: "WE CREATE", metal: false },
  { text: "WHAT DOESN'T", metal: false },
  { text: "EXIST YET.", metal: true },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_SOFT } },
};

export default function Hero({ art }: { art: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-void"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <m.div
          className="absolute inset-x-0 -bottom-[7%] -top-[7%]"
          style={reduce ? undefined : { y: artY, scale: artScale }}
        >
          <m.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease: EASE_OUT_EXPO }}
          >
            {art}
          </m.div>
        </m.div>
        {/* Atmospheric light behind the type */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_18%_8%,rgba(113,52,184,0.18),transparent_70%)]" />
        <div className="absolute inset-0 bg-linear-to-t from-void from-8% via-void/70 via-42% to-transparent to-84% md:bg-linear-to-r md:from-void md:from-0% md:via-void/85 md:via-36% md:to-transparent md:to-66%" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-void to-transparent" />
      </div>

      <m.div
        className="relative flex flex-1 flex-col"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="container-x flex flex-1 flex-col justify-end pb-8 pt-32 md:pb-10 md:pt-40 lg:justify-center lg:pb-16 lg:pt-28">
          <m.div
            initial={reduce ? false : "hidden"}
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.1, delayChildren: 0.35 } },
            }}
            className="max-w-[48rem] lg:max-w-[min(58rem,74%)]"
          >
            <m.div variants={fadeUp}>
              <Eyebrow>Independent creative studio</Eyebrow>
            </m.div>

            <h1
              className="display mt-6 text-[clamp(2.6rem,9vw,8.5rem)] uppercase leading-[0.9] tracking-[-0.035em] text-pearl"
              aria-label="We create what doesn't exist yet."
            >
              {HEADLINE.map((line) => (
                <span
                  key={line.text}
                  className="-mb-[0.1em] block overflow-hidden pb-[0.1em]"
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
              className="mt-7 max-w-[34rem] text-[15px] leading-[1.75] text-pearl/65 md:text-[17px]"
            >
              An independent creative and digital studio shaping identities,
              experiences and technology for brands ready to think beyond the
              ordinary.
            </m.p>

            <m.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#work" className={buttonClass("primary")}>
                <span>Explore Our Work</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
              <a href="#contact" className={buttonClass("ghost")}>
                <span>Start a Project</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </m.div>
          </m.div>
        </div>

        <m.div
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={{
            hidden: { opacity: 0, y: 12 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.9, delay: 1.1, ease: EASE_SOFT },
            },
          }}
          className="container-x"
        >
          <div className="flex items-center justify-between gap-6 border-t border-white/[0.08] py-5 md:py-6">
            <ScrollIndicator className="hidden sm:flex" />
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-pearl/40 md:text-[11px]">
              {`( ${site.metaLine} )`}
            </p>
          </div>
        </m.div>
      </m.div>
    </section>
  );
}
