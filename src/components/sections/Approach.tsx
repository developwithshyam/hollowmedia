import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import { PROCESS_STAGES } from "@/lib/process";

export default function Approach() {
  return (
    <section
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
              <h2 className="display mt-6 max-w-[14ch] text-[clamp(2.7rem,6vw,5.8rem)] uppercase text-pearl">
                Think differently. Make it real.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <Reveal delay={0.16}>
              <p className="max-w-xs border-l border-lavender/25 pl-5 text-[15px] leading-[1.75] text-pearl/55 md:text-[16px]">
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
              <span
                className="absolute left-0 top-[-3px] h-[5px] w-[5px] rounded-full bg-lavender/80 transition-[box-shadow] duration-500 group-hover:shadow-[0_0_18px_2px_rgba(194,154,242,0.45)]"
                aria-hidden="true"
              />
              <span
                className="absolute left-0 top-[-1px] h-px w-16 bg-linear-to-r from-lavender via-lavender/50 to-transparent"
                aria-hidden="true"
              />
              <span className="display block text-[clamp(2.75rem,4vw,4rem)] leading-none text-lavender/40 transition-colors duration-500 group-hover:text-lavender">
                {stage.number}
              </span>
              <h3 className="mt-5 font-display text-[1.05rem] font-medium uppercase tracking-[0.22em] text-pearl">
                {stage.title}
              </h3>
              <p className="mt-4 max-w-[17rem] text-[15px] leading-[1.75] text-pearl/60">
                {stage.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
