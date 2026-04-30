import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import UnterkunftsartenSection from '@/components/UnterkunftsartenSection';
import FeaturedListings from '@/components/FeaturedListings';
import GalerieSection from '@/components/GalerieSection';
import PreisSection from '@/components/PreisSection';
import BewertungenSection from '@/components/BewertungenSection';
import BuchungsSection from '@/components/BuchungsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <UnterkunftsartenSection />
        <FeaturedListings />
        <GalerieSection />
        <PreisSection />
        <BewertungenSection />
        <BuchungsSection />
      </main>
      <Footer />
    </>
  );
}
