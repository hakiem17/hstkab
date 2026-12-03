"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { layanan } from "../data/content";
import Reveal from "./Reveal";

// Layanan unggulan ala JAKI: foto besar, tab dengan pill bergerak,
// konten berganti dengan fade halus.
export default function Programs() {
  const [active, setActive] = useState(layanan[0].id);
  const selected = layanan.find((p) => p.id === active)!;
  return (
    <section id="program" className="bg-white dark:bg-[#0A0F0D] dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <Reveal>
          <h2 className="text-5xl font-bold text-[#0A0F0D] dark:text-white">Layanan Unggulan</h2>
        </Reveal>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={selected.id}
                src={selected.photo}
                alt={selected.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
          <div>
            <div className="flex flex-wrap gap-3">
              {layanan.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActive(p.id)}
                  className={`relative rounded-full px-5 py-2 font-semibold ${
                    active === p.id
                      ? "text-white"
                      : "border border-slate-300 text-[#0A0F0D] dark:border-white/30 dark:text-white"
                  }`}
                >
                  {active === p.id && (
                    <motion.span
                      layoutId="program-pill"
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="absolute inset-0 rounded-full bg-[#A3E635]"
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
              >
                <h3 className="mt-6 text-3xl font-bold text-[#0A0F0D] dark:text-white">{selected.title}</h3>
                <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">{selected.desc}</p>
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block rounded-full bg-[#0A0F0D] px-6 py-3 font-semibold text-white"
                >
                  Buka {selected.url.replace("https://", "")} →
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
