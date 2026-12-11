"use client";
import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { countAt } from "@/lib/motion/text";
import { useReduced } from "./useReduced";

/**
 * Counts up to a real, known value when scrolled into view. The final value is
 * server-rendered (correct without JS); text is written directly, no re-renders.
 */
export function CountUp({
  value,
  decimals = 0,
  duration = 1.6,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  decimals?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReduced();
  const fmt = (n: number) => `${prefix}${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || started.current) return;
    if (!inView) {
      el.textContent = fmt(0);
      return;
    }
    started.current = true;
    const controls = animate(0, 1, {
      duration,
      ease: "linear",
      onUpdate: (t) => {
        el.textContent = fmt(countAt(t, value, decimals));
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value, decimals, duration]);

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      {fmt(value)}
    </span>
  );
}
