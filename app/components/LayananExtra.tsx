"use client";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";

// Layanan ala Jogja: kotak cari + tile ikon, di bawah Layanan Unggulan.
// Tautan nyata saja; tile lain mengarah ke Portal HST.
const tiles = [
  { label: "Open Data HST", href: "https://opendata.hstkab.go.id" },
  { label: "SIKENTAS", href: "https://sikentas.hstkab.go.id/" },
  { label: "Portal HST", href: "https://hstkab.go.id" },
  { label: "MCP Server", href: "https://opendata.hstkab.go.id" },
  { label: "Kesehatan", href: "https://hstkab.go.id" },
  { label: "Pendidikan", href: "https://hstkab.go.id" },
  { label: "Sosial", href: "https://hstkab.go.id" },
  { label: "Kependudukan", href: "https://hstkab.go.id" },
  { label: "Pemerintahan", href: "https://hstkab.go.id" },
  { label: "Layanan Satu Data", href: "https://opendata.hstkab.go.id" },
  { label: "E-Lapor", href: "https://hstkab.go.id" },
  { label: "CCTV", href: "https://hstkab.go.id" },
  { label: "Layanan Keuangan", href: "https://hstkab.go.id" },
  { label: "Jelajahi HST", href: "https://hstkab.go.id" },
  { label: "Lainnya", href: "https://hstkab.go.id" },
];

export function LayananGrid() {
  const [q, setQ] = useState("");
  // Pencarian dari hero meneruskan kata kuncinya ke kotak cari di sini.
  useEffect(() => {
    const onSearch = (e: Event) => {
      setQ((e as CustomEvent<string>).detail || "");
    };
    window.addEventListener("hst-layanan-search", onSearch);
    return () => window.removeEventListener("hst-layanan-search", onSearch);
  }, []);
  const filtered = tiles.filter((t) =>
    t.label.toLowerCase().includes(q.toLowerCase())
  );
  return (
    <section id="layanan" className="scroll-mt-40 bg-powder dark:bg-navy dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">Layanan Pemkab HST</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-300">
            Cari layanan publik Kabupaten Hulu Sungai Tengah.
          </p>
        </Reveal>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari layanan, contoh: Open Data"
          className="mt-6 w-full max-w-md rounded-full border border-slate-300 bg-white px-5 py-3 dark:border-white/20 dark:bg-navy-light dark:text-white"
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {filtered.map((t) => (
            <a
              key={t.label}
              href={t.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-6 text-center font-semibold hover:border-accent dark:border-white/10 dark:bg-navy-light"
            >
              {t.label}
            </a>
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full text-slate-500">
              Tidak ada layanan yang cocok. Coba kata lain.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

// UMKM HST: struktur Jogja, isi jujur — belum ada data produk di repo,
// jadi tampilkan keadaan kosong dengan tautan ke situs resmi.
export function Umkm() {
  return (
    <section className="bg-white dark:bg-navy dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">Produk UMKM HST</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-300">
            Dukung produk lokal UMKM Hulu Sungai Tengah.
          </p>
        </Reveal>
        <p className="mt-8 rounded-2xl border border-slate-200 bg-powder px-6 py-10 text-center text-slate-500 dark:border-white/10 dark:bg-navy-light dark:text-slate-300">
          Belum ada data produk UMKM di sini. Produk akan tampil setelah
          datanya tersedia dari OPD terkait.{" "}
          <a href="https://hstkab.go.id" target="_blank" rel="noreferrer" className="font-semibold text-accent dark:text-sky-400">
            Lihat di situs resmi →
          </a>
        </p>
      </div>
    </section>
  );
}

// Banner unduh aplikasi ala Jogja — HST belum punya aplikasi,
// jadi banner ini mengajak membuka Portal HST dari ponsel.
export function AppBanner() {
  return (
    <section className="bg-navy-light text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 text-center">
        <h2 className="text-3xl font-bold">
          Akses Portal HST kapan saja, dari ponsel Anda
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/80">
          Dapatkan informasi publik Kabupaten Hulu Sungai Tengah langsung
          dari ponsel Anda sekarang juga.
        </p>
        <a
          href="https://hstkab.go.id"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-bold text-navy-light"
        >
          Buka Portal HST →
        </a>
      </div>
    </section>
  );
}
