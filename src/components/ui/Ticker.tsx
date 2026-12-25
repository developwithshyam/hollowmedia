import { cn } from "@/lib/cn";
import Eyebrow from "./Eyebrow";

const CAPABILITIES = [
  "Brand Identity",
  "Film & Photography",
  "Web & Product",
  "Campaign Direction",
  "Motion & CGI",
  "Digital Marketing",
  "Automation",
  "Creative Technology",
];

function Star() {
  return (
    <svg
      viewBox="0 0 12 12"
      className="h-3 w-3 shrink-0 text-lavender/70 md:h-4 md:w-4"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6 0c.35 3.4 2.6 5.65 6 6-3.4.35-5.65 2.6-6 6-.35-3.4-2.6-5.65-6-6 3.4-.35 5.65-2.6 6-6Z" />
    </svg>
  );
}

function Half() {
  return (
    <div className="flex shrink-0 items-center">
      {CAPABILITIES.map((item) => (
        <span
          key={item}
          className="flex items-center gap-5 pr-5 md:gap-9 md:pr-9"
        >
          <span>{item}</span>
          <Star />
        </span>
      ))}
    </div>
  );
}

/**
 * The capability strip that follows the hero — Stokt's logo-marquee slot,
 * filled with our own disciplines instead of borrowed client marks.
 */
export default function Ticker({ className }: { className?: string }) {
  return (
    <section
      aria-label="What we do"
      className={cn(
        "relative overflow-hidden border-y border-white/[0.07] bg-deep/40 py-8 md:py-11",
        className
      )}
    >
      <div className="container-x flex justify-center">
        <Eyebrow>Moving ideas forward</Eyebrow>
      </div>

      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] md:mt-9">
        <div
          className="marquee-track select-none items-center font-display text-[clamp(1.55rem,3.4vw,2.75rem)] font-medium uppercase leading-none tracking-[-0.02em] text-pearl/85"
          aria-hidden="true"
        >
          <Half />
          <Half />
        </div>
      </div>

      <ul className="sr-only">
        {CAPABILITIES.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
