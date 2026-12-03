"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { prinsip } from "../data/content";
import Reveal from "./Reveal";

// Pita navy gelap dengan tab yang bisa diklik, pill bergerak,
// konten berganti dengan fade halus.
export default function Prinsip() {
  const [active, setActive] = useState(prinsip[0].id);
  const selected = prinsip.find((p) => p.id === active)!;
  return (
    <section className="bg-[#0A1128] text-white">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <Reveal>
          <h2 className="text-5xl font-bold">4 Prinsip Kami</h2>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-3">
          {prinsip.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`relative rounded-full px-5 py-2 font-semibold ${
                active === p.id ? "text-white" : "border border-white/40"
              }`}
            >
              {active === p.id && (
                <motion.span
                  layoutId="prinsip-pill"
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="absolute inset-0 rounded-full bg-[#4379F2]"
                />
              )}
              <span className="relative">{p.title}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-8 rounded-2xl bg-[#1C3782] p-8"
          >
            <h3 className="text-3xl font-bold">{selected.title}</h3>
            <p className="mt-3 text-lg text-slate-300">{selected.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
