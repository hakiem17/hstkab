import { openDataMonthly, openDataSets } from "../data/content";
import Reveal from "./Reveal";

// Grafik batang SVG sederhana, dihitung dari data di content.ts.
// Total 9,8+10,6+11,2+12,4+13,3+13,9 = 71,2 ribu berkas. Contoh isi.
export default function OpenData() {
  const max = 15;
  return (
    <section id="data" className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">Data Terbuka</h2>
          <p className="mt-2 text-slate-500">Pengurusan selesai per bulan, dalam ribu berkas. Total Juli–Desember: 71,2 ribu. Contoh isi.</p>
        </Reveal>
        <div className="mt-8 flex items-end gap-4 rounded-2xl bg-white p-6" style={{ height: 220 }}>
          {openDataMonthly.map((d) => (
            <div key={d.month} className="flex flex-1 flex-col items-center justify-end">
              <span className="text-sm font-bold">{d.value}</span>
              <div className="mt-2 w-full rounded-t-lg bg-[#2563eb]" style={{ height: `${(d.value / max) * 140}px` }} />
              <span className="mt-2 text-sm text-slate-500">{d.month}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {openDataSets.map((d) => (
            <div key={d.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5">
              <p className="font-semibold">{d.title}</p>
              <span className="rounded-full bg-[#0a1628] px-4 py-2 text-sm font-semibold text-white">Unduh contoh</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
