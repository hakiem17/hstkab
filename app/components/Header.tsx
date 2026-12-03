"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Header mengikuti susunan menu https://www.jogjaprov.go.id/ :
// Beranda, Profil, PPID, Informasi dan Berita, Layanan Publik,
// plus toggle dark mode, bahasa ID, dan tombol Masuk.
// Isi dropdown disesuaikan ke HST; tautan mengarah ke situs resmi
// hstkab.go.id sampai halaman dalamnya dibuat.
const OFFICIAL = "https://hstkab.go.id";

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
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("hst-theme");
    const isDark =
      saved === "dark" ||
      (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggleDark() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("hst-theme", next ? "dark" : "light");
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        dark
          ? "bg-[#0A1128]/80 text-white shadow-lg shadow-black/40 backdrop-blur-xl border-b border-white/15"
          : `bg-white/80 text-[#0A1128] backdrop-blur-xl border-b border-white/40 ${
              scrolled ? "shadow-lg shadow-black/5" : ""
            }`
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <a href="#beranda" className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0A1128] text-sm font-bold text-white dark:bg-white dark:text-[#0A1128]">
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
                      className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 rounded-2xl bg-white p-3 text-[#0A1128] shadow-xl dark:bg-[#1C3782] dark:text-white"
                    >
                      <div className="grid grid-cols-1 gap-1">
                        {m.items.map((it) => (
                          <a
                            key={it.label}
                            href={it.href}
                            target={it.href.startsWith("http") ? "_blank" : undefined}
                            rel="noreferrer"
                            className="rounded-xl px-3 py-2 hover:bg-[#E8EFFF] dark:hover:bg-white/10"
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
                className="border-b-2 border-[#4379F2] py-2 font-bold text-[#4379F2] dark:text-sky-400"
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
              dark ? "justify-end bg-[#4379F2] border-[#4379F2]" : "justify-start bg-slate-200 border-slate-300"
            }`}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs text-[#0A1128]">
              {dark ? "☀" : "☾"}
            </span>
          </button>
          <button
            aria-label="Ubah ke Bahasa Inggris"
            className={`hidden rounded-full border px-3 py-1.5 text-sm font-semibold sm:inline-block ${
              dark ? "border-white/40 text-white" : "border-slate-300 text-[#0A1128]"
            }`}
          >
            🌐 ID
          </button>
          <a
            href={OFFICIAL}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-[#4379F2] px-5 py-2 text-sm font-semibold text-white sm:inline-block"
          >
            Masuk →
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Buka menu"
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold lg:hidden ${
              dark ? "border-white/40 text-white" : "border-slate-300 text-[#0A1128]"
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
            className="overflow-hidden bg-white text-[#0A1128] dark:bg-[#0A1128] dark:text-white lg:hidden"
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
  );
}
