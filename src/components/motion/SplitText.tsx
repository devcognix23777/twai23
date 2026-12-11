"use client";
import { motion, type Variants } from "motion/react";
import { useMemo, type ElementType } from "react";
import { cn } from "@/components/ui/cn";
import { parseEmphasis, plainText, splitChars } from "@/lib/motion/text";
import { EASE_OUT_EXPO, useReduced } from "./useReduced";

/**
 * Masked split-text reveal: each word (or character) rises out of a clip mask while
 * de-blurring, staggered, when the text scrolls into view. `*word*` renders as the
 * serif-italic accent. Screen readers get the plain sentence once; the animated copy is aria-hidden.
 * Reduced motion: everything is shown at once with no movement.
 */
export function SplitText({
  text,
  as: Tag = "p",
  by = "word",
  className,
  emClassName = "serif-em",
  delay = 0,
  stagger,
  duration = 1.1,
  once = true,
  amount = 0.35,
  id,
}: {
  text: string;
  as?: ElementType;
  by?: "word" | "char";
  className?: string;
  emClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
  id?: string;
}) {
  const reduce = useReduced();
  const tokens = useMemo(() => parseEmphasis(text), [text]);
  const step = stagger ?? (by === "char" ? 0.022 : 0.075);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : step, delayChildren: reduce ? 0 : delay } },
  };
  const piece: Variants = {
    hidden: { y: "108%", opacity: 0, filter: "blur(10px)" },
    show: {
      y: "0%",
      opacity: 1,
      filter: "blur(0px)",
      transition: reduce ? { duration: 0 } : { duration, ease: EASE_OUT_EXPO },
    },
  };

  return (
    <Tag className={className} id={id}>
      <span className="sr-only">{plainText(text)}</span>
      <motion.span
        aria-hidden
        className="block"
        initial="hidden"
        whileInView="show"
        viewport={{ once, amount }}
        variants={container}
      >
        {tokens.map((t, i) => (
          <span key={i}>
            <span className="-mb-[0.16em] -mr-[0.08em] inline-block overflow-hidden pb-[0.16em] pr-[0.08em] align-bottom">
              {by === "char" ? (
                <span className={cn("inline-block whitespace-nowrap", t.em && emClassName)}>
                  {splitChars(t.text).map((c, j) => (
                    <motion.span key={j} variants={piece} className="inline-block will-change-transform">
                      {c}
                    </motion.span>
                  ))}
                </span>
              ) : (
                <motion.span variants={piece} className={cn("inline-block will-change-transform", t.em && emClassName)}>
                  {t.text}
                </motion.span>
              )}
              {t.suffix ? (
                <motion.span variants={piece} className="inline-block will-change-transform">
                  {t.suffix}
                </motion.span>
              ) : null}
            </span>
            {i < tokens.length - 1 ? " " : null}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
