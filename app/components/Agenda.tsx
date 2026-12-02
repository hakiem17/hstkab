import { agenda } from "../data/content";

export default function Agenda() {
  return (
    <section id="agenda" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-4xl font-bold">Agenda Terdekat</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {agenda.map((a) => (
            <div key={a.id} className="rounded-2xl border border-slate-200 p-6">
              <p className="text-sm font-semibold text-[#2563eb]">{a.date} — {a.time}</p>
              <h3 className="mt-2 text-lg font-bold">{a.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
