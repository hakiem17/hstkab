export default function Footer() {
  return (
    <footer className="bg-[#0A0F0D] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-lg font-bold text-white">Pemerintah Kabupaten Hulu Sungai Tengah</p>
        <p className="mt-2 text-sm">Jl. Perwira No. 1, Barabai Selatan, Kabupaten Hulu Sungai Tengah, Kalimantan Selatan 71315</p>
        <p className="mt-2 text-sm">
          Situs resmi:{" "}
          <a href="https://hstkab.go.id" target="_blank" rel="noreferrer" className="text-white underline">
            hstkab.go.id
          </a>
        </p>
        <p className="mt-6 text-xs text-slate-500">© 2026 — Portal Pemkab HST, dibangun di repo hakiem17/hstkab.</p>
      </div>
    </footer>
  );
}
