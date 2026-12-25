import { TOOLBOX } from "@/lib/toolbox";

function Half() {
  return (
    <div className="flex shrink-0 items-center">
      {TOOLBOX.map((tool) => (
        <span key={tool} className="flex items-center gap-7 pr-7 md:gap-11 md:pr-11">
          <span>{tool}</span>
          <span
            className="h-1 w-1 shrink-0 rounded-full bg-lavender/60"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
}

/** Slow counter-scrolling strip of the tools behind the work. */
export default function ToolMarquee({ className }: { className?: string }) {
  return (
    <div
      className={[
        "relative overflow-hidden border-y border-white/[0.07] py-6 md:py-7",
        "[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className="marquee-track is-slow is-reverse select-none items-center font-display text-[clamp(1.05rem,1.9vw,1.55rem)] font-medium uppercase leading-none tracking-[-0.01em] text-pearl/55"
        aria-hidden="true"
      >
        <Half />
        <Half />
      </div>
      <ul className="sr-only">
        {TOOLBOX.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </div>
  );
}
