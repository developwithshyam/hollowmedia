import type { Metadata } from "next";
import Eyebrow from "@/components/ui/Eyebrow";
import ActionLink from "@/components/ui/ActionLink";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-void pb-24 pt-32 md:pt-40">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[38rem] w-[38rem] max-w-[150vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(113,52,184,0.16),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <Eyebrow>404 — Not found</Eyebrow>
        <h1 className="display mt-6 max-w-[16ch] text-[clamp(3rem,9vw,8rem)] uppercase text-pearl">
          Lost in the void.
        </h1>
        <p className="mt-7 max-w-[30rem] text-[16px] leading-[1.8] text-pearl/65 md:text-[17px]">
          This corner of the void doesn&rsquo;t exist — yet.
        </p>
        <ActionLink href="/" className="mt-10">
          Return to the surface
        </ActionLink>
      </div>
    </section>
  );
}
