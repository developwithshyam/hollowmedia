import Eyebrow from "@/components/ui/Eyebrow";
import ActionLink from "@/components/ui/ActionLink";
import Globe from "@/components/ui/Globe";
import ToolMarquee from "@/components/ui/ToolMarquee";
import Reveal from "@/components/motion/Reveal";
import RevealImage from "@/components/motion/RevealImage";

/**
 * Honest studio facts only: we describe how the studio works, we don't invent
 * years in business, headcount, awards or a home city.
 */
const STATS = [
  {
    value: "05",
    label: "Disciplines",
    note: "Brand, film, digital, marketing and automation under one roof.",
  },
  {
    value: "01",
    label: "Studio",
    note: "One integrated team from the first question to launch.",
  },
  {
    value: "∞",
    label: "Directions",
    note: "Ideas beyond the ordinary — and beyond the brief.",
  },
  {
    value: "360°",
    label: "Perspective",
    note: "Strategy, craft and technology in the same conversation.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-void py-24 md:py-36 lg:py-44">
      <div
        className="pointer-events-none absolute -right-40 top-16 h-[40rem] w-[40rem] max-w-[150vw] rounded-full bg-[radial-gradient(circle,rgba(113,52,184,0.14),transparent_65%)]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -bottom-[0.15em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[22vw] font-semibold uppercase leading-none tracking-[-0.04em] text-white/[0.018]"
        aria-hidden="true"
      >
        Hollow
      </span>

      <div className="container-x relative">
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>About Hollow</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-6 text-[clamp(2.7rem,6vw,5.8rem)] uppercase text-pearl">
                We don&rsquo;t fit inside the box.
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-8 max-w-[40rem] font-display text-[clamp(1.3rem,2.1vw,1.85rem)] leading-[1.35] tracking-[-0.01em] text-pearl">
                Hollow Media is a multidisciplinary creative and digital studio
                bringing together design, media, technology and innovation.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-[36rem] text-[16px] leading-[1.8] text-pearl/65 md:text-[17px]">
                We work across disciplines to create meaningful brands,
                compelling visual stories and digital experiences.
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <p className="mt-6 max-w-[36rem] text-[16px] leading-[1.8] text-pearl/65 md:text-[17px]">
                From a blank canvas to a fully developed digital product, we turn
                ambitious ideas into reality.
              </p>
            </Reveal>
            <Reveal delay={0.32}>
              <ActionLink href="/#services" variant="ghost" className="mt-10">
                Explore Our Services
              </ActionLink>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <RevealImage
              src="/assets/about-form.webp"
              alt="Twisted metallic ribbon sculpture with a glass sphere suspended in a dark violet void"
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 60vw, 100vw"
              aspect="aspect-[4/5]"
              caption="Fig. 02 — Form, suspended"
            />
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-y border-white/[0.08] py-10 md:mt-28 md:py-12 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.06}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-lavender/80">
                {`( ${stat.label} )`}
              </dt>
              <dd className="display mt-3 text-[clamp(2.6rem,5vw,4.6rem)] leading-none text-pearl">
                {stat.value}
              </dd>
              <dd className="mt-4 max-w-[15rem] text-[14px] leading-[1.65] text-pearl/50">
                {stat.note}
              </dd>
            </Reveal>
          ))}
        </dl>

        <div className="mt-20 grid items-center gap-x-8 gap-y-12 md:mt-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Available worldwide</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="display mt-5 text-[clamp(2.1rem,4vw,3.6rem)] uppercase text-pearl">
                No fixed coordinates.
              </h3>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-[26rem] text-[16px] leading-[1.8] text-pearl/65 md:text-[17px]">
                We&rsquo;re a remote-native studio collaborating across time
                zones, languages and disciplines. Wherever the idea lives, we
                can meet it there.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ActionLink href="/contact" variant="ghost" className="mt-8">
                Start a conversation
              </ActionLink>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1} className="flex justify-center">
              <Globe />
            </Reveal>
          </div>
        </div>

        <div className="mt-20 md:mt-28">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <Reveal>
                <Eyebrow>Everyday&rsquo;s toolbox</Eyebrow>
              </Reveal>
              <Reveal delay={0.08}>
                <h3 className="display mt-5 text-[clamp(1.9rem,3.4vw,3rem)] uppercase text-pearl">
                  The tools behind the work.
                </h3>
              </Reveal>
            </div>
            <Reveal delay={0.14}>
              <p className="max-w-xs text-[14px] leading-relaxed text-pearl/50 md:text-right">
                A working toolkit — chosen per project, never one-size-fits-all.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="mt-8 md:mt-10">
            <ToolMarquee />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
