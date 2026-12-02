"use client";
import { useState } from "react";
import { prinsip } from "../data/content";

// Pita navy gelap dengan tab yang bisa diklik, ala 4 Principles Jakarta.
export default function Prinsip() {
  const [active, setActive] = useState(prinsip[0].id);
  const selected = prinsip.find((p) => p.id === active)!;
  return (
    <section className="bg-[#0a1628] text-white">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-5xl font-bold">4 Prinsip Kami</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {prinsip.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`rounded-full px-5 py-2 font-semibold ${
                active === p.id ? "bg-[#2563eb]" : "border border-white/40"
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>
        <div className="mt-8 rounded-2xl bg-[#12233d] p-8">
          <h3 className="text-3xl font-bold">{selected.title}</h3>
          <p className="mt-3 text-lg text-slate-300">{selected.desc}</p>
        </div>
      </div>
    </section>
  );
}
