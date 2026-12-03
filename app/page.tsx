import Header from "./components/Header";
import WeatherWidget from "./components/WeatherWidget";
import Hero from "./components/Hero";
import Berita from "./components/Berita";
import Programs from "./components/Programs";
import Prinsip from "./components/Prinsip";
import Kecamatan from "./components/Kecamatan";
import OpenData from "./components/OpenData";
import Footer from "./components/Footer";

// Portal Pemkab HST — struktur Konsep No. 1 ala Jakarta Smart City:
// hero foto full-screen, mosaik berita pita hitam, layanan unggulan
// dengan foto, 4 prinsip pita navy, lalu kecamatan dan data terbuka.
// Tanpa Sambutan Bupati/Wakil Bupati. Tanpa judul berita karangan.
export default function Home() {
  return (
    <main>
      <Header />
      <WeatherWidget />
      <Hero />
      <Berita />
      <Programs />
      <Prinsip />
      <Kecamatan />
      <OpenData />
      <Footer />
    </main>
  );
}
