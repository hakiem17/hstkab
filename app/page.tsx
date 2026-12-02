import Header from "./components/Header";
import Hero from "./components/Hero";
import StatsStrip from "./components/StatsStrip";
import Services from "./components/Services";
import Kecamatan from "./components/Kecamatan";
import OpenData from "./components/OpenData";
import Footer from "./components/Footer";

// Portal Pemkab HST — landing dulu.
// Tanpa Sambutan Bupati/Wakil Bupati, sesuai permintaan Kiem.
// Tanpa isi contoh: semua angka di content.ts bersumber nyata.
export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <StatsStrip />
      <Services />
      <Kecamatan />
      <OpenData />
      <Footer />
    </main>
  );
}
