"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { softEase, useReducedMotion } from "@/lib/motion";

/** Surfaces into view once: rises a little and comes out of a soft blur, like something seen through water. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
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
      initial={reduced ? false : { opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: softEase, delay }}
    >
      {children}
    </motion.div>
  );
}
