"use client";
import { useState } from "react";
import { layanan } from "../data/content";

// Layanan unggulan ala JAKI: foto besar di kiri, tab di kanan.
// Semua layanan tautan nyata.
export default function Programs() {
  const [active, setActive] = useState(layanan[0].id);
  const selected = layanan.find((p) => p.id === active)!;
  return (
    <section id="program" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-5xl font-bold text-[#0a1628]">Layanan Unggulan</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <img src={selected.photo} alt={selected.title} className="h-full w-full object-cover" />
          </div>
          <div>
            <div className="flex flex-wrap gap-3">
              {layanan.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActive(p.id)}
                  className={`rounded-full px-5 py-2 font-semibold ${
                    active === p.id
                      ? "bg-[#2563eb] text-white"
                      : "border border-slate-300 text-[#0a1628]"
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>
            <h3 className="mt-6 text-3xl font-bold text-[#0a1628]">{selected.title}</h3>
            <p className="mt-3 text-lg text-slate-600">{selected.desc}</p>
            <a
              href={selected.url}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-full bg-[#0a1628] px-6 py-3 font-semibold text-white"
            >
              Buka {selected.url.replace("https://", "")} →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
