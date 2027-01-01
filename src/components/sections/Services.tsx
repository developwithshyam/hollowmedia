"use client";

import { Fragment, useRef } from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import Eyebrow from "@/components/ui/Eyebrow";
import ServiceIcon from "@/components/ui/ServiceIcon";
import { SERVICES } from "@/lib/services";
import { EASE_OUT_EXPO, EASE_SOFT } from "@/lib/motion";

const HEADING_WORDS = ["What", "we", "bring", "into", "existence."];

const headerStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const wordStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.05 } },
};

const wordMask: Variants = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 0.95, ease: EASE_OUT_EXPO } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_SOFT } },
};

const gridStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.075, delayChildren: 0.12 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 46, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: EASE_OUT_EXPO,
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

const iconVariants: Variants = {
  hidden: { opacity: 0, scale: 0.45, rotate: -18 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 320, damping: 18, mass: 0.7 },
  },
};

const riseIn: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE_SOFT } },
};

/**
 * Section 03 — services at a glance: six compact cards, all visible within a
 * single viewport on desktop. Each card pairs a neon icon (a glowing glyph in
 * a dark tile with a light sweep around its border) with a number, name and
 * one-line tagline; hover lifts the border, name and underline glow.
 *
 * Animation: on entering the viewport the heading words rise through a mask,
 * the description fades up, then the cards arrive in a wave (rise, scale from
 * 0.96, blur out) with each neon icon springing in and the text following.
 * Scroll progress drives parallax on the background glows (slow, opposite
 * directions), the header and the card grid, so the section gains depth as it
 * passes through the viewport. All motion is disabled for reduced-motion.
 */
export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const auroraY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const bloomY = useTransform(scrollYProgress, [0, 1], ["24%", "-24%"]);
  const headY = useTransform(scrollYProgress, [0, 1], ["18px", "-18px"]);
  const gridY = useTransform(scrollYProgress, [0, 1], ["40px", "-40px"]);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-void py-12 sm:py-16 md:py-24 lg:flex lg:min-h-[100svh] lg:items-center lg:py-16"
    >
      <m.div
        aria-hidden="true"
        style={reduce ? undefined : { y: auroraY }}
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE_SOFT }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(113,52,184,0.22),transparent_70%)]"
      />
      <m.div
        aria-hidden="true"
        style={reduce ? undefined : { y: bloomY }}
        className="pointer-events-none absolute -right-40 top-1/3 h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(closest-side,rgba(150,86,216,0.11)_0%,rgba(113,52,184,0.05)_40%,transparent_74%)]"
      />

      <div className="container-x relative w-full">
        <m.div style={reduce ? undefined : { y: headY }}>
          <m.div
            variants={headerStagger}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <m.div variants={fadeUp}>
                <Eyebrow>Services &amp; expertise</Eyebrow>
              </m.div>
              <m.h2
                id="services-heading"
                variants={wordStagger}
                className="section-title mt-4 max-w-[16ch] text-pearl md:mt-5"
              >
                <span className="sr-only">What we bring into existence.</span>
                <span aria-hidden="true">
                  {HEADING_WORDS.map((word, index) => (
                    <Fragment key={word}>
                      <span className="-mb-[0.09em] inline-block overflow-hidden pb-[0.09em] align-bottom">
                        <m.span
                          className="inline-block will-change-transform"
                          variants={wordMask}
                        >
                          {word}
                        </m.span>
                      </span>
                      {index < HEADING_WORDS.length - 1 ? " " : null}
                    </Fragment>
                  ))}
                </span>
              </m.h2>
            </div>
            <m.div variants={fadeUp} className="lg:pb-2">
              <p className="max-w-sm border-l border-lavender/25 pl-5 text-[15px] leading-[1.7] text-pearl/65 md:text-[16px]">
                Six disciplines, one studio — from the first idea to the final
                experience.
              </p>
            </m.div>
          </m.div>
        </m.div>

        <m.div style={reduce ? undefined : { y: gridY }}>
          <m.div
            variants={gridStagger}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-3 md:mt-12 md:gap-4 lg:mt-10 lg:grid-cols-3"
          >
            {SERVICES.map((service, index) => (
              <m.article
                key={service.id}
                id={service.id}
                variants={cardVariants}
                className="service-card group relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl border border-white/[0.08] bg-linear-to-b from-white/[0.035] to-white/[0.012] p-4 transition-colors duration-500 hover:border-lavender/35 sm:gap-4 sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <m.span variants={iconVariants} className="inline-flex">
                    <ServiceIcon
                      name={service.icon}
                      delay={index * 0.4}
                      className="h-10 w-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 sm:h-12 sm:w-12 md:h-14 md:w-14"
                    />
                  </m.span>
                  <m.span variants={riseIn} className="label text-pearl/35">
                    {service.number}
                  </m.span>
                </div>

                <div>
                  <m.h3
                    variants={riseIn}
                    className="display text-[0.98rem] uppercase leading-[1.05] text-pearl transition-colors duration-500 group-hover:text-lavender sm:text-[1.2rem] md:text-[1.5rem]"
                  >
                    {service.name}
                  </m.h3>
                  <m.p
                    variants={riseIn}
                    className="mt-1.5 text-[11.5px] leading-[1.5] text-pearl/60 sm:mt-2 sm:text-[13px] md:text-[14px]"
                  >
                    {service.tagline}
                  </m.p>
                </div>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-lavender/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </m.article>
            ))}
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
