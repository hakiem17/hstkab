"use client";
import { useState } from "react";
import { trackingExamples } from "../data/content";
import Reveal from "./Reveal";

// Lacak contoh saja, in-memory, tanpa penyimpanan apa pun.
export default function Tracking() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const found = result ? trackingExamples[result] : null;

  function check(value: string) {
    const key = value.trim().toUpperCase();
    setCode(value);
    setResult(trackingExamples[key] ? key : "TIDAK_DITEMUKAN");
  }

  return (
    <section id="lacak" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">Lacak Pengurusan &amp; Laporan</h2>
          <p className="mt-2 text-slate-500">Masukkan kode contoh, atau klik salah satu kode di bawah. Contoh isi.</p>
        </Reveal>
        <div className="mt-6 flex flex-wrap gap-3">
          <input
            value={code}
            onChange={(e) => check(e.target.value)}
            placeholder="Contoh: PW-1042"
            className="rounded-full border border-slate-300 px-5 py-3"
          />
          {Object.keys(trackingExamples).map((k) => (
            <button key={k} onClick={() => check(k)} className="rounded-full bg-[#0a1628] px-5 py-3 font-semibold text-white">
              {k}
            </button>
          ))}
        </div>
        {result === "TIDAK_DITEMUKAN" && code.trim() !== "" && (
          <p className="mt-6 rounded-2xl bg-slate-100 p-5">Kode tidak ditemukan. Coba kode contoh di atas.</p>
        )}
        {found && result && (
          <div className="mt-6 rounded-2xl bg-[#0a1628] p-6 text-white">
            <h3 className="text-xl font-bold">{result} — {found.title}</h3>
            <ol className="mt-4 space-y-2">
              {found.steps.map((step, i) => (
                <li key={step} className={i < found.done ? "font-semibold" : "text-slate-400"}>
                  {i < found.done ? "✓ " : "○ "}{step}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
