import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { buttonClass, type ButtonVariant } from "./buttonStyles";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: ReactNode | false;
  className?: string;
};

export default function ActionLink({
  href,
  children,
  variant = "primary",
  icon,
  className,
}: ActionLinkProps) {
  const classes = buttonClass(variant, className);
  const content = (
    <>
      <span>{children}</span>
      {icon === false ? null : (
        <span
          className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          aria-hidden="true"
        >
          {icon ?? <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />}
        </span>
      )}
    </>
  );

  const isHttp = /^https?:\/\//.test(href);
  const isMail = href.startsWith("mailto:") || href.startsWith("tel:");
  const isHash = href.includes("#");

  if (isHttp || isMail || isHash) {
    return (
      <a
        href={href}
        className={classes}
        {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
