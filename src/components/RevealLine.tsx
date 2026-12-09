"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const line = {
  hidden: { y: "110%" },
  visible: { y: "0%" },
};

/** One heading line that slides up from behind a mask when it scrolls into view. */
export default function RevealLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  // The mask is what gets observed: the line itself starts clipped by it, so it never counts as visible.
  return (
    <motion.span
      className="block overflow-hidden pb-[0.08em]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      <motion.span
        className="block"
        variants={line}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
