"use client";

import { useRef } from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import { PROCESS_STAGES, type ProcessStage } from "@/lib/process";

function StageBody({
  stage,
  index,
  progress,
  reduce,
}: {
  stage: ProcessStage;
  index: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
}) {
  const start = index * 0.18;
  const end = start + 0.32;
  const line = useTransform(progress, [start, end], [0, 1]);
  const lit = useTransform(progress, [start, end], [0.35, 1]);
  const dot = useTransform(progress, [start, end], [0.7, 1]);

  return (
    <>
      <m.span
        aria-hidden="true"
        style={reduce ? undefined : { scaleX: line }}
        className="absolute left-0 top-[-1px] h-px w-full origin-left bg-linear-to-r from-lavender via-soft-violet/70 to-transparent"
      />
      <m.span
        aria-hidden="true"
        style={reduce ? undefined : { scale: dot }}
        className="absolute left-0 top-[-3px] h-[5px] w-[5px] rounded-full bg-lavender shadow-[0_0_18px_2px_rgba(194,154,242,0.45)]"
      />
      <m.span
        style={reduce ? undefined : { opacity: lit }}
        className="display block text-[clamp(2.75rem,4vw,4rem)] leading-none text-lavender/80"
      >
        {stage.number}
      </m.span>
      <h3 className="display mt-5 text-[clamp(1.25rem,1.8vw,1.6rem)] uppercase text-pearl">
        {stage.title}
      </h3>
      <p className="mt-3 max-w-[17rem] text-[15px] leading-[1.75] text-pearl/65">
        {stage.description}
      </p>
    </>
  );
}

export default function Approach() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 85%"],
  });

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="relative overflow-hidden border-b border-white/[0.06] bg-void py-24 md:py-36"
    >
      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow>Our approach</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title mt-6 max-w-[14ch] text-pearl">
                Think differently. Make it real.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <Reveal delay={0.16}>
              <p className="max-w-xs border-l border-lavender/25 pl-5 text-[15px] leading-[1.75] text-pearl/65 md:text-[16px]">
                Four stages, one continuous conversation — from first question to
                final launch.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="mt-16 grid gap-x-8 gap-y-12 md:mt-24 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STAGES.map((stage, index) => (
            <Reveal
              as="li"
              key={stage.number}
              delay={index * 0.08}
              className="group relative border-t border-white/10 pt-9"
            >
              <StageBody
                stage={stage}
                index={index}
                progress={scrollYProgress}
                reduce={reduce}
              />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
