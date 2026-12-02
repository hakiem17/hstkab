import { cityStatus } from "../data/content";
import Reveal from "./Reveal";

export default function CityStatus() {
  return (
    <section className="bg-[#0a1628] text-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Reveal>
          <h2 className="text-2xl font-bold">Kondisi Kota Hari Ini</h2>
          <p className="mt-1 text-sm text-slate-400">Contoh isi, bukan data nyata.</p>
        </Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {cityStatus.map((s) => (
            <div key={s.label} className="rounded-2xl bg-[#12233d] p-5">
              <p className="text-sm text-slate-400">{s.label}</p>
              <p className="mt-2 text-lg font-bold">{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
