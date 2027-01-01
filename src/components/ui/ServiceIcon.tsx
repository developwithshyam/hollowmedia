import type { CSSProperties } from "react";
import {
  Code2,
  Fingerprint,
  Megaphone,
  Palette,
  Search,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

export type ServiceIconName =
  | "branding"
  | "graphics"
  | "marketing"
  | "web"
  | "seo"
  | "automation";

const ICONS: Record<ServiceIconName, LucideIcon> = {
  branding: Fingerprint,
  graphics: Palette,
  marketing: Megaphone,
  web: Code2,
  seo: Search,
  automation: Workflow,
};

/**
 * Neon service icon: a lucide glyph with a violet glow inside a dark tile
 * whose 1px border carries a rotating light sweep. Size comes from the
 * caller's `className`; `delay` staggers the animations across cards.
 */
export default function ServiceIcon({
  name,
  className,
  delay = 0,
}: {
  name: ServiceIconName;
  className?: string;
  delay?: number;
}) {
  const Icon = ICONS[name];

  return (
    <span
      className={cn(
        "service-tile relative grid shrink-0 place-items-center overflow-hidden rounded-2xl p-px",
        className
      )}
      style={{ "--neon-delay": `${delay}s` } as CSSProperties}
      aria-hidden="true"
    >
      <span className="service-tile-sweep absolute inset-[-75%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_170deg,rgba(194,154,242,0.95)_270deg,rgba(113,52,184,0.7)_320deg,transparent_360deg)]" />
      <span className="relative grid h-full w-full place-items-center rounded-[calc(1rem-1px)] bg-[radial-gradient(circle_at_30%_20%,#2b1650_0%,#160d29_58%,#0b0714_100%)]">
        <span className="service-glow absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle,rgba(113,52,184,0.55)_0%,rgba(113,52,184,0.22)_40%,transparent_70%)]" />
        <Icon className="service-glyph relative h-6 w-6 text-lavender" strokeWidth={1.6} />
      </span>
    </span>
  );
}
