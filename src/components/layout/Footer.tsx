import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import CurrentYear from "./CurrentYear";

export default function Footer() {
  return (
    <footer
      id="site-footer"
      className="relative overflow-hidden border-t border-white/[0.06] bg-void"
    >
      <div
        className="pointer-events-none absolute -bottom-72 left-1/2 h-[34rem] w-[64rem] max-w-[160vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(113,52,184,0.16)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="grid gap-x-8 gap-y-12 py-16 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-lavender/80">
              ( Let&rsquo;s talk )
            </p>
            <Link
              href="/contact"
              className="group mt-5 block font-display text-[clamp(1.9rem,4vw,3.4rem)] uppercase leading-[0.95] tracking-[-0.02em] text-pearl transition-colors duration-500 hover:text-lavender"
            >
              Start a project
              <ArrowUpRight
                className="ml-2 inline h-[0.7em] w-[0.7em] -translate-y-[0.06em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-[0.12em]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
            {site.email ? (
              <a
                href={`mailto:${site.email}`}
                className="mt-5 inline-block break-all text-[15px] text-pearl/60 transition-colors duration-300 hover:text-lavender"
              >
                {site.email}
              </a>
            ) : null}
            <p className="mt-5 max-w-[24rem] text-[14px] leading-relaxed text-pearl/45">
              An independent creative and digital studio. Design, media and
              technology — created from the void.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <h2 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-pearl/35">
              ( Index )
            </h2>
            <ul className="mt-5 space-y-2.5">
              {site.navLinks.map((link) => (
                <li key={link.href}>
                  {link.href.includes("#") ? (
                    <a
                      href={link.href}
                      className="text-[14px] text-pearl/70 transition-colors duration-300 hover:text-lavender"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-[14px] text-pearl/70 transition-colors duration-300 hover:text-lavender"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-pearl/35">
              ( Services )
            </h2>
            <ul className="mt-5 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`/#${service.id}`}
                    className="text-[14px] text-pearl/70 transition-colors duration-300 hover:text-lavender"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-pearl/35">
              ( Connect )
            </h2>
            <ul className="mt-5 space-y-2.5">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] text-pearl/70 transition-colors duration-300 hover:text-lavender"
                  >
                    {social.label}
                    <ArrowUpRight
                      className="h-3.5 w-3.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-[14px] text-lavender transition-colors duration-300 hover:text-pearl"
                >
                  Enquiries
                </Link>
              </li>
              <li>
                <a
                  href="#top"
                  className="inline-flex items-center gap-1.5 text-[14px] text-pearl/70 transition-colors duration-300 hover:text-lavender"
                >
                  Back to top
                  <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized wordmark, Stokt-style footer signature */}
        <div className="border-t border-white/[0.06] pt-10 md:pt-14">
          <p
            className="select-none whitespace-nowrap font-display text-[clamp(2.2rem,11.2vw,10rem)] font-semibold uppercase leading-[0.85] tracking-[-0.045em] text-pearl"
            aria-hidden="true"
          >
            Hollow <span className="metal-text">Media</span>
          </p>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-lavender/80 md:mt-7">
            Ideas beyond the ordinary.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.06] py-6 font-mono text-[10px] uppercase tracking-[0.08em] text-pearl/40 sm:flex-row sm:items-center sm:justify-between md:mt-14">
          <p>
            © <CurrentYear /> Hollow Media. All rights reserved.
          </p>
          <p>{site.metaLine}</p>
        </div>
      </div>
    </footer>
  );
}
