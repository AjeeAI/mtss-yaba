import type { Metadata } from 'next';
import GalleryClientFilter from '@/components/GalleryClientFilter';
import { Sparkles, Video, Camera, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: "Gallery | Mountain Top Schools",
  description: "Explore the vibrant life of our students in pictures and videos. From rigorous academics to deep spiritual growth, see what makes Mountain Top Schools unique.",
  openGraph: {
    title: "Gallery | Mountain Top Schools",
    description: "Explore the vibrant life of our students in pictures and videos.",
  },
};

export default function GalleryPage() {
  const featuredEventAlbums = [
    { label: "Tech Spark & STEMfest", icon: Sparkles },
    { label: "Choir & Orchestra", icon: Video },
    { label: "Valedictory & Graduation", icon: Award },
    { label: "Campus Life & Sports", icon: Camera },
  ];

  return (
    <main className="min-h-screen bg-[#FDFBF7] relative overflow-hidden">
      
      {/* Decorative Background Gradient */}
      <div className="absolute top-0 left-0 w-full h-[550px] bg-gradient-to-b from-[#3B2353]/10 via-[#A93226]/[0.03] to-transparent pointer-events-none z-0" />
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-5%] right-[-5%] w-96 h-96 bg-[#A93226]/5 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute top-[10%] left-[-5%] w-72 h-72 bg-[#3B2353]/5 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Increased top padding (pt-32) to give breathing room under the fixed navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 pb-16 relative z-10">

        {/* Enhanced Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold tracking-[0.25em] text-[#A93226] uppercase mb-3 block">
            Media &amp; Campus Life
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-extrabold tracking-tight text-[#3B2353] mb-6">
            MTSS in <span className="text-[#A93226] relative inline-block">
              Pictures &amp; Videos
              <svg className="absolute w-full h-3 -bottom-1 sm:-bottom-2 left-0 text-[#A93226]/20" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0,10 Q50,20 100,10" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round"/>
              </svg>
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-medium mb-6">
            Explore the vibrant life of our students. From state-of-the-art STEM exhibitions to joyful praise nights and valedictory honors, see what makes Mountain Top Schools exceptional.
          </p>

          {/* Quick Filter Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {featuredEventAlbums.map((event, idx) => {
              const Icon = event.icon;
              return (
                <div 
                  key={idx} 
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-gray-200/80 shadow-xs text-xs font-semibold text-[#3B2353]"
                >
                  <Icon size={13} className="text-[#A93226]" />
                  <span>{event.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Gallery Component */}
        <GalleryClientFilter />

      </div>
    </main>
  );
}