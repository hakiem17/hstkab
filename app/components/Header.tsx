export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 border-b border-slate-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#beranda" className="text-lg font-bold text-[#0a1628]">
          Pemkab Hulu Sungai Tengah
        </a>
        <nav className="flex gap-5 text-sm font-medium">
          <a href="#berita">Berita</a>
          <a href="#program">Layanan</a>
          <a href="#kecamatan">Kecamatan</a>
          <a href="#data">Data</a>
        </nav>
      </div>
    </header>
  );
}
