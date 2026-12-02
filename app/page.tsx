import Header from "./components/Header";
import Hero from "./components/Hero";
import NewsMosaic from "./components/NewsMosaic";
import StatsStrip from "./components/StatsStrip";
import Services from "./components/Services";
import Programs from "./components/Programs";
import Agenda from "./components/Agenda";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import DownloadCta from "./components/DownloadCta";
import Footer from "./components/Footer";

// Susunan halaman = urutan komponen di bawah ini.
// Mau pindah section? Pindah barisnya saja di sini.
export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <NewsMosaic />
      <StatsStrip />
      <Services />
      <Programs />
      <Agenda />
      <Testimonials />
      <Faq />
      <DownloadCta />
      <Footer />
    </main>
  );
}
