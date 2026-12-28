"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Mounts the real-time hero backdrop: a slow, domain-warped liquid flowing on
 * the GPU. The WebGL module is code-split and only fetched on the client, a
 * beat after the first paint so the headline animation never waits on
 * three.js. A gradient fallback shows while loading and stays put if WebGL is
 * unavailable.
 */
export default function HeroScene({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const boot = window.setTimeout(() => {
      import("./heroEngine")
        .then(({ initScene }) => {
          if (cancelled) return;
          cleanup = initScene(canvas, host);
        })
        .catch(() => {
          // No WebGL: the fallback gradient stays in place.
        });
    }, 60);

    return () => {
      cancelled = true;
      window.clearTimeout(boot);
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={cn(
        "absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_50%_36%,#4a1d86_0%,#24123f_36%,#0b0714_74%,#08060d_100%)]",
        className
      )}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-[1600ms] ease-out"
      />
    </div>
  );
}
