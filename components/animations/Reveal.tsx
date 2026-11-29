"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
};

const offsets = {
  up: { y: 14 },
  down: { y: -14 },
  left: { x: 16 },
  right: { x: -16 },
  none: {},
} as const;

/** Smooth, snappy compositor-only viewport reveal used consistently across Raybuild pages. */
export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  transition,
  ...props
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={
        transition ?? {
          duration: reduceMotion ? 0 : 0.36,
          delay: reduceMotion ? 0 : Math.min(delay, 0.14),
          ease: [0.16, 1, 0.3, 1],
        }
      }
      {...props}
    >
      {children}
    </motion.div>
  );
}
