import type { ReactNode } from "react";
import { cn } from "./cn";

export type Tone = "neutral" | "bull" | "bear" | "warn" | "info" | "brand" | "aqua" | "lime";

const TONE: Record<Tone, string> = {
  neutral: "text-fg-secondary border-line bg-surface-2",
  bull: "text-bull border-bull/30 bg-bull/[0.07]",
  bear: "text-bear border-bear/30 bg-bear/[0.07]",
  warn: "text-warn border-warn/30 bg-warn/[0.07]",
  info: "text-info border-info/30 bg-info/[0.07]",
  brand: "text-brand-violet-text border-brand-violet/30 bg-brand-violet/[0.07]",
  aqua: "text-brand-aqua-text border-brand-aqua/30 bg-brand-aqua/[0.07]",
  lime: "text-brand-lime-text border-brand-lime/30 bg-brand-lime/[0.07]",
};

export function Badge({ tone = "neutral", children, className, title }: { tone?: Tone; children: ReactNode; className?: string; title?: string }) {
  return (
    <span
      title={title}
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-pill border px-2 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em]",
        TONE[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
