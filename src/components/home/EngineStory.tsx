"use client";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { useReduced } from "@/components/motion/useReduced";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/Icon";
import { ENGINE_STEPS } from "./content";
import { SectionHeading } from "./SectionHeading";

/**
 * Research → Paper → Live as scroll storytelling. On large screens the left column
 * sticks and tracks which step is in view (scroll-linked progress rail); on small
 * screens the steps simply stack.
 */
export function EngineStory() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(ENGINE_STEPS.length - 1, Math.max(0, Math.floor(v * ENGINE_STEPS.length)));
    setActive(i);
  });

  return (
    <section id="engine" aria-labelledby="engine-title" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="engine-title"
          eyebrow="Unified trading engine"
          title="Research. Paper. *Live.*"
          lead="The same strategy, the same risk limits, the same real prices — from first idea to live order. Nothing changes but who's at risk."
        />

        <div ref={ref} className="mt-16 grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-12">
          {/* Sticky index */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28">
              <ol className="relative flex flex-col gap-1 border-l border-line">
                <motion.span
                  aria-hidden
                  className="absolute -left-px top-0 w-px origin-top bg-fg"
                  style={{ height: "100%", scaleY: reduce ? 1 : scrollYProgress }}
                />
                {ENGINE_STEPS.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#step-${s.id}`}
                      aria-current={active === i ? "step" : undefined}
                      className={cn(
                        "block py-4 pl-6 transition-colors duration-slow ease-out-expo",
                        active === i ? "text-fg" : "text-fg-muted hover:text-fg-secondary",
                      )}
                    >
                      <span className="num text-[12px]">{s.index}</span>
                      <span className="mt-1 block text-display-sm font-semibold tracking-tight">{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {ENGINE_STEPS.map((s, i) => (
              <Reveal key={s.id} y={32} amount={0.3}>
                <article
                  id={`step-${s.id}`}
                  aria-labelledby={`step-${s.id}-title`}
                  className={cn(
                    "scroll-mt-28 rounded-2xl border bg-surface-1 p-6 transition-[border-color,box-shadow] duration-slow ease-out-expo sm:p-10 lg:min-h-[420px]",
                    active === i ? "border-line-strong shadow-md" : "border-line",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="num text-[12px] text-fg-muted">
                      {s.index} / {String(ENGINE_STEPS.length).padStart(2, "0")}
                    </span>
                    <StepGlyph i={i} />
                  </div>
                  <h3 id={`step-${s.id}-title`} className="mt-8 text-display-md font-semibold">
                    {s.title}
                  </h3>
                  <p className="mt-2 font-serif text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] italic text-fg-secondary">{s.kicker}</p>
                  <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-fg-secondary">{s.body}</p>
                  <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 bg-surface-1 p-4 text-[13px] leading-snug text-fg-secondary">
                        <Icon name="check" size={14} className="mt-0.5 shrink-0 text-brand-violet-text" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link href={s.href} className="link-underline mt-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-fg">
                    Open {s.title.toLowerCase()}
                    <Icon name="arrowUpRight" size={14} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Three-segment stage indicator (static: this step and the ones before it are filled). */
function StepGlyph({ i }: { i: number }) {
  return (
    <span aria-hidden className="flex items-center gap-1.5">
      {[0, 1, 2].map((k) => (
        <span key={k} className={cn("h-1.5 rounded-full", k === i ? "w-6" : "w-1.5", k <= i ? "bg-fg" : "bg-line-strong")} />
      ))}
    </span>
  );
}
