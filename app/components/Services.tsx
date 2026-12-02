"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { services } from "../data/content";

export default function Services() {
  const [active, setActive] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const filtered = services.filter((s) =>
    (s.title + " " + s.desc).toLowerCase().includes(query.toLowerCase())
  );
  const selected = services.find((s) => s.id === active);
  return (
    <section id="layanan" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-4xl font-bold">Layanan Populer</h2>
        <p className="mt-2 text-slate-500">Klik satu layanan untuk melihat syaratnya. Isi contoh.</p>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari layanan, contoh: KTP"
          className="mt-6 w-full max-w-md rounded-full border border-slate-300 px-5 py-3"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {filtered.map((s, i) => (
            <motion.button
              key={s.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: "easeOut", delay: Math.min(i * 0.05, 0.15) }}
              onClick={() => setActive(s.id)}
              className="rounded-2xl border border-slate-200 p-6 text-left hover:border-[#2563eb]"
            >
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{s.desc}</p>
            </motion.button>
          ))}
        </div>
        {selected && (
          <div className="mt-6 rounded-2xl bg-[#0a1628] p-6 text-white">
            <h3 className="text-xl font-bold">Syarat: {selected.title}</h3>
            <ul className="mt-3 list-disc pl-5">
              {selected.syarat.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
