// CONTOH ISI — bukan data nyata. Ganti dengan data nyata saat dipakai.
export const services = [
  { id: "ktp", title: "Layanan Administrasi", desc: "Contoh: pengurusan dokumen kependudukan.", syarat: ["KTP asli", "Kartu keluarga", "Surat pengantar RT"] },
  { id: "izin", title: "Perizinan Usaha", desc: "Contoh: pengajuan izin usaha mikro.", syarat: ["KTP", "Foto tempat usaha", "Nomor induk berusaha"] },
  { id: "lapor", title: "Laporan Warga", desc: "Contoh: laporan jalan rusak dan kebersihan.", syarat: ["Foto lokasi", "Alamat lengkap", "Nomor HP"] },
  { id: "bantuan", title: "Bantuan Sosial", desc: "Contoh: pengecekan penerima bantuan.", syarat: ["KTP", "Kartu keluarga"] },
  { id: "kesehatan", title: "Layanan Kesehatan", desc: "Contoh: jadwal posyandu dan puskesmas.", syarat: ["KTP", "Kartu BPJS bila ada"] },
  { id: "pendidikan", title: "Layanan Pendidikan", desc: "Contoh: informasi beasiswa daerah.", syarat: ["KTP", "Rapor atau ijazah"] },
];

export const news = [
  { id: 1, tag: "PROGRAM UNGGULAN", title: "Contoh berita utama: layanan digital kini bisa diurus dari HP", date: "2 Desember 2026" },
  { id: 2, tag: "PEMERINTAHAN", title: "Contoh berita: command center kini memantau layanan 24 jam", date: "1 Desember 2026" },
  { id: 3, tag: "KEGIATAN", title: "Contoh berita: sosialisasi layanan digital di 5 kecamatan", date: "28 November 2026" },
  { id: 4, tag: "PENGUMUMAN", title: "Contoh berita: jadwal layanan selama libur akhir tahun", date: "27 November 2026" },
  { id: 5, tag: "PROGRAM UNGGULAN", title: "Contoh berita: 128 layanan kini bisa diurus daring", date: "25 November 2026" },
  { id: 6, tag: "KEGIATAN", title: "Contoh berita: pelatihan operator layanan di 11 kecamatan", date: "22 November 2026" },
  { id: 7, tag: "PEMERINTAHAN", title: "Contoh berita: evaluasi layanan bulanan November", date: "20 November 2026" },
];

export const programs = [
  { id: "data", title: "Ekosistem Data Daerah", desc: "Contoh: satu data untuk semua layanan." },
  { id: "akademi", title: "Akademi Digital", desc: "Contoh: pelatihan digital untuk warga dan ASN." },
  { id: "command", title: "Command Center", desc: "Contoh: ruang kendali layanan dan pengaduan." },
  { id: "hotline", title: "Hotline Layanan", desc: "Contoh: pusat bantuan telepon 24 jam." },
];

// CONTOH ISI — bukan data nyata.
export const cityStatus = [
  { label: "Cuaca", value: "24°C Hujan Ringan" },
  { label: "Kualitas udara", value: "Baik (AQI 42)" },
  { label: "Lalu lintas", value: "Lancar" },
  { label: "Muka air sungai", value: "Normal" },
];

export const trackingExamples: Record<string, { title: string; steps: string[]; done: number }> = {
  "PW-1042": { title: "Contoh: Pengurusan dokumen", steps: ["Diterima", "Diverifikasi", "Diproses", "Selesai"], done: 3 },
  "LP-2210": { title: "Contoh: Laporan warga", steps: ["Diterima", "Diteruskan ke OPD", "Ditindaklanjuti", "Selesai"], done: 2 },
  "PW-0871": { title: "Contoh: Perizinan usaha", steps: ["Diterima", "Diverifikasi", "Diproses", "Selesai"], done: 4 },
};

export const openDataMonthly = [
  { month: "Jul", value: 9.8 },
  { month: "Agu", value: 10.6 },
  { month: "Sep", value: 11.2 },
  { month: "Okt", value: 12.4 },
  { month: "Nov", value: 13.3 },
  { month: "Des", value: 13.9 },
];

export const openDataSets = [
  { id: "layanan", title: "Contoh dataset: layanan selesai per bulan" },
  { id: "pengaduan", title: "Contoh dataset: pengaduan per kecamatan" },
  { id: "anggaran", title: "Contoh dataset: realisasi anggaran layanan" },
  { id: "kunjungan", title: "Contoh dataset: kunjungan layanan per bulan" },
];

export const agenda = [
  { id: 1, date: "3 Des 2026", title: "Contoh: Sosialisasi layanan digital", time: "09.00 WIB" },
  { id: 2, date: "5 Des 2026", title: "Contoh: Musyawarah layanan warga", time: "13.00 WIB" },
  { id: 3, date: "10 Des 2026", title: "Contoh: Pelatihan operator layanan", time: "08.00 WIB" },
  { id: 4, date: "17 Des 2026", title: "Contoh: Evaluasi layanan bulanan", time: "10.00 WIB" },
];
