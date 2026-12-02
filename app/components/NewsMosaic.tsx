"use client";
import { useState } from "react";
import { news } from "../data/content";
import Reveal from "./Reveal";

export default function NewsMosaic() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? news : news.slice(0, 4);
  return (
    <section id="berita" className="bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="text-4xl font-bold">Terbaru dari Kami</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {visible.map((item, i) => (
            <article
              key={item.id}
              className={i === 0 ? "rounded-2xl bg-[#12233d] p-6 md:col-span-2" : "rounded-2xl bg-[#12233d] p-6"}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">{item.tag}</p>
              <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
              <p className="mt-3 text-sm text-slate-400">{item.date}</p>
            </article>
          ))}
        </div>
        {!showAll && (
          <button onClick={() => setShowAll(true)} className="mt-8 rounded-full bg-white px-6 py-3 font-semibold text-black">
            Muat 3 kabar lainnya
          </button>
        )}
      </div>
    </section>
  );
}
