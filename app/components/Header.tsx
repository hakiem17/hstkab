"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Header transparan di atas hero gelap, jadi putih saat di-scroll,
// ala Jakarta Smart City. Plus dark mode asli dengan toggle.
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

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

  const links = [
    { href: "#berita", label: "Berita" },
    { href: "#program", label: "Layanan" },
    { href: "#kecamatan", label: "Kecamatan" },
    { href: "#data", label: "Data" },
  ];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        dark
          ? "bg-[#0a1628]/80 text-white shadow-lg shadow-black/40 backdrop-blur-xl border-b border-white/15"
          : scrolled
            ? "bg-white/70 text-[#0a1628] shadow-lg shadow-black/5 backdrop-blur-xl border-b border-white/40"
            : "bg-black/20 text-white backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#beranda" className="text-lg font-bold">
          Pemkab Hulu Sungai Tengah
        </a>
        <nav className="hidden gap-5 text-sm font-medium md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:opacity-70">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleDark}
            aria-label="Ganti mode gelap atau terang"
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors ${
              dark
                ? "bg-white text-[#0a1628] border-white"
                : scrolled
                  ? "border-slate-300 text-[#0a1628]"
                  : "border-white/40 text-white"
            }`}
          >
            {dark ? "☀ Terang" : "☾ Gelap"}
          </button>
          <a
            href="#program"
            className="hidden rounded-full bg-[#2563eb] px-4 py-1.5 text-sm font-semibold text-white md:inline-block"
          >
            Layanan
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Buka menu"
            className="rounded-full border border-white/40 px-3 py-1.5 text-sm font-semibold md:hidden"
          >
            Menu
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-white text-[#0a1628] dark:bg-[#0a1628] dark:text-white md:hidden"
          >
            <div className="flex flex-col px-4 pb-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-slate-100 py-3 font-medium dark:border-white/10"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
