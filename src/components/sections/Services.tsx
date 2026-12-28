"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import { SERVICES, type Service } from "@/lib/services";
import { cn } from "@/lib/cn";

function ServiceMedia({
  service,
  wide,
  index,
}: {
  service: Service;
  wide: boolean;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div
      ref={ref}
      className={cn(
        "relative mt-5 overflow-hidden rounded-[1.25rem] bg-deep",
        wide ? "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/5]"
      )}
    >
      <div
        className={cn(
          "absolute -inset-[2%]",
          index % 2 === 1 ? "object-float is-alt" : "object-float"
        )}
      >
        <m.div className="absolute inset-0" style={reduce ? undefined : { y }}>
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes={
              wide
                ? "(min-width: 1024px) 44vw, (min-width: 768px) 46vw, 100vw"
                : "(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
            }
            quality={85}
            className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          />
        </m.div>
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-deep/80 via-transparent to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.06] transition-[box-shadow] duration-500 group-hover:ring-lavender/35"
        aria-hidden="true"
      />
    </div>
  );
}

function ServiceCard({
  service,
  index,
  wide = false,
  className,
}: {
  service: Service;
  index: number;
  wide?: boolean;
  className?: string;
}) {
  return (
    <article
      id={service.id}
      className={cn(
        "group flex h-full scroll-mt-28 flex-col border-t border-white/[0.08] pt-7",
        className
      )}
    >
      <span className="eyebrow text-lavender/80">{service.number}</span>

      <ServiceMedia service={service} wide={wide} index={index} />

      <h3 className="display mt-6 text-[clamp(1.55rem,2.2vw,2.05rem)] uppercase text-pearl transition-colors duration-500 group-hover:text-lavender">
        {service.name}
      </h3>
      <p className="mt-3 font-display text-[1.05rem] leading-snug tracking-[-0.01em] text-lavender/90 md:text-[1.15rem]">
        {service.tagline}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {service.items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[12px] leading-none text-pearl/65"
          >
            {item}
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-[13px] font-medium text-pearl transition-colors duration-300 hover:text-lavender"
      >
        <span>Start a project</span>
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </Link>
    </article>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative bg-void py-24 md:py-36">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-linear-to-b from-deep to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow>Services &amp; expertise</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title mt-6 max-w-[15ch] text-pearl">
                What we bring into existence.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <Reveal delay={0.16}>
              <p className="max-w-sm border-l border-lavender/25 pl-5 text-[15px] leading-[1.75] text-pearl/65 md:text-[16px]">
                From the first idea to the final experience, we connect creative
                thinking with technical execution.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-x-7 gap-y-14 md:mt-24 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.id}
              delay={(index % 3) * 0.06}
              className={cn("h-full", index < 3 ? "lg:col-span-2" : "lg:col-span-3")}
            >
              <ServiceCard
                service={service}
                index={index}
                wide={index >= 3}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
