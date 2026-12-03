import Header from "./components/Header";
import WeatherWidget from "./components/WeatherWidget";
import Hero from "./components/Hero";
import Berita from "./components/Berita";
import Programs from "./components/Programs";
import { LayananGrid, Umkm, AppBanner } from "./components/LayananExtra";
import {
  Pengumuman,
  Agenda,
  InformasiPublik,
  Galeri,
  DashboardBanner,
  Kontak,
  FloatingButtons,
} from "./components/InfoSections";
import Prinsip from "./components/Prinsip";
import Kecamatan from "./components/Kecamatan";
import OpenData from "./components/OpenData";
import Footer from "./components/Footer";

// Portal Pemkab HST — struktur mengikuti https://www.jogjaprov.go.id/ :
// header, cuaca, hero, layanan, UMKM, banner aplikasi, pengumuman,
// agenda, berita, informasi publik, galeri, dashboard, kontak.
// Tanpa Sambutan Bupati/Wakil Bupati. Tanpa judul/data karangan:
// section yang datanya belum ada tampil dengan keadaan kosong yang jujur.
export default function Home() {
  return (
    <main>
      <Header />
      <WeatherWidget />
      <Hero />
      <Programs />
      <LayananGrid />
      <Umkm />
      <AppBanner />
      <Pengumuman />
      <Agenda />
      <Berita />
      <InformasiPublik />
      <Galeri />
      <DashboardBanner />
      <Prinsip />
      <Kecamatan />
      <OpenData />
      <Kontak />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
