import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import ContactForm from "./ContactForm";
import { site } from "@/lib/site";
import { whatsappHref } from "@/lib/contact";
import { SERVICES } from "@/lib/services";
import { cn } from "@/lib/cn";

/** Mirrors the API route: is there a webhook / email service to record to? */
function isDeliveryConfigured() {
  const webhook = process.env.CONTACT_WEBHOOK_URL?.trim();
  const resend =
    process.env.RESEND_API_KEY?.trim() &&
    process.env.CONTACT_TO_EMAIL?.trim() &&
    process.env.CONTACT_FROM_EMAIL?.trim();
  return Boolean(webhook || resend);
}

/**
 * Contact block. Used on the home page (default) and as the body of the
 * dedicated `/contact` page (`standalone`), where the headline is the page's
 * single `h1`.
 */
export default function Contact({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      id="contact"
      className={cn(
        "relative overflow-hidden bg-void",
        standalone
          ? "pb-24 pt-36 md:pb-36 md:pt-44"
          : "py-24 md:py-36 lg:py-44"
      )}
    >
      {/* Soft out-of-focus campaign glow. The blur is baked into a tiny
          pre-blurred asset so the browser never filters a full-screen image. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/assets/campaign-visual-blur.webp"
          alt=""
          fill
          sizes="100vw"
          quality={60}
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-linear-to-b from-void via-void/70 to-void" />
        <div className="contact-aurora absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_75%_20%,rgba(113,52,184,0.25),transparent_70%)]" />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Start something</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <Heading className="section-title mt-6 text-pearl">
                What shall we create?
              </Heading>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-7 max-w-[26rem] text-[16px] leading-[1.8] text-pearl/65 md:text-[17px]">
                Have an idea, a challenge or something that hasn&rsquo;t been done
                before? Let&rsquo;s make it happen.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 border-t border-white/[0.07] pt-6">
                <Eyebrow>What we make</Eyebrow>
                <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
                  {SERVICES.map((service) => (
                    <li key={service.id}>
                      <a
                        href={`/services#${service.id}`}
                        className="text-[14px] text-pearl/65 transition-colors duration-300 hover:text-lavender"
                      >
                        {service.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.19}>
              <div className="mt-10 border-t border-white/[0.07] pt-6">
                <Eyebrow>Prefer WhatsApp?</Eyebrow>
                <div className="mt-3">
                  <a
                    href={whatsappHref(site.whatsapp.number)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[15px] text-lavender transition-colors duration-300 hover:text-pearl"
                  >
                    {site.whatsapp.display}
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </Reveal>

            {site.email || site.socials.length > 0 ? (
              <Reveal delay={0.2}>
                <div className="mt-10 border-t border-white/[0.07] pt-6">
                  {site.email ? (
                    <>
                      <Eyebrow>Prefer email?</Eyebrow>
                      <div className="mt-3">
                        <a
                          href={`mailto:${site.email}`}
                          className="inline-flex items-center gap-1.5 break-all text-[15px] text-lavender transition-colors duration-300 hover:text-pearl"
                        >
                          {site.email}
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </>
                  ) : null}

                  {site.socials.length > 0 ? (
                    <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                      {site.socials.map((social) => (
                        <li key={social.label}>
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="label text-pearl/55 transition-colors duration-300 hover:text-lavender"
                          >
                            {social.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            ) : null}
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <ContactForm recordEnquiry={isDeliveryConfigured()} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
