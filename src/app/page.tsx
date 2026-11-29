import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FounderMessage from '@/components/FounderMessage';
import Stats from '@/components/Stats';
import SchoolMissionVisionHistory from '@/components/SchoolMissionVisionHistory';
import Admissions from '@/components/Admissions';
import CampusGallery from '@/components/CampusGallery';
import Testimonials from '@/components/Testimonials';
import CiscoBadge from '@/components/CiscoBadge';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <FounderMessage />
      <Stats />
      <SchoolMissionVisionHistory />
      <Admissions />
      <CampusGallery />
      <Testimonials />
      <CiscoBadge />
      <Footer />
    </main>
  );
}