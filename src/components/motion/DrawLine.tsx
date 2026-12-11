"use client";
import { motion } from "motion/react";
import { cn } from "@/components/ui/cn";
import { EASE_OUT_EXPO, useReduced } from "./useReduced";

/** A hairline that draws itself in (scaleX / scaleY) when it enters the viewport. Decorative. */
export function DrawLine({
  axis = "x",
  origin = "center",
  delay = 0,
  duration = 1.1,
  className,
}: {
  axis?: "x" | "y";
  origin?: "start" | "center" | "end";
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const reduce = useReduced();
  const o = origin === "start" ? (axis === "x" ? "left" : "top") : origin === "end" ? (axis === "x" ? "right" : "bottom") : "center";
  return (
    <motion.span
      aria-hidden
      className={cn("block bg-line-strong", axis === "x" ? "h-px w-full" : "h-full w-px", className)}
      style={{ transformOrigin: o }}
      initial={axis === "x" ? { scaleX: 0 } : { scaleY: 0 }}
      whileInView={axis === "x" ? { scaleX: 1 } : { scaleY: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={reduce ? { duration: 0 } : { duration, delay, ease: EASE_OUT_EXPO }}
    />
  );
}
