"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { GLOBE_DOTS as DOTS } from "@/lib/globe-dots";
import { cn } from "@/lib/cn";

/**
 * A dotted globe assembled from Natural Earth land polygons. Each dot is a
 * point on a unit sphere rendered in CSS 3D space; the parent sways it around
 * Africa/Europe, and `backface-visibility` hides the far hemisphere. No canvas
 * — it is one DOM tree with a CSS animation that pauses whenever the globe is
 * outside the viewport.
 */
export default function Globe({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { rootMargin: "12% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("relative aspect-square w-full max-w-[26rem]", className)}
      aria-hidden="true"
    >
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(113,52,184,0.3)_0%,rgba(16,11,28,0.12)_55%,transparent_72%)]" />
      <div className="pointer-events-none absolute inset-[3%] rounded-full border border-white/[0.05]" />
      <div className="globe absolute inset-0">
        <div className="globe-turn absolute inset-0" data-paused={inView ? undefined : ""}>
          {DOTS.map(([x, y, z], index) => {
            const tone =
              index % 11 === 0
                ? "bg-pearl/70"
                : index % 5 === 0
                  ? "bg-soft-violet/80"
                  : "bg-lavender/70";
            return (
              <span
                key={index}
                className={cn("globe-dot", tone)}
                style={{ "--x": x, "--y": y, "--z": z } as CSSProperties}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
