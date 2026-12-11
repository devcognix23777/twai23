"use client";
import { motion, useScroll, useTransform, type HTMLMotionProps } from "motion/react";
import { useRef } from "react";
import { useReduced } from "./useReduced";

/** Translates its content against scroll by up to ±range px. Disabled for reduced motion. */
export function Parallax({ children, range = 40, ...rest }: { range?: number } & HTMLMotionProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);
  return (
    <motion.div ref={ref} style={reduce ? undefined : { y }} {...rest}>
      {children}
    </motion.div>
  );
}
