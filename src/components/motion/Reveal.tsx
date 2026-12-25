"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_SOFT } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  as?: "div" | "li";
};

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  duration = 0.9,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();

  const props = {
    className,
    initial: reduce ? false : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -12% 0px" },
    transition: { duration, delay, ease: EASE_SOFT },
  };

  if (as === "li") return <m.li {...props}>{children}</m.li>;
  return <m.div {...props}>{children}</m.div>;
}
