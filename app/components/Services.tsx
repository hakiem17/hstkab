"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { layanan } from "../data/content";

// Layanan — hanya tautan nyata. Layanan OPD lainnya via Portal Resmi.
export default function Services() {
  const [query, setQuery] = useState("");
  const filtered = layanan.filter((s) =>
    (s.title + " " + s.desc).toLowerCase().includes(query.toLowerCase())
  );
  return (
    <section id="layanan" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-4xl font-bold">Layanan</h2>
        <p className="mt-2 text-slate-500">
          Tautan nyata ke layanan Pemkab HST. Layanan OPD lainnya tersedia di Portal Resmi.
        </p>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari layanan, contoh: data"
          className="mt-6 w-full max-w-md rounded-full border border-slate-300 px-5 py-3"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {filtered.map((s, i) => (
            <motion.a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: "easeOut", delay: Math.min(i * 0.05, 0.15) }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-slate-200 p-6 hover:border-[#A3E635]"
            >
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{s.desc}</p>
              <p className="mt-3 text-sm font-semibold text-[#1B2D24] dark:text-[#A3E635]">{s.url} →</p>
            </motion.a>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="mt-6 text-slate-500">Tidak ada layanan yang cocok. Coba kata lain.</p>
        )}
      </div>
    </section>
  );
}
