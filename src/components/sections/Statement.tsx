"use client";

import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { EASE_OUT_EXPO, EASE_SOFT } from "@/lib/motion";

const LINES = [
  { text: "MAKE ROOM", accent: false },
  { text: "FOR THE", accent: false },
  { text: "UNIMAGINED.", accent: true },
];

export default function Statement() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section
      ref={sectionRef}
      id="statement"
      className="relative isolate flex min-h-[82svh] items-center overflow-hidden bg-void md:min-h-[96svh]"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <m.div
          className="absolute inset-x-0 -bottom-[10%] -top-[10%]"
          style={reduce ? undefined : { y }}
        >
          <Image
            src="/assets/metallic-loop-structure.webp"
            alt="Interlocked polished chrome loops floating in a dark aubergine void"
            fill
            sizes="100vw"
            quality={85}
            className="scale-[1.04] object-cover object-[76%_50%] md:object-[60%_50%]"
          />
        </m.div>
        <div className="absolute inset-0 bg-void/40" />
        <div className="absolute inset-0 bg-linear-to-t from-void via-void/25 to-void/75 md:bg-linear-to-r md:from-void md:via-void/55 md:to-transparent" />
      </div>

      <div className="container-x relative w-full py-28 md:py-36">
        <m.div
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="max-w-[52rem]"
        >
          <m.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_SOFT } },
            }}
          >
            <span className="eyebrow">The core belief</span>
          </m.div>

          <h2
            className="display mt-7 text-[clamp(2.9rem,7.6vw,7.5rem)] uppercase text-pearl"
            aria-label="Make room for the unimagined."
          >
            {LINES.map((line) => (
              <span
                key={line.text}
                className="-mb-[0.08em] block overflow-hidden pb-[0.08em]"
                aria-hidden="true"
              >
                <m.span
                  className={[
                    "block will-change-transform",
                    line.accent ? "text-lavender" : "",
                  ].join(" ")}
                  variants={{
                    hidden: { y: "106%" },
                    show: {
                      y: "0%",
                      transition: { duration: 1.1, ease: EASE_OUT_EXPO },
                    },
                  }}
                >
                  {line.text}
                </m.span>
              </span>
            ))}
          </h2>

          <m.div
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_SOFT } },
            }}
            className="mt-10 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-pearl/30" aria-hidden="true" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-pearl/55 md:text-[11px]">
              Hollow Media
            </span>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
