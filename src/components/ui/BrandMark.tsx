import { cn } from "@/lib/cn";

/**
 * The Hollow monogram from the brand logo: two tapered bars framing a violet
 * ring — the void held between hollow walls. Inherits colour from
 * `currentColor` for the bars; the ring keeps its lavender gradient.
 */
export default function BrandMark({
  className,
  ringId = "hollow-ring",
}: {
  className?: string;
  ringId?: string;
}) {
  return (
    <svg
      viewBox="0 0 312 350"
      className={cn("block shrink-0", className)}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={ringId}
          x1="156"
          y1="80"
          x2="156"
          y2="268"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#D8BCFF" />
          <stop offset="1" stopColor="#8A57E0" />
        </linearGradient>
      </defs>
      <path d="M0 0L62 38V312L0 350Z" fill="currentColor" />
      <path d="M312 0L250 38V312L312 350Z" fill="currentColor" />
      <circle cx="156" cy="174" r="89" stroke={`url(#${ringId})`} strokeWidth="10" />
    </svg>
  );
}
