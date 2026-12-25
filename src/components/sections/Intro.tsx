import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import RevealImage from "@/components/motion/RevealImage";

export default function Intro() {
  return (
    <section id="intro" className="relative overflow-hidden bg-void py-24 md:py-36 lg:py-44">
      <div
        className="pointer-events-none absolute -left-56 top-1/3 h-[42rem] w-[42rem] max-w-[150vw] rounded-full bg-[radial-gradient(circle,rgba(113,52,184,0.16),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>The void</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-6 text-[clamp(2.7rem,7.8vw,7.4rem)] uppercase text-pearl">
                The void
                <br className="hidden sm:block" /> is not empty.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 font-display text-[clamp(1.35rem,2.4vw,2.2rem)] leading-[1.2] tracking-[-0.02em] text-lavender">
                It&rsquo;s where everything begins.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="mt-8 max-w-[36rem] text-[16px] leading-[1.8] text-pearl/65 md:text-[17px]">
                We believe every great idea starts with possibility. We bring
                together creativity, design and technology to transform that
                possibility into meaningful identities, experiences and digital
                products.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:-mt-4">
            <RevealImage
              src="/assets/void-sphere.webp"
              alt="Iridescent liquid chrome sphere suspended in a dark violet void"
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 60vw, 100vw"
              aspect="aspect-[4/5]"
              caption="Fig. 01 — Possibility, suspended"
              parallax={20}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
