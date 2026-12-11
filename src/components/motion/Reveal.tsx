"use client";
import { motion, type HTMLMotionProps } from "motion/react";
import { EASE_OUT_EXPO, useReduced } from "./useReduced";

/** Fade-and-rise when scrolled into view (transform + opacity only). */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  amount = 0.25,
  once = true,
  duration = 0.9,
  ...rest
}: { delay?: number; y?: number; amount?: number; once?: boolean; duration?: number } & HTMLMotionProps<"div">) {
  const reduce = useReduced();
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={reduce ? { duration: 0 } : { duration, delay, ease: EASE_OUT_EXPO }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Staggers its direct <RevealItem> children into view. */
export function RevealGroup({
  children,
  stagger = 0.08,
  delay = 0,
  amount = 0.2,
  ...rest
}: { stagger?: number; delay?: number; amount?: number } & HTMLMotionProps<"div">) {
  const reduce = useReduced();
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: reduce ? 0 : delay } } }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, y = 24, ...rest }: { y?: number } & HTMLMotionProps<"div">) {
  const reduce = useReduced();
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: reduce ? { duration: 0 } : { duration: 0.9, ease: EASE_OUT_EXPO } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
