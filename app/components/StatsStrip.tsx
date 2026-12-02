export default function StatsStrip() {
  // Angka di bawah ini CONTOH ISI, bukan data nyata.
  const stats = [
    { value: "128", label: "Layanan online (contoh)" },
    { value: "12 mnt", label: "Antrean rata-rata (contoh)" },
    { value: "96%", label: "Laporan selesai (contoh)" },
    { value: "24 jam", label: "Hotline (contoh)" },
  ];
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-4xl font-bold text-[#0a1628]">{s.value}</p>
            <p className="mt-1 text-sm text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
