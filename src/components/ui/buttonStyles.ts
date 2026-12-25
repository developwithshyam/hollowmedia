import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "ghost";

const base =
  "group/btn inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-full px-6 text-[13px] font-medium leading-none tracking-[0.01em] transition-[background-color,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-pearl text-void hover:bg-lavender",
  ghost:
    "border border-white/15 text-pearl hover:border-lavender/60 hover:bg-lavender/[0.06]",
};

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}
