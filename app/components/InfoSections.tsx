"use client";
import { useState } from "react";
import Reveal from "./Reveal";

const OFFICIAL = "https://hstkab.go.id";

// Pengumuman ala Jogja: daftar bertanggal. Isi HST belum tersedia
// di repo, jadi tampilkan keadaan kosong yang jujur, bukan karangan.
export function Pengumuman() {
  return (
    <section className="bg-white dark:bg-[#0A0F0D] dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">Pengumuman Terbaru</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-300">
            Akses pengumuman terbaru di sini.
          </p>
        </Reveal>
        <p className="mt-8 rounded-2xl border border-slate-200 bg-[#F4FCE3] px-6 py-10 text-center text-slate-500 dark:border-white/10 dark:bg-[#1B2D24] dark:text-slate-300">
          Belum ada pengumuman di sini. Pengumuman resmi ada di{" "}
          <a href={OFFICIAL} target="_blank" rel="noreferrer" className="font-semibold text-[#1B2D24] dark:text-[#A3E635]">
            hstkab.go.id →
          </a>
        </p>
      </div>
    </section>
  );
}

// Agenda ala Jogja: tab filter + kalender bulan Desember 2026.
// Tidak ada agenda yang dijadwalkan untuk tanggal yang dipilih.
export function Agenda() {
  const [tab, setTab] = useState("Semua Agenda");
  const [day, setDay] = useState(3);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <section className="bg-[#F4FCE3] dark:bg-[#0A0F0D] dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">Jelajahi Agenda HST</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-300">
            Temukan agenda publik dan agenda pimpinan daerah.
          </p>
        </Reveal>
        <div className="mt-6 flex gap-2">
          {["Semua Agenda", "Agenda HST", "Agenda Pimpinan"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                tab === t ? "bg-[#A3E635] text-[#0A0F0D]" : "border border-slate-300 dark:border-white/20"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center dark:border-white/10 dark:bg-[#1B2D24]">
            <p className="text-lg font-bold">Belum ada agenda pada tanggal ini</p>
            <p className="mt-2 text-slate-500 dark:text-slate-300">
              Tidak ada agenda yang terjadwal untuk {day} Desember 2026
              ({tab}). Pilih tanggal lain di kalender.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-6 dark:border-white/10 dark:bg-[#1B2D24]">
            <p className="font-bold">Kalender Agenda HST — Desember 2026</p>
            <div className="mt-4 grid grid-cols-7 gap-1 text-center text-sm">
              {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => (
                <span key={d} className="font-semibold text-slate-400">{d}</span>
              ))}
              {days.map((d) => (
                <button
                  key={d}
                  onClick={() => setDay(d)}
                  className={`rounded-full py-2 ${
                    day === d ? "bg-[#A3E635] font-bold text-[#0A0F0D]" : "hover:bg-[#F4FCE3] dark:hover:bg-white/10"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Informasi Publik ala Jogja: foto besar + tile yang bisa diklik.
export function InformasiPublik() {
  const tiles = [
    { label: "Open Data HST", desc: "301 dataset, 34 instansi", href: "https://opendata.hstkab.go.id" },
    { label: "SIKENTAS", desc: "Sistem Kendali Pengentasan Kemiskinan", href: "https://sikentas.hstkab.go.id/" },
    { label: "MCP Server", desc: "6 MCP Tools Open Data HST", href: "https://opendata.hstkab.go.id" },
    { label: "E-Lapor", desc: "Sampaikan pengaduan ke Pemkab HST", href: OFFICIAL },
    { label: "Portal HST", desc: "Portal resmi Pemkab HST", href: OFFICIAL },
  ];
  return (
    <section className="bg-white dark:bg-[#0A0F0D] dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">Akses Informasi Publik Seputar HST</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-300">
            Dapatkan informasi data layanan kependudukan warga Hulu Sungai Tengah.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80&auto=format&fit=crop"
            alt="Pegunungan Meratus, Barabai — foto ilustrasi"
            className="h-64 w-full rounded-2xl object-cover md:h-full"
            loading="lazy"
          />
          <div className="grid gap-4">
            {tiles.map((t) => (
              <a
                key={t.label}
                href={t.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-slate-200 px-5 py-4 hover:border-[#A3E635] dark:border-white/10 dark:bg-[#1B2D24]"
              >
                <p className="font-bold">{t.label} →</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">{t.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Galeri ala Jogja: carousel foto. Foto resmi Pemkab belum ada,
// jadi pakai foto ilustrasi yang sudah ada di repo, diberi label.
export function Galeri() {
  const photos = [
    { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80&auto=format&fit=crop", title: "Pegunungan Meratus, Barabai" },
    { src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80&auto=format&fit=crop", title: "Hutan Meratus, Hulu Sungai Tengah" },
    { src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80&auto=format&fit=crop", title: "Kantor Pemerintahan, Barabai" },
  ];
  return (
    <section className="bg-[#F4FCE3] dark:bg-[#0A0F0D] dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">Galeri & Foto Kegiatan</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-300">
            Foto ilustrasi Barabai dan Pegunungan Meratus — foto resmi
            Pemkab akan menggantikannya.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {photos.map((p) => (
            <figure key={p.title} className="overflow-hidden rounded-2xl bg-white dark:bg-[#1B2D24]">
              <img src={p.src} alt={p.title} className="h-56 w-full object-cover" loading="lazy" />
              <figcaption className="px-4 py-3 font-semibold">{p.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// Banner dashboard ala Jogja.
export function DashboardBanner() {
  return (
    <section className="relative overflow-hidden bg-[#0A0F0D] text-white">
      <img
        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80&auto=format&fit=crop"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        loading="lazy"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-20 text-center">
        <h2 className="text-4xl font-bold">Dashboard Informasi Publik</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/80">
          Dapatkan informasi melalui dashboard data terbuka Kabupaten Hulu
          Sungai Tengah.
        </p>
        <a
          href="https://opendata.hstkab.go.id"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-block rounded-full bg-[#A3E635] px-6 py-3 font-bold text-[#0A0F0D]"
        >
          LIHAT DASHBOARD
        </a>
      </div>
    </section>
  );
}

// Kontak ala Jogja: kartu kontak + formulir. Alamat nyata HST;
// telepon dan email tidak diisi karena belum terverifikasi.
export function Kontak() {
  const [sent, setSent] = useState(false);
  return (
    <section className="bg-white dark:bg-[#0A0F0D] dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">Hubungi Kami</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-300">
            Hubungi kami melalui berbagai kanal komunikasi.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 px-6 py-6 dark:border-white/10 dark:bg-[#1B2D24]">
            <p className="font-bold">Informasi Kontak</p>
            <p className="mt-3">
              Alamat: Jl. Perwira No. 1, Barabai Selatan, 71315
            </p>
            <p className="mt-2 text-slate-500 dark:text-slate-300">
              Telepon dan email: belum terverifikasi, akan ditambahkan
              setelah dikonfirmasi.
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Jl.+Perwira+No.+1+Barabai+Hulu+Sungai+Tengah"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block font-semibold text-[#A3E635]"
            >
              Lihat di Google Maps →
            </a>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-2xl border border-slate-200 px-6 py-6 dark:border-white/10 dark:bg-[#1B2D24]"
          >
            <p className="font-bold">Masih punya pertanyaan?</p>
            <input required placeholder="Nama Lengkap" className="mt-4 w-full rounded-xl border border-slate-300 px-4 py-3 dark:border-white/20 dark:bg-[#0A0F0D] dark:text-white" />
            <input required type="email" placeholder="Alamat Email" className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 dark:border-white/20 dark:bg-[#0A0F0D] dark:text-white" />
            <textarea required placeholder="Pesan" rows={4} className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 dark:border-white/20 dark:bg-[#0A0F0D] dark:text-white" />
            <button type="submit" className="mt-4 rounded-full bg-[#A3E635] px-6 py-3 font-bold text-[#0A0F0D]">
              Kirim Pesan
            </button>
            {sent && (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">
                Formulir ini belum terhubung ke server. Pesan Anda belum
                terkirim — hubungi Pemkab HST lewat situs resmi.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

// Tombol melayang ala Jogja: Aduan Warga, Aksesibilitas, kembali ke atas.
export function FloatingButtons() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-2">
      <a
        href={OFFICIAL}
        target="_blank"
        rel="noreferrer"
        className="rounded-full bg-[#A3E635] px-4 py-2 text-sm font-bold text-[#0A0F0D] shadow-lg"
      >
        Aduan Warga
      </a>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#0A0F0D] shadow-lg dark:bg-[#1B2D24] dark:text-white"
      >
        ↑ Kembali ke atas
      </button>
    </div>
  );
}
