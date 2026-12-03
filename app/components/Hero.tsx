"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Hero ala https://www.jogjaprov.go.id/ : dua kolom, teks rata kiri.
// Kiri: judul besar dua baris, subjudul, kotak cari layanan, dan
// baris Layanan Populer yang berjalan. Kanan: carousel 4 slide
// yang berganti sendiri tiap 7 detik, dengan panah dan dot.
// WARNA HERO MENGIKUTI JOGJA (bukan palet Royal Sapphire):
// latar off-white, teks hitam pekat, "Publik" dan tombol cari
// merah marun khas Jogja. Dark mode tetap navy seperti sebelumnya.
const popular = [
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
  { label: "Dokumen Publik", href: "https://hstkab.go.id" },
  { label: "Profil Pemimpin Daerah", href: "https://hstkab.go.id" },
  { label: "Agenda", href: "https://hstkab.go.id" },
  { label: "PPID", href: "https://hstkab.go.id" },
];

const slides = [
  {
    title: "Wujudkan HST Lebih Baik Bersama E-Lapor",
    desc: "Platform pengaduan digital yang cepat, transparan, dan terpercaya untuk masyarakat Hulu Sungai Tengah.",
    badge: "Aduan Anda, Perubahan untuk Kita Semua!",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=80&auto=format&fit=crop",
    alt: "Pegunungan Meratus, Barabai — foto ilustrasi",
    href: "https://hstkab.go.id",
  },
  {
    title: "SIKENTAS — Layanan untuk Setiap Kehidupan Anda",
    desc: "Sistem Kendali Pengentasan Kemiskinan berbasis DTSEN, dikelola DiskominfoSP sebagai Walidata.",
    badge: "Untuk Setiap Tahap Kehidupan",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=80&auto=format&fit=crop",
    alt: "Dashboard data — foto ilustrasi",
    href: "https://sikentas.hstkab.go.id/",
  },
  {
    title: "Open Data HST",
    desc: "301 dataset dari 34 instansi, dengan 6 MCP Tools untuk akses data terbuka.",
    badge: "Mudah Diakses Kapan Saja",
    img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1400&q=80&auto=format&fit=crop",
    alt: "Hutan Meratus — foto ilustrasi",
    href: "https://opendata.hstkab.go.id",
  },
  {
    title: "Bumi Murakata",
    desc: "Barabai, Kalimantan Selatan. Di kaki Pegunungan Meratus, 11 kecamatan, 161 desa dan 8 kelurahan.",
    badge: "Selamat Datang di Bumi Murakata",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80&auto=format&fit=crop",
    alt: "Kantor pemerintahan — foto ilustrasi",
    href: "https://hstkab.go.id",
  },
];

export default function Hero() {
  const [q, setQ] = useState("");
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, []);

  const filtered = popular.filter((p) =>
    p.label.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <section id="beranda" className="scroll-mt-40 bg-[#FCFAF7] pt-16 text-[#1A1A1A] dark:bg-navy dark:text-white">
      <div className="mx-auto grid w-[94%] gap-10 px-4 py-14 sm:w-[88%] md:grid-cols-2 md:items-center lg:w-[78%] lg:max-w-[1500px] lg:px-6">
        <div>
          <h1 className="text-6xl font-bold leading-[1.05] md:text-7xl">
            Layanan
            <br />
            <span className="text-[#8C1D2F] dark:text-sky-400">Publik</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-[#333333] dark:text-white/85">
            Selamat Datang, Dapatkan layanan publik untuk memenuhi kebutuhan
            masyarakat Hulu Sungai Tengah dengan mudah.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.dispatchEvent(
                new CustomEvent("hst-layanan-search", { detail: q })
              );
              document
                .getElementById("layanan")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mt-6 flex max-w-md items-center rounded-full bg-white p-1.5 shadow-md"
          >
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Telusuri layanan di sini..."
              className="w-full bg-transparent px-4 py-2 text-navy outline-none placeholder:text-slate-400"
            />
            <button
              type="submit"
              aria-label="Cari layanan"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#8C1D2F] text-lg font-bold text-white"
            >
              ⌕
            </button>
          </form>
          {q && (
            <div className="mt-3 flex max-w-md flex-wrap gap-2">
              {filtered.map((p) => (
                <a
                  key={p.label}
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-[#333333] shadow dark:bg-navy-light dark:text-white"
                >
                  {p.label} ↗
                </a>
              ))}
              {filtered.length === 0 && (
                <p className="text-sm text-neutral-500 dark:text-white/70">
                  Tidak ada layanan yang cocok.
                </p>
              )}
            </div>
          )}
          <p className="mt-8 font-bold">Layanan Populer</p>
          <div className="relative mt-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
            <div className="flex w-max animate-[marquee_30s_linear_infinite] gap-2 hover:[animation-play-state:paused]">
              {[...popular, ...popular].map((p, i) => (
                <a
                  key={`${p.label}-${i}`}
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-bold text-[#333333] shadow dark:bg-navy-light dark:text-white"
                >
                  {p.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative h-[420px] overflow-hidden rounded-3xl shadow-xl md:h-[520px]">
          <AnimatePresence mode="wait">
            <motion.a
              key={slide}
              href={slides[slide].href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 block"
            >
              <img
                src={slides[slide].img}
                alt={slides[slide].alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-navy/55" />
              <div className="absolute inset-x-0 bottom-0 p-6 pb-20 text-white">
                <span className="inline-block rounded-full bg-[#8C1D2F] px-3 py-1 text-xs font-bold text-white">
                  {slides[slide].badge}
                </span>
                <h2 className="mt-3 text-2xl font-bold leading-snug md:text-3xl">
                  {slides[slide].title}
                </h2>
                <p className="mt-2 max-w-lg text-white/85">
                  {slides[slide].desc}
                </p>
              </div>
            </motion.a>
          </AnimatePresence>
          <button
            onClick={() => setSlide((slide - 1 + slides.length) % slides.length)}
            aria-label="Slide sebelumnya"
            className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-xl font-bold text-navy"
          >
            ‹
          </button>
          <button
            onClick={() => setSlide((slide + 1) % slides.length)}
            aria-label="Slide berikutnya"
            className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-xl font-bold text-navy"
          >
            ›
          </button>
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                aria-label={`Ke slide ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  i === slide ? "w-8 bg-white" : "w-2.5 bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
