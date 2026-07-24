import type { Metadata } from 'next';
import GalleryClientFilter from '@/components/GalleryClientFilter';

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore the vibrant life of our students in pictures. From rigorous academics to deep spiritual growth, see what makes MTSS unique.",
  openGraph: {
    title: "Gallery | MTSS Onike Yaba",
    description: "Explore the vibrant life of our students in pictures.",
  },
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] relative overflow-hidden">
      
      {/* --- DECORATIVE BACKGROUND GRADIENT --- */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[#3B2353]/5 via-[#A93226]/[0.02] to-transparent pointer-events-none z-0" />
      
      {/* Decorative Blur Orbs (Optional, adds a modern touch) */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-[#A93226]/5 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute top-[10%] left-[-5%] w-72 h-72 bg-[#3B2353]/5 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Increased top padding (pt-28) to give the hero text breathing room under the fixed navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-12 relative z-10">

        {/* --- ENHANCED HEADER --- */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-extrabold tracking-tight text-[#3B2353] mb-6">
            MTSS in <span className="text-[#A93226] relative inline-block">
              Pictures
              {/* Subtle underline accent */}
              <svg className="absolute w-full h-3 -bottom-1 sm:-bottom-2 left-0 text-[#A93226]/20" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0,10 Q50,20 100,10" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round"/>
              </svg>
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed font-medium">
            Explore the vibrant life of our students. From rigorous academics to deep spiritual growth, see what makes Mountain Top Secondary School unique.
          </p>
        </div>

        {/* --- GALLERY COMPONENT --- */}
        <GalleryClientFilter />

      </div>
    </main>
  );
}