"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Header mengikuti https://www.jogjaprov.go.id/ :
// BUKAN full width — header Jogja adalah pill mengambang:
// lebar ~78% layar, jarak ~11% di kiri-kanan, jarak 12px dari atas,
// sudut membulat ~20px, bayangan lembut, tidak menempel ke tepi.
// Di bawahnya ada pill pengumuman kedua dengan teks mengetik.
// Isi menu disesuaikan ke HST; tautan mengarah ke situs resmi
// hstkab.go.id sampai halaman dalamnya dibuat.
// (Satu perbedaan yang disengaja: header HST tetap menempel saat
// di-scroll supaya menu selalu terjangkau; header Jogja aslinya
// hilang saat di-scroll.)
const OFFICIAL = "https://hstkab.go.id";
const ANNOUNCE = "Temukan layanan publik dari Pemkab Hulu Sungai Tengah";

const menus = [
  { label: "Beranda", href: "#beranda", items: null as null | { label: string; href: string }[] },
  {
    label: "Profil",
    href: "#beranda",
    items: [
      { label: "Visi dan Misi", href: OFFICIAL },
      { label: "Sejarah", href: OFFICIAL },
      { label: "Lambang Daerah", href: OFFICIAL },
      { label: "Tugas dan Fungsi", href: OFFICIAL },
      { label: "Struktur Organisasi", href: OFFICIAL },
      { label: "Profil Bupati", href: OFFICIAL },
      { label: "Profil Wakil Bupati", href: OFFICIAL },
      { label: "Profil Sekretaris Daerah", href: OFFICIAL },
      { label: "OPD Pemkab HST", href: OFFICIAL },
    ],
  },
  {
    label: "PPID",
    href: "#beranda",
    items: [
      { label: "Profil PPID", href: OFFICIAL },
      { label: "Permohonan Informasi", href: OFFICIAL },
      { label: "Pengajuan Keberatan", href: OFFICIAL },
      { label: "Informasi Dikecualikan", href: OFFICIAL },
      { label: "Informasi Berkala", href: OFFICIAL },
      { label: "Informasi Serta Merta", href: OFFICIAL },
      { label: "Informasi Setiap Saat", href: OFFICIAL },
      { label: "Informasi Keuangan Daerah", href: OFFICIAL },
    ],
  },
  {
    label: "Informasi dan Berita",
    href: "#berita",
    items: [
      { label: "Berita", href: OFFICIAL },
      { label: "Agenda", href: OFFICIAL },
      { label: "Pengumuman", href: OFFICIAL },
      { label: "Direktori Informasi", href: OFFICIAL },
      { label: "Majalah", href: OFFICIAL },
      { label: "Galeri", href: OFFICIAL },
    ],
  },
  {
    label: "Layanan Publik",
    href: "#program",
    items: [
      { label: "Open Data HST", href: "https://opendata.hstkab.go.id" },
      { label: "SIKENTAS", href: "https://sikentas.hstkab.go.id/" },
      { label: "Portal Layanan Terintegrasi", href: OFFICIAL },
      { label: "E-Lapor", href: OFFICIAL },
      { label: "Kesehatan", href: OFFICIAL },
      { label: "Pendidikan", href: OFFICIAL },
      { label: "Kependudukan", href: OFFICIAL },
      { label: "Sosial", href: OFFICIAL },
      { label: "Pemerintahan", href: OFFICIAL },
      { label: "Layanan Satu Data", href: "https://opendata.hstkab.go.id" },
      { label: "Link Layanan", href: OFFICIAL },
      { label: "Lapor Hoax", href: OFFICIAL },
    ],
  },
];

export default function Header() {
  const [dark, setDark] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [langNote, setLangNote] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("hst-theme");
    const isDark =
      saved === "dark" ||
      (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    let i = 0;
    let timer: ReturnType<typeof setInterval>;
    const start = () => {
      timer = setInterval(() => {
        i += 1;
        setTyped(ANNOUNCE.slice(0, i));
        if (i >= ANNOUNCE.length) {
          clearInterval(timer);
          setTimeout(() => {
            i = 0;
            setTyped("");
            start();
          }, 3000);
        }
      }, 45);
    };
    start();
    return () => clearInterval(timer);
  }, []);

  function toggleDark() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("hst-theme", next ? "dark" : "light");
  }

  return (
    <div className="fixed left-0 right-0 top-0 z-50 flex flex-col items-center gap-2 px-2 pt-3">
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`relative z-10 w-[94%] rounded-[20px] shadow-lg backdrop-blur-xl sm:w-[88%] lg:w-[78%] lg:max-w-[1500px] ${
          dark
            ? "bg-navy/90 text-white shadow-black/40"
            : "bg-white/90 text-navy shadow-black/10"
        }`}
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
          <a href="#beranda" className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white dark:bg-white dark:text-navy">
              HST
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-bold tracking-wide">
                PORTAL PEMERINTAH DAERAH
              </span>
              <span className="block text-sm font-bold tracking-wide">
                KABUPATEN HULU SUNGAI TENGAH
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
            {menus.map((m) =>
              m.items ? (
                <div
                  key={m.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(m.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button className="flex items-center gap-1 py-2 hover:opacity-70">
                    {m.label} <span className="text-xs">▾</span>
                  </button>
                  <AnimatePresence>
                    {openMenu === m.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 rounded-2xl bg-white p-3 text-navy shadow-xl dark:bg-navy-light dark:text-white"
                      >
                        <div className="grid grid-cols-1 gap-1">
                          {m.items.map((it) => (
                            <a
                              key={it.label}
                              href={it.href}
                              target={it.href.startsWith("http") ? "_blank" : undefined}
                              rel="noreferrer"
                              className="rounded-xl px-3 py-2 hover:bg-powder dark:hover:bg-white/10"
                            >
                              {it.label}
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  key={m.label}
                  href={m.href}
                  className="border-b-2 border-accent py-2 font-bold text-accent dark:text-sky-400"
                >
                  {m.label}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleDark}
              aria-label="Ubah mode tampilan"
              className={`flex h-8 w-14 items-center rounded-full border px-1 transition-colors ${
                dark ? "justify-end bg-accent border-accent" : "justify-start bg-slate-200 border-slate-300"
              }`}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs text-navy">
                {dark ? "☀" : "☾"}
              </span>
            </button>
            <button
              onClick={() => {
                setLangNote(true);
                setTimeout(() => setLangNote(false), 3000);
              }}
              aria-label="Ubah ke Bahasa Inggris"
              className={`hidden rounded-full border px-3 py-1.5 text-sm font-semibold sm:inline-block ${
                dark ? "border-white/40 text-white" : "border-slate-300 text-navy"
              }`}
            >
              🌐 ID
            </button>
            <a
              href={OFFICIAL}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white sm:inline-block"
            >
              Masuk →
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Buka menu"
              className={`rounded-full border px-3 py-1.5 text-sm font-semibold lg:hidden ${
                dark ? "border-white/40 text-white" : "border-slate-300 text-navy"
              }`}
            >
              Menu
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden rounded-b-[20px] bg-white text-navy dark:bg-navy dark:text-white lg:hidden"
            >
              <div className="flex flex-col px-4 pb-4">
                {menus.map((m) => (
                  <div key={m.label} className="border-b border-slate-100 dark:border-white/10">
                    <p className="py-3 font-bold">{m.label}</p>
                    {m.items?.map((it) => (
                      <a
                        key={it.label}
                        href={it.href}
                        target={it.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="block py-2 pl-3 text-sm"
                      >
                        {it.label}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      <div
        className={`flex w-[94%] items-center gap-2 rounded-[20px] px-4 py-2 text-sm font-semibold shadow-md backdrop-blur-xl sm:w-[88%] lg:w-[78%] lg:max-w-[1500px] ${
          dark ? "bg-navy/90 text-white" : "bg-white/90 text-[#dc2626]"
        }`}
      >
        <span aria-hidden="true">📢</span>
        <span>
          {typed}
          <span className="animate-pulse">|</span>
        </span>
      </div>

      {langNote && (
        <div className="rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white shadow-lg">
          Versi Bahasa Inggris belum tersedia.
        </div>
      )}
    </div>
  );
}
