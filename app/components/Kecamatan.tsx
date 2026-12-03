"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { kecamatan } from "../data/content";
import Reveal from "./Reveal";

export default function Kecamatan() {
  const [query, setQuery] = useState("");
  const filtered = kecamatan.filter((k) =>
    k.name.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <section id="kecamatan" className="scroll-mt-40 bg-powder dark:bg-navy dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">11 Kecamatan</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-300">
            Total 161 desa dan 8 kelurahan. Sumber: BPS HST Dalam Angka 2020.
          </p>
        </Reveal>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari kecamatan, contoh: Barabai"
          className="mt-6 w-full max-w-md rounded-full border border-slate-300 bg-white px-5 py-3 dark:border-white/20 dark:bg-navy-light dark:text-white dark:placeholder:text-slate-400"
        />
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-navy-light">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="px-5 py-3">Kecamatan</th>
                <th className="px-5 py-3">Ibu kota kecamatan</th>
                <th className="px-5 py-3">Desa</th>
                <th className="px-5 py-3">Kelurahan</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filtered.map((k) => (
                  <motion.tr
                    key={k.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="border-b border-slate-100"
                  >
                    <td className="px-5 py-3 font-semibold">{k.name}</td>
                    <td className="px-5 py-3">{k.ibukota}</td>
                    <td className="px-5 py-3">{k.desa}</td>
                    <td className="px-5 py-3">{k.kelurahan}</td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="mt-6 text-slate-500">Tidak ada kecamatan yang cocok.</p>
        )}
      </div>
    </section>
  );
}
