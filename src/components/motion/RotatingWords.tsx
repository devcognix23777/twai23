"use client";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/components/ui/cn";
import { nextIndex } from "@/lib/motion/text";
import { EASE_OUT_EXPO, useReduced } from "./useReduced";

/**
 * Kinetic word swap. Every word is laid out invisibly in the same grid cell, so the
 * slot is always as wide as the longest word: no layout shift. Pauses off-screen and
 * in background tabs; with reduced motion it holds the first word.
 */
export function RotatingWords({
  words,
  interval = 2400,
  className,
  wordClassName,
}: {
  words: string[];
  interval?: number;
  className?: string;
  wordClassName?: string;
}) {
  const reduce = useReduced();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce || !inView || words.length < 2) return;
    const id = setInterval(() => {
      if (!document.hidden) setI((x) => nextIndex(x, words.length));
    }, interval);
    return () => clearInterval(id);
  }, [reduce, inView, interval, words.length]);

  const word = words[i] ?? "";
  return (
    <span ref={ref} className={cn("relative inline-grid align-bottom", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((w) => (
        <span key={w} aria-hidden className={cn("invisible [grid-area:1/1]", wordClassName)}>
          {w}
        </span>
      ))}
      <span aria-hidden className="-mb-[0.16em] overflow-hidden pb-[0.16em] [grid-area:1/1]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={word}
            className={cn("inline-block whitespace-nowrap will-change-transform", wordClassName)}
            initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
            transition={reduce ? { duration: 0 } : { duration: 0.7, ease: EASE_OUT_EXPO }}
          >
            {word}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
