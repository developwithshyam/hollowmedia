import { cn } from "@/lib/cn";

export default function ScrollIndicator({
  className,
  label = "Scroll for more",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn("flex items-center gap-3", className)}
      aria-hidden="true"
    >
      <span className="relative block h-9 w-px overflow-hidden bg-white/15">
        <span className="scroll-dot absolute left-1/2 top-0 block h-3 w-px -translate-x-1/2 bg-lavender" />
      </span>
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-pearl/45">
        {label}
      </span>
    </div>
  );
}
