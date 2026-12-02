export default function DownloadCta() {
  return (
    <section className="bg-[#2563eb] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold">Butuh bantuan cepat?</h2>
          <p className="mt-2 text-blue-100">Contoh: hubungi hotline 112 atau unduh aplikasinya.</p>
        </div>
        <a href="#layanan" className="rounded-full bg-white px-6 py-3 font-bold text-[#2563eb]">
          Mulai Urus Layanan
        </a>
      </div>
    </section>
  );
}
