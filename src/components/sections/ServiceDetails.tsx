import Link from "next/link";
import { ArrowUpRight, Asterisk } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import ServiceIcon from "@/components/ui/ServiceIcon";
import { SERVICES } from "@/lib/services";

/**
 * Dedicated services page body: each discipline gets a rich card with its
 * neon icon, tagline, a longer description and what's included. Each card
 * carries an anchor id so footer / contact links can jump straight to it.
 */
export default function ServiceDetails() {
  return (
    <section
      aria-labelledby="service-list-heading"
      className="relative overflow-hidden bg-void pb-24 md:pb-32"
    >
      <div className="container-x relative">
        <div className="flex items-end justify-between gap-6 border-b border-white/[0.08] pb-5">
          <h2 id="service-list-heading" className="eyebrow text-lavender/80">
            What we do
          </h2>
          <span className="label text-pearl/40">06 disciplines</span>
        </div>

        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.id}
              delay={index % 2 === 0 ? 0 : 0.08}
              className="h-full"
            >
              <article
                id={service.id}
                className="service-card group relative flex h-full scroll-mt-9 flex-col overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-linear-to-b from-white/[0.035] to-white/[0.012] p-6 transition-colors duration-500 hover:border-lavender/35 md:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(113,52,184,0.28)_0%,rgba(113,52,184,0.1)_45%,transparent_72%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <span className="inline-flex">
                    <ServiceIcon
                      name={service.icon}
                      delay={index * 0.4}
                      className="h-12 w-12 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 md:h-14 md:w-14"
                    />
                  </span>
                  <span className="label text-pearl/35">{service.number}</span>
                </div>

                <h3 className="display relative mt-6 text-[clamp(1.65rem,2.4vw,2.15rem)] uppercase text-pearl transition-colors duration-500 group-hover:text-lavender">
                  {service.name}
                </h3>
                <p className="relative mt-2 font-display text-[clamp(1.02rem,1.3vw,1.15rem)] tracking-[-0.01em] text-lavender/90">
                  {service.tagline}
                </p>
                <p className="relative mt-3 max-w-[34rem] text-[15px] leading-[1.8] text-pearl/65">
                  {service.description}
                </p>

                <ul className="relative mt-6 grid gap-x-6 gap-y-2 border-t border-white/[0.07] pt-5 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-pearl/70"
                    >
                      <Asterisk
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lavender/70"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-auto pt-7">
                  <Link
                    href="/contact"
                    className="group/link inline-flex items-center gap-1.5 text-[13px] font-medium text-pearl transition-colors duration-300 hover:text-lavender"
                  >
                    Start a project
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
