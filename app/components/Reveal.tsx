"use client";
import { motion } from "motion/react";
import type { ReactNode } from "react";

// Reveal standar: muncul pelan sekali saat masuk layar, 0.45 detik.
// delay dibatasi maksimal 0.15 detik, tanpa stagger panjang.
export default function Reveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: "easeOut", delay: Math.min(delay, 0.15) }}
    >
      {children}
    </motion.div>
  );
}
