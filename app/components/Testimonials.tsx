export default function Testimonials() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-4xl font-bold">Suara Warga</h2>
        <p className="mt-2 text-slate-500">Kutipan contoh, ganti dengan testimoni nyata.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <blockquote className="rounded-2xl bg-white p-6 border border-slate-200">“Contoh: mengurus dokumen jadi lebih cepat.”</blockquote>
          <blockquote className="rounded-2xl bg-white p-6 border border-slate-200">“Contoh: petugasnya ramah dan jelas.”</blockquote>
          <blockquote className="rounded-2xl bg-white p-6 border border-slate-200">“Contoh: bisa lapor dari HP tanpa antre.”</blockquote>
        </div>
      </div>
    </section>
  );
}
