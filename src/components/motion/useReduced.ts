"use client";
import { useReducedMotion } from "motion/react";

/** True when the user asked the OS for reduced motion. Primitives switch to instant transitions. */
export function useReduced(): boolean {
  return useReducedMotion() === true;
}

/** Shared easing: a long, calm expo-out. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
