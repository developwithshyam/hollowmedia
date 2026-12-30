"use client";

import {
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Asterisk } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import { PRINCIPLES } from "@/lib/principles";
import { EASE_SOFT } from "@/lib/motion";
import { cn } from "@/lib/cn";

const COLS = 3;
const ROWS = PRINCIPLES.length / COLS;

/**
 * Scroll timeline for the build, as fractions of the pinned track. Each brick
 * falls during its own window, then bounces once and settles. After BUILT_AT
 * the whole wall is in place and draggable until the section unpins.
 */
const FALL_START = 0.03;
const FALL_STAGGER = 0.068;
const FALL_DURATION = 0.13;
const BOUNCE_LEN = 0.014;
const SETTLE_LEN = 0.024;
const BUILT_AT =
  FALL_START +
  (PRINCIPLES.length - 1) * FALL_STAGGER +
  FALL_DURATION +
  BOUNCE_LEN +
  SETTLE_LEN +
  0.008;

/** Gravity: distance grows with t², then eases out at the top of the bounce. */
const easeInQuad = (t: number) => t * t;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function subscribeFinePointer(onChange: () => void) {
  const query = window.matchMedia("(pointer: fine)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getFinePointer() {
  return window.matchMedia("(pointer: fine)").matches;
}

function getFinePointerServer() {
  return false;
}

function Brick({
  text,
  index,
  order,
  progress,
  reduce,
  canDrag,
  built,
  constraintsRef,
}: {
  text: string;
  index: number;
  order: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
  canDrag: boolean;
  built: boolean;
  constraintsRef: RefObject<HTMLElement | null>;
}) {
  const start = FALL_START + order * FALL_STAGGER;
  const land = start + FALL_DURATION;
  const bounce = land + BOUNCE_LEN;
  const settle = bounce + SETTLE_LEN;

  // Alternating entry tilt so the bricks don't fall as a rigid block.
  const tilt = (order % 2 === 0 ? 1 : -1) * (4.5 + (order % 3) * 1.5);

  const y = useTransform(
    progress,
    [start, land, bounce, settle],
    ["-680%", "0%", "-9%", "0%"],
    { ease: [easeInQuad, easeOutCubic, easeInQuad] }
  );
  const rotate = useTransform(progress, [start, land], [tilt, 0], {
    ease: easeInQuad,
  });

  const interactive = canDrag && built;

  return (
    <m.div
      style={reduce ? undefined : { y, rotate }}
      className="principles-brick h-full will-change-transform"
    >
      <m.div
        drag={interactive}
        dragConstraints={constraintsRef}
        dragElastic={0.16}
        dragMomentum={false}
        dragSnapToOrigin
        dragTransition={{ bounceStiffness: 520, bounceDamping: 34 }}
        whileHover={interactive ? { scale: 1.02 } : undefined}
        whileDrag={interactive ? { scale: 1.05, rotate: tilt * 0.7, zIndex: 30 } : undefined}
        className={cn(
          "h-full select-none",
          interactive && "cursor-grab active:cursor-grabbing"
        )}
        style={canDrag ? { touchAction: "none" } : undefined}
      >
        <figure className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.1rem] border border-white/10 bg-linear-to-b from-aubergine/95 to-deep p-2.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] transition-colors duration-500 hover:border-lavender/40 sm:rounded-[1.25rem] sm:p-4 md:p-5">
          <div className="flex items-start justify-between gap-2">
            <Asterisk
              className="h-3.5 w-3.5 text-lavender/70 sm:h-4 sm:w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="label text-[9px] text-pearl/40 sm:text-[10px]">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <blockquote className="mt-2 font-display text-[0.78rem] leading-[1.25] tracking-[-0.01em] text-pearl sm:mt-3 sm:text-[0.95rem] sm:leading-[1.3] md:text-[1.12rem] md:leading-[1.35]">
            {text}
          </blockquote>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-lavender/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </figure>
      </m.div>
    </m.div>
  );
}

/**
 * Section 04 — principles as a wall that builds itself. The section pins for
 * 2.2 viewport heights; as you scroll, the nine blocks fall one by one — bottom
 * row first, so the wall rises from the ground — each accelerating like
 * gravity, bouncing once and settling into its slot. Once the wall is built
 * every block can be dragged anywhere within the stage and, on release, springs
 * straight back to its exact place: the principles don't move.
 *
 * Scroll progress drives every transform directly (no re-renders). Drag is
 * enabled only on fine pointers and only once the wall is complete; with
 * reduced motion the section unpins and shows the flat wall.
 */
export default function Principles() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointer,
    getFinePointerServer
  );
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const [built, setBuilt] = useState(
    () => scrollYProgress.get() >= BUILT_AT
  );

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = value >= BUILT_AT;
    setBuilt((prev) => (prev === next ? prev : next));
  });

  const lineScale = useTransform(
    scrollYProgress,
    [FALL_START, BUILT_AT],
    [0.12, 1],
    { ease: easeOutCubic }
  );
  const lineOpacity = useTransform(
    scrollYProgress,
    [FALL_START, FALL_START + 0.08],
    [0, 1]
  );

  const canDrag = finePointer && !reduce;

  return (
    <section
      ref={trackRef}
      id="principles"
      aria-labelledby="principles-heading"
      className="principles-track relative h-[320svh] border-y border-white/[0.06] bg-deep"
    >
      <div
        ref={stageRef}
        className="principles-stage sticky top-0 flex h-[100svh] w-full flex-col overflow-hidden bg-linear-to-b from-deep via-aubergine to-deep"
      >
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[38rem] w-[72rem] max-w-[170vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(113,52,184,0.24)_0%,transparent_65%)]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -bottom-[0.2em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[20vw] font-semibold uppercase leading-none tracking-[-0.05em] text-pearl/[0.03]"
          aria-hidden="true"
        >
          Principles
        </span>

        <div className="container-x relative flex h-full w-full flex-col justify-center py-10 md:py-12">
          <div className="flex flex-col items-center text-center">
            <Reveal>
              <Eyebrow>How we think</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="principles-heading"
                className="section-title mt-3 text-pearl"
              >
                Built on principles.*
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-2 font-display text-[clamp(1rem,1.6vw,1.35rem)] tracking-[-0.01em] text-lavender/90">
                *Not on templates.
              </p>
            </Reveal>
          </div>

          <div className="relative mx-auto mt-5 grid h-[min(58svh,32rem)] w-full max-w-[62rem] grid-cols-3 grid-rows-3 gap-2 sm:mt-7 sm:gap-3 md:mt-8 md:gap-4">
            {PRINCIPLES.map((text, index) => {
              const row = Math.floor(index / COLS);
              const col = index % COLS;
              // Bottom row lands first, so the wall is built from the ground up.
              const order = (ROWS - 1 - row) * COLS + col;

              return (
                <Brick
                  key={text}
                  text={text}
                  index={index}
                  order={order}
                  progress={scrollYProgress}
                  reduce={reduce}
                  canDrag={canDrag}
                  built={built}
                  constraintsRef={stageRef}
                />
              );
            })}
          </div>

          <div className="relative mx-auto mt-3 flex w-full max-w-[62rem] flex-col items-center gap-2 sm:mt-4">
            <m.span
              aria-hidden="true"
              style={reduce ? undefined : { scaleX: lineScale, opacity: lineOpacity }}
              className="principles-foundation h-px w-full origin-center bg-linear-to-r from-transparent via-lavender/45 to-transparent"
            />
            <m.span
              initial={{ opacity: 0 }}
              animate={{ opacity: canDrag && built ? 1 : 0 }}
              transition={{ duration: 0.5, ease: EASE_SOFT }}
              className="label text-[9px] text-pearl/45 sm:text-[10px]"
            >
              Drag a block. It always returns.
            </m.span>
          </div>
        </div>
      </div>
    </section>
  );
}
