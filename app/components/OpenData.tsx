import { openData } from "../data/content";
import Reveal from "./Reveal";

// Angka dari Kiem: 301 dataset, 34 instansi, 6 MCP Tools.
export default function OpenData() {
  return (
    <section id="data" className="bg-[#0a1628] text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">Data Terbuka HST</h2>
          <p className="mt-2 text-slate-300">
            Data terbuka Kabupaten Hulu Sungai Tengah, via Open Data HST.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {openData.map((d) => (
            <div key={d.label} className="rounded-2xl bg-[#12233d] p-6">
              <p className="text-4xl font-bold">{d.value}</p>
              <p className="mt-1 text-sm text-slate-400">{d.label}</p>
            </div>
          ))}
        </div>
        <a
          href="https://opendata.hstkab.go.id"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block rounded-full bg-[#2563eb] px-6 py-3 font-semibold"
        >
          Buka opendata.hstkab.go.id →
        </a>
      </div>
    </section>
  );
}
