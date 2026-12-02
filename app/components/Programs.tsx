"use client";
import { useState } from "react";
import { programs } from "../data/content";

export default function Programs() {
  const [active, setActive] = useState(programs[0].id);
  const selected = programs.find((p) => p.id === active)!;
  return (
    <section id="program" className="bg-[#0a1628] text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-4xl font-bold">Program Unggulan</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {programs.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`rounded-full px-5 py-2 font-semibold ${active === p.id ? "bg-[#2563eb]" : "border border-white/40"}`}
            >
              {p.title}
            </button>
          ))}
        </div>
        <div className="mt-6 rounded-2xl bg-[#12233d] p-6">
          <h3 className="text-2xl font-bold">{selected.title}</h3>
          <p className="mt-2 text-slate-300">{selected.desc}</p>
        </div>
      </div>
    </section>
  );
}
