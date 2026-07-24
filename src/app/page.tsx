import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FounderMessage from '@/components/FounderMessage';
import Admissions from '@/components/Admissions';
import Footer from '@/components/Footer';
import CampusGallery from '@/components/CampusGallery';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import CiscoBadge from '@/components/CiscoBadge';
import BentoSpotlight from '@/components/CinematicSpotlight';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <FounderMessage />
      <Stats />
      {/* <BentoSpotlight/> */}
      <Admissions />
      <CampusGallery />
      <Testimonials />
      <CiscoBadge/>
      <Footer />
      
      {/* ❌ REMOVE <AnnouncementModal /> from here! */}
    </main>
  );
}