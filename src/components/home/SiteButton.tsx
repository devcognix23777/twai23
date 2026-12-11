import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/components/ui/cn";
import { Icon, type IconName } from "@/components/ui/Icon";

const VARIANT = {
  ink: "bg-surface-inverse text-fg-inverse shadow-md hover:shadow-lg",
  outline: "border border-line-strong bg-surface-1/60 text-fg backdrop-blur hover:border-fg-muted hover:bg-surface-1",
  ghost: "text-fg hover:bg-surface-2",
} as const;

/** Pill CTA link with a sliding arrow and a tactile press. */
export function SiteButton({
  href,
  children,
  variant = "ink",
  size = "md",
  icon = "arrowUpRight",
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof VARIANT;
  size?: "sm" | "md" | "lg";
  icon?: IconName | null;
  external?: boolean;
  className?: string;
}) {
  const cls = cn(
    "group/btn relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-pill font-medium tracking-[-0.01em]",
    "transition-[transform,box-shadow,background-color,border-color] duration-base ease-out-expo active:scale-[0.97]",
    size === "sm" ? "h-9 px-4 text-[13px]" : size === "lg" ? "h-[52px] px-6 text-[15px]" : "h-11 px-5 text-sm",
    VARIANT[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {icon ? (
        <span className="relative inline-flex h-4 w-4 overflow-hidden" aria-hidden>
          <Icon name={icon} size={16} className="absolute inset-0 transition-transform duration-slow ease-out-expo group-hover/btn:-translate-y-4 group-hover/btn:translate-x-4" />
          <Icon name={icon} size={16} className="absolute inset-0 -translate-x-4 translate-y-4 transition-transform duration-slow ease-out-expo group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
        </span>
      ) : null}
    </>
  );
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noreferrer noopener">
        {inner}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
