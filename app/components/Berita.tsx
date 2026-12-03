"use client";
import { motion } from "motion/react";
import { forestPhoto, buildingPhoto, dataPhoto, heroPhoto } from "../data/content";
import Reveal from "./Reveal";

// Mosaik berita asimetris ala Jakarta Smart City, pita hitam.
// TIDAK ada judul berita karangan — semua tile mengarah ke situs resmi.
const tiles = [
  {
    title: "Berita Resmi Pemkab HST",
    desc: "Berita dan kegiatan Pemerintah Kabupaten Hulu Sungai Tengah.",
    url: "https://hstkab.go.id",
    photo: buildingPhoto,
    big: true,
  },
  {
    title: "Open Data HST",
    desc: "Data terbuka dan publikasi resmi.",
    url: "https://opendata.hstkab.go.id",
    photo: dataPhoto,
    big: false,
  },
  {
    title: "SIKENTAS",
    desc: "Pengentasan kemiskinan berbasis DTSEN.",
    url: "https://sikentas.hstkab.go.id/",
    photo: forestPhoto,
    big: false,
  },
  {
    title: "Bumi Murakata",
    desc: "Barabai di kaki Pegunungan Meratus.",
    url: "https://hstkab.go.id",
    photo: heroPhoto,
    big: false,
  },
];

export default function Berita() {
  return (
    <section id="berita" className="scroll-mt-40 bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <Reveal>
          <h2 className="text-5xl font-bold">Terbaru dari HST</h2>
          <p className="mt-3 max-w-2xl text-slate-400">
            Berita asli ada di situs resmi Pemkab HST. Tile di bawah ini
            mengarah ke sana, bukan judul karangan.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {tiles.map((t, i) => (
            <motion.a
              key={t.title}
              href={t.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.15) }}
              whileHover={{ y: -4 }}
              className={
                t.big
                  ? "relative min-h-72 overflow-hidden rounded-2xl md:col-span-2"
                  : "relative min-h-72 overflow-hidden rounded-2xl"
              }
            >
              <img src={t.photo} alt={t.title} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-black/55" />
              <div className="relative flex h-full flex-col justify-end p-6">
                <h3 className="text-2xl font-bold">{t.title}</h3>
                <p className="mt-2 text-slate-200">{t.desc}</p>
                <p className="mt-3 text-sm font-semibold text-sky-400">Buka →</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
