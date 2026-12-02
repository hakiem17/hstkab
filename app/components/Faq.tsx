export default function Faq() {
  const faqs = [
    { q: "Apakah layanan ini gratis?", a: "Contoh jawaban: sebagian layanan gratis, sebagian berbayar sesuai ketentuan." },
    { q: "Bagaimana cara melapor?", a: "Contoh jawaban: isi form laporan, sertakan foto dan alamat lengkap." },
    { q: "Berapa lama prosesnya?", a: "Contoh jawaban: tergantung jenis layanan, umumnya 1-3 hari kerja." },
    { q: "Di mana saya bisa bertanya?", a: "Contoh jawaban: lewat hotline atau datang langsung ke loket layanan." },
  ];
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-4xl font-bold">Tanya Jawab</h2>
        <div className="mt-8 space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="rounded-2xl border border-slate-200 p-5">
              <summary className="cursor-pointer font-bold">{f.q}</summary>
              <p className="mt-2 text-slate-500">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
