'use client';

import React from 'react';
import Image from 'next/image';
import StaggerContainer from '@/components/animations/StaggerContainer';
import FadeUpItem from '@/components/animations/FadeUpItem';
import { ShieldCheck, Sparkles, ExternalLink } from 'lucide-react';

export default function CiscoBadge() {
  const partners = [
    {
      name: "Cisco Networking Academy",
      subtitle: "Official Technology & IT Academy Partner",
      desc: "Equipping our scholars with globally recognized IT, cybersecurity, and networking certifications for future-ready leadership.",
      link: "https://unitesict.com/",
      badgeImage: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1779741408/ChatGPT_Image_May_25_2026_09_35_34_PM_e0tre9.png",
      tag: "Tech & Networking Certification"
    },
    {
      name: "Association of Christian Schools International (ACSI)",
      subtitle: "Christian Academic Standards & Global Fellowship",
      desc: "Affiliated with ACSI to ensure Christ-centered, world-class pedagogical standards, teacher training, and spiritual integration across all disciplines.",
      link: "https://www.acsi.org/",
      badgeImage: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1795508921/asci_mixr1p.png",
      tag: "Global Christian Accreditation"
    }
  ];

  return (
    <section className="py-20 bg-[#2A163E] relative z-10 border-t border-white/10 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        
        <StaggerContainer onScroll={true} className="text-center max-w-3xl mx-auto mb-14">
          <FadeUpItem>
            <p className="text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase mb-3">
              Institutional Partners &amp; Accreditations
            </p>
          </FadeUpItem>
          <FadeUpItem>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              Partnering with World-Class Academic Bodies
            </h2>
          </FadeUpItem>
          <FadeUpItem>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              We collaborate with premier international technology academies and Christian school boards to give our students globally competitive advantages.
            </p>
          </FadeUpItem>
        </StaggerContainer>

        {/* 2-Column Side-by-Side Grid */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          
          {/* Partner 1: Cisco */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-[#D4AF37]/50 transition-all duration-300 group shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30">
                  {partners[0].tag}
                </span>
                <a 
                  href={partners[0].link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 group-hover:text-white transition-colors"
                  aria-label="Visit Cisco Academy partner"
                >
                  <ExternalLink size={18} />
                </a>
              </div>

              <div className="flex items-center gap-6 mb-6">
                <a 
                  href={partners[0].link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="relative w-28 h-28 bg-white rounded-2xl shadow-md p-3 flex-shrink-0 flex items-center justify-center transform group-hover:scale-105 transition-transform"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={partners[0].badgeImage!}
                      alt="Cisco Certified Academy Badge"
                      fill
                      className="object-contain"
                      sizes="112px"
                    />
                  </div>
                </a>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors">
                    {partners[0].name}
                  </h3>
                  <p className="text-xs text-gray-400 font-medium">
                    {partners[0].subtitle}
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed">
                {partners[0].desc}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-2 text-xs text-gray-400 font-semibold">
              <ShieldCheck size={16} className="text-emerald-400" />
              <span>Certified Cisco Networking Academy Center</span>
            </div>
          </div>

          {/* Partner 2: ACSI */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-[#D4AF37]/50 transition-all duration-300 group shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30">
                  {partners[1].tag}
                </span>
                <a 
                  href={partners[1].link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 group-hover:text-white transition-colors"
                  aria-label="Visit ACSI website"
                >
                  <ExternalLink size={18} />
                </a>
              </div>

              <div className="flex items-center gap-6 mb-6">
                <a 
                  href={partners[1].link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="relative w-28 h-28 bg-white rounded-2xl shadow-md p-3 flex-shrink-0 flex items-center justify-center transform group-hover:scale-105 transition-transform"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={partners[1].badgeImage!}
                      alt="Association of Christian Schools International (ACSI) Logo"
                      fill
                      className="object-contain"
                      sizes="112px"
                    />
                  </div>
                </a>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors">
                    {partners[1].name}
                  </h3>
                  <p className="text-xs text-gray-400 font-medium">
                    {partners[1].subtitle}
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed">
                {partners[1].desc}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-2 text-xs text-gray-400 font-semibold">
              <ShieldCheck size={16} className="text-emerald-400" />
              <span>Inducted Christian Schools International Member</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}