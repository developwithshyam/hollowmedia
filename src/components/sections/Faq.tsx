import { Plus } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import ActionLink from "@/components/ui/ActionLink";
import Reveal from "@/components/motion/Reveal";
import type { FaqItem } from "@/lib/faq";

export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-void py-24 md:py-36"
    >
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[34rem] w-[34rem] max-w-[150vw] rounded-full bg-[radial-gradient(circle,rgba(113,52,184,0.14),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>Questions</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="faq-heading"
                className="section-title mt-6 max-w-[9ch] text-pearl"
              >
                Good to know.
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-xs text-[15px] leading-[1.75] text-pearl/65">
                Still curious? Tell us what you&rsquo;re planning and we&rsquo;ll
                answer straight.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ActionLink href="/contact" variant="ghost" className="mt-8">
                Ask us anything
              </ActionLink>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-white/[0.08]">
              {items.map((item, index) => (
                <Reveal key={item.question} delay={index * 0.04}>
                  <details className="group border-b border-white/[0.08]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16px] font-medium leading-snug tracking-[-0.01em] text-pearl transition-colors duration-300 group-open:text-lavender md:py-6 md:text-[17px] [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <Plus
                        className="h-4 w-4 shrink-0 text-pearl/45 transition-[transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45 group-open:text-lavender"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="max-w-[38rem] pb-6 pr-8 text-[15px] leading-[1.8] text-pearl/65">
                      {item.answer}
                    </p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
