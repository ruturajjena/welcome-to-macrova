"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/ease";
import { useSafeReducedMotion } from "@/lib/hooks";

/** Section heading: each sentence or clause rises from behind its own edge. */
export function Title({ text, className = "" }: { text: string; className?: string }) {
  const reduced = useSafeReducedMotion();
  const lines = text.split(/(?<=[.,?]) /);
  return (
    <motion.h2 className={`title ${className}`} initial="down" whileInView="up" viewport={{ once: true, amount: 0.5 }}>
      {lines.map((l, i) => (
        <span key={l} className="line">
          <motion.span
            variants={{ down: reduced ? { y: 0 } : { y: "112%" }, up: { y: 0 } }}
            transition={{ duration: 1, ease: EASE, delay: i * 0.09 }}
          >
            {l}
            {i < lines.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}
