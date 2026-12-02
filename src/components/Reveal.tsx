"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { softEase, useReducedMotion } from "@/lib/motion";

/** A quiet rise into place, once, as a block scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: softEase, delay }}
    >
      {children}
    </motion.div>
  );
}
