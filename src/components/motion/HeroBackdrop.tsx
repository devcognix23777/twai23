import { cn } from "@/components/ui/cn";

/**
 * Hero atmosphere: hairline grid fading out radially, two slow-drifting violet light
 * fields (transform-only CSS animation, frozen under reduced motion) and static film grain.
 */
export function HeroBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("grain pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]", className)}
    >
      <div className="hairline-grid fade-mask-b absolute inset-0" />
      <div className="absolute -left-[10%] -top-[30%] h-[70%] w-[60%] animate-drift rounded-full bg-brand-violet/[0.10] blur-[100px] will-change-transform dark:bg-brand-violet/[0.16]" />
      <div className="absolute -right-[15%] top-[10%] h-[60%] w-[50%] animate-drift rounded-full bg-brand-violet/[0.06] blur-[120px] will-change-transform [animation-delay:-9s] [animation-duration:28s] dark:bg-brand-violet/[0.10]" />
    </div>
  );
}
