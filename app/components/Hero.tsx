"use client";
import { motion } from "motion/react";
import { heroPhoto, stats } from "../data/content";

// Hero full-screen ala Jakarta Smart City: foto penuh, judul sangat besar,
// ruang gelap yang lega. Foto ilustrasi pegunungan — ganti dengan foto
// resmi Pemkab HST saat tersedia.
export default function Hero() {
  return (
    <section id="beranda" className="relative min-h-screen overflow-hidden bg-[#0a1628] text-white">
      <motion.img
        src={heroPhoto}
        alt="Pegunungan Meratus, Kalimantan Selatan"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#0a1628]/70" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 py-24">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-400"
        >
          Pemerintah Kabupaten Hulu Sungai Tengah
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
          className="mt-6 max-w-4xl text-6xl font-bold leading-[1.05] md:text-7xl"
        >
          Selamat Datang di Bumi Murakata
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
          className="mt-6 max-w-2xl text-xl text-slate-200"
        >
          Barabai, Kalimantan Selatan. Di kaki Pegunungan Meratus, 11
          kecamatan, 161 desa dan 8 kelurahan.
        </motion.p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#layanan" className="rounded-full bg-[#2563eb] px-7 py-3 font-semibold">
            Lihat Layanan
          </a>
          <a href="#berita" className="rounded-full border border-white/60 px-7 py-3 font-semibold">
            Berita Resmi
          </a>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/20 pt-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 + Math.min(i * 0.05, 0.15) }}
            >
              <p className="text-4xl font-bold">{s.value}</p>
              <p className="mt-1 text-sm text-slate-300">{s.label}</p>
            </motion.div>
          ))}
        </div>
        <motion.a
          href="#berita"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-12 inline-block w-fit text-sm font-semibold text-slate-300"
        >
          Gulir ke bawah ↓
        </motion.a>
      </div>
    </section>
  );
}
