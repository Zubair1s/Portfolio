"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** A notebook entry that "inks in" as it scrolls into view. */
export function Reveal({
  children,
  id,
  className,
  delay = 0,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      id={id}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(3px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.section>
  );
}
