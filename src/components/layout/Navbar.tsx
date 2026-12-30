"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";
import { buttonClass } from "@/components/ui/buttonStyles";
import BrandMark from "@/components/ui/BrandMark";
import { EASE_SOFT } from "@/lib/motion";

const menuVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_SOFT } },
};

/** Route paths render as Next links; in-page hash links stay native anchors. */
function SmartLink({
  href,
  className,
  children,
  onClick,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  if (href.includes("#")) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    lastY.current = window.scrollY;
    let userScrollAt = -Infinity;
    const markUser = () => {
      userScrollAt = performance.now();
    };
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const delta = y - lastY.current;
      lastY.current = y;

      // Only hide when the person scrolls. Anchor jumps, deep links and history
      // restoration also fire scroll events, but the bar should stay put.
      const userDriven = performance.now() - userScrollAt < 200;
      if (userDriven && y > 160 && delta > 6) setHidden(true);
      else if (delta < -6 || y <= 160) setHidden(false);
    };
    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", markUser, { passive: true });
    window.addEventListener("touchmove", markUser, { passive: true });
    window.addEventListener("keydown", markUser);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", markUser);
      window.removeEventListener("touchmove", markUser);
      window.removeEventListener("keydown", markUser);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const main = document.getElementById("main");
    const footer = document.getElementById("site-footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Close the mobile overlay if the viewport grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);

  const isActive = (href: string) => {
    if (href === "/" || href.includes("#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const centerLinks = site.navLinks.filter((link) => link.label !== "Home");

  return (
    <>
      <m.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-linear-to-r from-lavender via-soft-violet to-transparent"
      />
      <header
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-50 pt-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:pt-5",
          hidden && !open ? "-translate-y-[130%]" : "translate-y-0"
        )}
      >
        <div className="container-x">
          <div
            className={cn(
              "grid grid-cols-[1fr_auto] items-center gap-3 rounded-full border py-2 pl-5 pr-2 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 md:pl-6 lg:grid-cols-[1fr_auto_1fr]",
              scrolled || open
                ? "border-white/10 bg-void/80 shadow-[0_24px_70px_-30px_rgba(8,6,13,0.95)]"
                : "border-white/[0.07] bg-void/45"
            )}
          >
            <Link
              href="/"
              onClick={close}
              aria-label="Hollow Media — home"
              className="group flex items-center gap-2.5 justify-self-start pl-0.5"
            >
              <BrandMark
                className="h-8 text-pearl transition-colors duration-300 group-hover:text-lavender md:h-9"
                ringId="hollow-ring-nav"
              />
              <span className="flex flex-col gap-1">
                <span className="font-display text-[13px] font-bold uppercase leading-none tracking-[0.14em] text-pearl transition-colors duration-300 group-hover:text-lavender md:text-sm">
                  Hollow
                </span>
                <span className="font-display text-[0.56rem] font-semibold uppercase leading-none tracking-[0.22em] text-lavender md:text-[0.6rem]">
                  Media
                </span>
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-8">
                {centerLinks.map((link) => (
                  <li key={link.href}>
                    <SmartLink
                      href={link.href}
                      className={cn(
                        "group relative inline-flex py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300 hover:text-pearl",
                        isActive(link.href) ? "text-pearl" : "text-pearl/60"
                      )}
                    >
                      {link.label}
                      <span
                        className={cn(
                          "absolute inset-x-0 bottom-0.5 h-px origin-left bg-lavender/80 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100",
                          isActive(link.href) ? "scale-x-100" : "scale-x-0"
                        )}
                        aria-hidden="true"
                      />
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center justify-end gap-2">
              <Link
                href={site.cta.href}
                className={buttonClass("primary", "max-lg:hidden h-10 px-5 text-[12.5px]")}
              >
                <span>{site.cta.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((value) => !value)}
                className="relative z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-pearl transition-colors duration-300 hover:border-lavender/50 hover:text-lavender lg:hidden"
              >
                {open ? (
                  <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-menu"
            key="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-void/95 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_SOFT }}
          >
            <div className="container-x flex flex-1 flex-col overflow-y-auto pb-10 pt-28 md:pt-32">
              <m.nav
                aria-label="Mobile"
                variants={menuVariants}
                initial="hidden"
                animate="show"
              >
                <ul>
                  {site.navLinks.map((link, index) => (
                    <m.li
                      key={link.href}
                      variants={itemVariants}
                      className="border-b border-white/[0.07]"
                    >
                      <SmartLink
                        href={link.href}
                        onClick={close}
                        className="group flex items-baseline justify-between gap-6 py-4 font-display text-[clamp(2rem,9vw,2.75rem)] uppercase leading-none tracking-[-0.02em] text-pearl transition-colors duration-300 hover:text-lavender"
                      >
                        <span>{link.label}</span>
                        <span className="label text-lavender/60">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </SmartLink>
                    </m.li>
                  ))}
                </ul>
              </m.nav>

              <m.div
                className="mt-10 flex flex-col gap-6"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.42, ease: EASE_SOFT }}
              >
                <Link
                  href={site.cta.href}
                  onClick={close}
                  className={buttonClass("primary", "w-full sm:w-auto")}
                >
                  <span>{site.cta.label}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>

                {site.email || site.socials.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] tracking-[0.04em] text-pearl/60">
                    {site.email ? (
                      <a
                        href={`mailto:${site.email}`}
                        className="transition-colors hover:text-lavender"
                      >
                        {site.email}
                      </a>
                    ) : null}
                    {site.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-lavender"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                ) : null}

                <p className="label text-pearl/40">
                  {site.metaLine}
                </p>
              </m.div>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
