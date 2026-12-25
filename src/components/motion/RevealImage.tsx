"use client";

import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { EASE_SOFT } from "@/lib/motion";

type RevealImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  aspect?: string;
  caption?: string;
  className?: string;
  imageClassName?: string;
  quality?: number;
  parallax?: number;
  delay?: number;
};

export default function RevealImage({
  src,
  alt,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  aspect = "aspect-[4/5]",
  caption,
  className,
  imageClassName,
  quality = 85,
  parallax = 18,
  delay = 0,
}: RevealImageProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-parallax, parallax]);

  return (
    <m.figure
      ref={ref}
      className={cn("group/img", className)}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.95, delay, ease: EASE_SOFT }}
    >
      <div className={cn("relative overflow-hidden rounded-md bg-deep", aspect)}>
        <m.div
          className="absolute inset-x-0 -bottom-[8%] -top-[8%]"
          style={reduce ? undefined : { y }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            quality={quality}
            className={cn("h-full w-full object-cover", imageClassName)}
          />
        </m.div>
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.06]"
          aria-hidden="true"
        />
      </div>
      {caption ? (
        <figcaption className="mt-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-pearl/40">
          <span
            className="h-1 w-1 shrink-0 rounded-full bg-lavender/70"
            aria-hidden="true"
          />
          {caption}
        </figcaption>
      ) : null}
    </m.figure>
  );
}
