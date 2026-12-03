"use client";
import { motion } from "motion/react";
import { openData } from "../data/content";
import Reveal from "./Reveal";

// Angka dari Kiem: 301 dataset, 34 instansi, 6 MCP Tools.
export default function OpenData() {
  return (
    <section id="data" className="scroll-mt-40 bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">Data Terbuka HST</h2>
          <p className="mt-2 text-slate-300">
            Data terbuka Kabupaten Hulu Sungai Tengah, via Open Data HST.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {openData.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.15) }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-navy-light p-6"
            >
              <p className="text-4xl font-bold">{d.value}</p>
              <p className="mt-1 text-sm text-slate-400">{d.label}</p>
            </motion.div>
          ))}
        </div>
        <motion.a
          href="https://opendata.hstkab.go.id"
          target="_blank"
          rel="noreferrer"
          whileHover={{ y: -2 }}
          className="mt-8 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-white"
        >
          Buka opendata.hstkab.go.id →
        </motion.a>
      </div>
    </section>
  );
}
