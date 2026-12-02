export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 border-b border-slate-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#beranda" className="text-lg font-bold text-[#0a1628]">
          Layanan Digital
        </a>
        <nav className="flex gap-5 text-sm font-medium">
          <a href="#berita">Berita</a>
          <a href="#layanan">Layanan</a>
          <a href="#program">Program</a>
          <a href="#lacak">Lacak</a>
          <a href="#data">Data</a>
          <a href="#agenda">Agenda</a>
          <a href="#faq">Tanya Jawab</a>
        </nav>
      </div>
    </header>
  );
}
