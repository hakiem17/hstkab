"use client";
import { motion } from "motion/react";
import type { ReactNode } from "react";

// Animasi secukupnya saja, sesuai aturan Kiem:
// muncul pelan sekali saat masuk layar, tanpa stagger panjang,
// tanpa hover membesar. Durasi 0.4 detik, sekali saja.
export default function Reveal({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
