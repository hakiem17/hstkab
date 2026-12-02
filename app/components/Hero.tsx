"use client";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section id="beranda" className="bg-[#0a1628] text-white">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-sm font-semibold uppercase tracking-widest text-sky-400"
        >
          Pemerintah Kabupaten Hulu Sungai Tengah
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
          className="mt-4 max-w-3xl text-5xl font-bold leading-tight md:text-6xl"
        >
          Bumi Murakata, Barabai, Kalimantan Selatan
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
          className="mt-4 max-w-2xl text-lg text-slate-300"
        >
          Portal resmi Pemerintah Kabupaten Hulu Sungai Tengah. Ibu kota di
          Barabai, luas 1.472 km², 11 kecamatan, 161 desa dan 8 kelurahan.
        </motion.p>
        <div className="mt-8 flex gap-3">
          <a href="#layanan" className="rounded-full bg-[#2563eb] px-6 py-3 font-semibold">
            Lihat Layanan
          </a>
          <a href="#kecamatan" className="rounded-full border border-white/40 px-6 py-3 font-semibold">
            Daftar Kecamatan
          </a>
        </div>
      </div>
    </section>
  );
}
