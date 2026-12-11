import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { cn } from "@/components/ui/cn";

/** Eyebrow + split-text display heading + lead, used by every home section. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = "left",
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal y={10}>
        <p className={cn("eyebrow flex items-center gap-3", align === "center" && "justify-center")}>
          <span className="h-px w-6 bg-line-strong" aria-hidden />
          {eyebrow}
        </p>
      </Reveal>
      <SplitText as="h2" id={id} text={title} className="mt-5 text-display-lg font-semibold text-fg" stagger={0.06} />
      {lead ? (
        <Reveal delay={0.2} y={14}>
          <p className={cn("mt-5 max-w-2xl text-lead text-fg-secondary", align === "center" && "mx-auto")}>{lead}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
