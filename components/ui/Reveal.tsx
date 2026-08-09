"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** seconds */
  delay?: number;
  /** initial y offset in px */
  y?: number;
  as?: "div" | "span" | "li";
} & Omit<HTMLMotionProps<"div">, "ref">;

const EASE = [0.19, 1, 0.22, 1] as const;

/**
 * Scroll-triggered reveal — the Framer Motion equivalent of the design
 * system's `.reveal` (fade + rise, once, honours prefers-reduced-motion).
 */
export function Reveal({ children, className, delay = 0, y = 34, as = "div", ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  // Cast keeps JSX happy across the div/span/li union while rendering the right tag.
  const Comp = (as === "span" ? motion.span : as === "li" ? motion.li : motion.div) as typeof motion.div;

  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
