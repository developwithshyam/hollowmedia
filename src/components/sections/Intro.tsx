"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
} from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonClass } from "@/components/ui/buttonStyles";
import BrandMark from "@/components/ui/BrandMark";

const STATEMENT = "The void is not empty. It\u2019s where everything begins.";
const WORDS = STATEMENT.split(" ");

const STAGGER_DESKTOP = 0.3;
const STAGGER_MOBILE = 0.07;

/**
 * Section 02 — the statement, rebuilt from the reference second section: a
 * centered serif passage pinned for 2.5 viewport heights while its words
 * brighten one by one from 30% to full white, then the Hollow Media lockup
 * (mark, wordmark, "Media", "Void to vision") and an "About Us" pill fade up. Scroll writes a
 * single `--p` variable; every per-word opacity and the marks/CTA enter curves
 * are resolved in CSS.
 */
export default function Intro() {
  const trackRef = useRef<HTMLElement>(null);
  const lastP = useRef(-1);
  const lastFlags = useRef("");
  const mobileQuery = useRef<MediaQueryList | null>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Quantize progress to 1/500 steps and skip no-op writes: the CSS variables
  // drive sixteen word opacities, so each write invalidates the whole track.
  const sync = useCallback((value: number) => {
    const track = trackRef.current;
    if (!track) return;

    const p = Math.round(value * 500) / 500;
    if (p !== lastP.current) {
      lastP.current = p;
      track.style.setProperty("--p", p.toFixed(3));
    }

    mobileQuery.current ??= window.matchMedia("(max-width: 768px)");
    const stagger = mobileQuery.current.matches
      ? STAGGER_MOBILE
      : STAGGER_DESKTOP;
    const wordsEnd = (WORDS.length - 1) * stagger + 0.5;
    const t = value * (wordsEnd + 1.5);

    const flags = [
      t >= wordsEnd - 0.4 ? "m" : "",
      t >= wordsEnd + 0.2 ? "c" : "",
    ].join("");
    if (flags === lastFlags.current) return;
    lastFlags.current = flags;
    track.toggleAttribute("data-marks", flags.includes("m"));
    track.toggleAttribute("data-cta", flags.includes("c"));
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
              <div className="flex flex-col items-center">
                <BrandMark className="h-32 text-pearl md:h-44" />
                <span className="mt-2 pl-[0.15em] font-display text-[1.2rem] font-bold uppercase leading-none tracking-[0.15em] text-pearl md:mt-2.5 md:text-[1.75rem]">
                  Hollow
                </span>
                <span className="mt-1 pl-[0.2em] font-display text-[0.56rem] font-semibold uppercase leading-none tracking-[0.2em] text-lavender md:mt-1.5 md:text-[0.82rem]">
                  Media
                </span>
                <span className="mt-2.5 pl-[0.34em] font-display text-[0.5rem] font-medium uppercase leading-none tracking-[0.34em] text-pearl/80 md:mt-3 md:text-[0.55rem]">
                  Void to vision
                </span>
              </div>
            </div>

            <div className="statement-cta mt-10 flex justify-center max-[768px]:mt-7 max-[500px]:mt-5">
              <Link href="/about" className={buttonClass("ghost")}>
                <span>About us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
