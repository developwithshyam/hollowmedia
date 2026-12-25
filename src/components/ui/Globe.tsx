import type { CSSProperties } from "react";
import { GLOBE_DOTS } from "@/lib/globe-dots";
import { cn } from "@/lib/cn";

/**
 * A dotted globe assembled from Natural Earth land polygons. Each dot is a
 * point on a unit sphere rendered in CSS 3D space; the parent sways it around
 * Africa/Europe, and `backface-visibility` hides the far hemisphere. No
 * JavaScript and no canvas — it is one static DOM tree with a CSS animation.
 */
export default function Globe({ className }: { className?: string }) {
  return (
    <div
      className={cn("relative aspect-square w-full max-w-[26rem]", className)}
      aria-hidden="true"
    >
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(113,52,184,0.3)_0%,rgba(16,11,28,0.12)_55%,transparent_72%)]" />
      <div className="pointer-events-none absolute inset-[3%] rounded-full border border-white/[0.05]" />
      <div className="globe absolute inset-0">
        <div className="globe-turn absolute inset-0">
          {GLOBE_DOTS.map(([x, y, z], index) => {
            const tone =
              index % 17 === 0
                ? "bg-holo-pink/80"
                : index % 23 === 0
                  ? "bg-lime/70"
                  : index % 4 === 0
                    ? "bg-pearl/60"
                    : "bg-lavender/75";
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
