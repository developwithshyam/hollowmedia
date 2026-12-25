"use client";

import { m, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";

/**
 * A soft violet atmosphere that drifts after the pointer on fine-pointer
 * devices. Purely decorative, blended over the page like a moving light — it
 * never intercepts clicks and is disabled for touch and reduced-motion users.
 *
 * Visibility is controlled entirely by the `.cursor-glow` media query in
 * globals.css so the rendered markup stays identical between server and client
 * (no hydration mismatch); the pointer listener attaches only when the same
 * media query matches.
 */
export default function CursorGlow() {
  const x = useMotionValue(-2000);
  const y = useMotionValue(-2000);
  const sx = useSpring(x, { stiffness: 70, damping: 22, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 70, damping: 22, mass: 0.7 });

  useEffect(() => {
    const query = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    if (!query.matches) return;

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <m.div
      aria-hidden="true"
      className="cursor-glow pointer-events-none fixed left-0 top-0 z-[55] h-[62vmax] w-[62vmax] -ml-[31vmax] -mt-[31vmax] rounded-full mix-blend-screen [background:radial-gradient(circle,rgba(150,86,216,0.13)_0%,rgba(113,52,184,0.06)_36%,transparent_68%)]"
      style={{ x: sx, y: sy }}
    />
  );
}
