import ActionLink from "@/components/ui/ActionLink";
import Reveal from "@/components/motion/Reveal";

export default function CtaBand({
  eyebrow = "Next",
  title = "Your project here?",
  description = "Let\u2019s make something that doesn\u2019t exist yet.",
  action = "Start a conversation",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: string;
}) {
  return (
    <section className="relative bg-void pb-24 md:pb-36">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-8 rounded-2xl border border-white/[0.08] bg-linear-to-b from-deep to-void p-8 md:flex-row md:items-end md:justify-between md:p-12">
            <div>
              <p className="eyebrow text-lavender/80">{eyebrow}</p>
              <h2 className="sub-title mt-4 text-pearl">{title}</h2>
              <p className="mt-4 max-w-[28rem] text-[16px] leading-[1.75] text-pearl/65">
                {description}
              </p>
            </div>
            <ActionLink href="/contact" className="shrink-0">
              {action}
            </ActionLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
