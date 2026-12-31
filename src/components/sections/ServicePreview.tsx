import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import ActionLink from "@/components/ui/ActionLink";
import ServiceIcon from "@/components/ui/ServiceIcon";
import Reveal from "@/components/motion/Reveal";
import { SERVICES } from "@/lib/services";

/**
 * Compact capabilities grid for the About page: each discipline links through
 * to its detailed card on the dedicated services page.
 */
export default function ServicePreview() {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-void py-24 md:py-36"
    >
      <div
        className="pointer-events-none absolute -right-40 top-16 h-[36rem] w-[36rem] max-w-[150vw] rounded-full bg-[radial-gradient(circle,rgba(113,52,184,0.14),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <Eyebrow>Capabilities</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="capabilities-heading"
                className="section-title mt-6 max-w-[14ch] text-pearl"
              >
                One studio, six disciplines.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <ActionLink href="/services" variant="ghost" className="shrink-0">
              Explore all services
            </ActionLink>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 md:mt-16 md:gap-4 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal
              as="li"
              key={service.id}
              delay={(index % 3) * 0.06}
              className="h-full"
            >
              <Link
                href={`/services#${service.id}`}
                className="service-card group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-linear-to-b from-white/[0.035] to-white/[0.012] p-5 transition-colors duration-500 hover:border-lavender/35 md:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex">
                    <ServiceIcon
                      name={service.icon}
                      delay={index * 0.4}
                      className="h-12 w-12 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </span>
                  <span className="label text-pearl/35">{service.number}</span>
                </div>
                <div>
                  <h3 className="display text-[clamp(1.15rem,1.5vw,1.4rem)] uppercase text-pearl transition-colors duration-500 group-hover:text-lavender">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-pearl/60">
                    {service.tagline}
                  </p>
                </div>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[12px] font-medium text-lavender/80 transition-colors duration-300 group-hover:text-lavender">
                  View service
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
