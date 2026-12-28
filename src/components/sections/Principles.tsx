import type { CSSProperties } from "react";
import { Asterisk } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import { PRINCIPLES } from "@/lib/principles";

const TILTS = [-3, 2.4, -1.6, 2.8, -2.4, 1.6, 3.2, -2, 2.2];

/**
 * The card wall — Stokt's tilted-testimonial moment, rebuilt honestly as our
 * own principles instead of invented quotes from invented clients.
 */
export default function Principles() {
  return (
    <section
      id="principles"
      className="relative overflow-hidden border-y border-white/[0.06] bg-linear-to-b from-deep via-aubergine to-deep py-24 md:py-36"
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

      <div className="container-x relative">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Eyebrow>How we think</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title mt-6 text-pearl">
              Built on principles.*
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-3 font-display text-[clamp(1.15rem,2vw,1.7rem)] tracking-[-0.01em] text-lavender/90">
              *Not on templates.
            </p>
          </Reveal>
        </div>

        <ul className="mx-auto mt-16 flex max-w-[64rem] flex-wrap justify-center gap-4 md:mt-20 md:gap-5">
          {PRINCIPLES.map((text, index) => (
            <Reveal
              as="li"
              key={text}
              delay={(index % 3) * 0.06}
              className="w-[calc(50%_-_0.5rem)] sm:w-[15.5rem]"
            >
              <figure
                style={
                  {
                    "--rot": `${TILTS[index % TILTS.length]}deg`,
                    animationDelay: `${-(index % 5) * 1.7}s`,
                    animationDuration: `${11 + (index % 4)}s`,
                  } as CSSProperties
                }
                className="card-drift flex h-full min-h-[10.5rem] flex-col justify-between rounded-[1.25rem] border border-white/10 bg-linear-to-b from-aubergine/95 to-deep p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] transition-[rotate,translate,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-lavender/40 md:rotate-[var(--rot)] md:hover:-translate-y-1 md:hover:rotate-0"
              >
                <Asterisk
                  className="h-4 w-4 text-lavender/70"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <blockquote className="mt-5 font-display text-[1.02rem] leading-[1.35] tracking-[-0.01em] text-pearl md:text-[1.12rem]">
                  {text}
                </blockquote>
                <figcaption className="eyebrow mt-5 text-[10px] text-pearl/40">
                  {`Principle ${String(index + 1).padStart(2, "0")}`}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
