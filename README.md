# Belajar Next.js — Konsep No. 1 (Umum)

Starter Next.js 16 + React 19 + Tailwind CSS 4 + motion.dev untuk Konsep No. 1
"Layar Penuh" (gelap sinematik ala Jakarta Smart City). Tanpa nama proyek,
isi contoh saja.

Animasi motion.dev dipakai secukupnya saja: Hero muncul pelan (0.4 detik),
section muncul sekali saat di-scroll, kartu layanan delay maksimal 0.15 detik.
Tanpa stagger panjang, tanpa hover membesar.

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Struktur

```
app/
  layout.tsx      -> kerangka HTML, judul, font
  page.tsx        -> susunan semua section, berurutan
  globals.css     -> Tailwind + warna dasar (navy gelap, putih, biru aksen)
  components/     -> satu file = satu section
  data/           -> isi contoh (berita, layanan, program, agenda)
public/images/    -> taruh foto asli di sini, ganti placeholder
```

## Catatan

- Semua teks dan angka di `app/data/` adalah CONTOH ISI, bukan data nyata.
  Ganti dengan data nyata saat dipakai untuk proyek sungguhan.
- Foto di komponen masih placeholder warna solid. Ganti dengan foto asli
  (foto gedung, staf, dan kegiatan nyata) supaya tidak terasa seperti AI.
- Ini starter belajar, bukan proyek lindungmas.
