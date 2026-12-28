"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
} from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, Asterisk } from "lucide-react";
import { buttonClass } from "@/components/ui/buttonStyles";
import { site } from "@/lib/site";

const STATEMENT = "The void is not empty. It\u2019s where everything begins.";
const WORDS = STATEMENT.split(" ");

const MARKS = ["Independent Creative Studio", site.metaLine];

const STAGGER_DESKTOP = 0.3;
const STAGGER_MOBILE = 0.07;

/**
 * Section 02 — the statement, rebuilt from the reference second section: a
 * centered serif passage pinned for 2.5 viewport heights while its words
 * brighten one by one from 30% to full white, then two studio marks and an
 * "About Us" pill fade up. Scroll writes a single `--p` variable; every
 * per-word opacity and the marks/CTA enter curves are resolved in CSS.
 */
export default function Intro() {
  const trackRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const sync = useCallback((value: number) => {
    const track = trackRef.current;
    if (!track) return;

    track.style.setProperty("--p", value.toFixed(4));

    const stagger = window.matchMedia("(max-width: 768px)").matches
      ? STAGGER_MOBILE
      : STAGGER_DESKTOP;
    const wordsEnd = (WORDS.length - 1) * stagger + 0.5;
    const t = value * (wordsEnd + 1.5);

    track.toggleAttribute("data-marks", t >= wordsEnd - 0.4);
    track.toggleAttribute("data-cta", t >= wordsEnd + 0.2);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", sync);

  useEffect(() => {
    sync(scrollYProgress.get());
    const onResize = () => sync(scrollYProgress.get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [scrollYProgress, sync]);

  return (
    <section
      ref={trackRef}
      id="intro"
      aria-labelledby="intro-heading"
      className="statement-track relative h-[350svh] w-full bg-void"
      style={{ "--n": WORDS.length } as CSSProperties}
    >
      <div className="statement-stage sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        <div className="statement-aurora" aria-hidden="true" />

        <div className="relative flex w-full max-w-[1400px] flex-col items-center justify-center gap-8 px-6 py-10 max-[768px]:pb-[30px] max-[500px]:gap-5 max-[500px]:px-4 max-[500px]:pb-5 max-[500px]:pt-0 md:px-12">
          <h2
            id="intro-heading"
            className="max-w-[1000px] text-center font-serif text-[88px] leading-[1.1] tracking-[-0.02em] text-pearl max-[768px]:text-[32px] max-[768px]:leading-[1.25] max-[500px]:text-[30px]"
          >
            <span className="sr-only">{STATEMENT}</span>
            <span aria-hidden="true">
              {WORDS.map((word, index) => (
                <Fragment key={index}>
                  <span
                    className="statement-word inline-block whitespace-nowrap"
                    style={{ "--i": index } as CSSProperties}
                  >
                    {word}
                  </span>
                  {index < WORDS.length - 1 ? " " : null}
                </Fragment>
              ))}
            </span>
          </h2>

          <div className="statement-partners mt-4 flex w-full flex-col items-center justify-center max-[500px]:mt-[10px]">
            <div className="statement-marks flex w-full justify-center">
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 md:gap-x-20 md:gap-y-0">
                {MARKS.map((label) => (
                  <div key={label} className="flex items-center gap-3">
                    <Asterisk
                      className="h-7 w-7 shrink-0 text-lavender md:h-9 md:w-9"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="font-serif text-[1.35rem] leading-none tracking-[-0.01em] text-pearl md:text-[1.85rem]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="statement-cta mt-10 flex justify-center max-[768px]:mt-7 max-[500px]:mt-5">
              <a href="#about" className={buttonClass("ghost")}>
                <span>About us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
