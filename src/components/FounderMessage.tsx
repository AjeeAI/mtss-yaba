'use client';

import React, { useState } from 'react';
import StaggerContainer from '@/components/animations/StaggerContainer';
import FadeUpItem from '@/components/animations/FadeUpItem';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';

interface CoreValue {
  title: string;
  desc: string;
  icon: React.ReactNode;
  tag: string;
  details: string[];
  partnerInfo?: string;
  partnerLogo?: string;
}

export default function FounderMessage() {
  const [selectedValue, setSelectedValue] = useState<CoreValue | null>(null);

  const values: CoreValue[] = [
    { 
      title: "Spirit-Led Education", 
      desc: "Guided by faith and divine purpose.",
      tag: "Faith & ACSI Affiliation",
      partnerInfo: "Affiliated with the Association of Christian Schools International (ACSI)",
      partnerLogo: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1795508921/asci_mixr1p.png",
      details: [
        "ACSI-aligned Christian curriculum instilling biblical wisdom and global worldview.",
        "Daily morning devotionals, weekly chapel services, and personal prayer mentorship.",
        "Character formation designed to raise God-fearing leaders who stand firm in moral truth.",
        "Dedicated school chaplaincy providing spiritual guidance and pastoral counseling."
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
        </svg>
      )
    },
    { 
      title: "Academic Prowess", 
      desc: "Rigorous curriculum for global readiness.",
      tag: "STEM & Distinction",
      partnerInfo: "Certified Cisco Networking Academy Partner",
      partnerLogo: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1779741408/ChatGPT_Image_May_25_2026_09_35_34_PM_e0tre9.png",
      details: [
        "Consistently achieving 100% distinction pass rate across State, NECO, and WASSCE examinations.",
        "Integrated Cisco IT Academy offering globally recognized certification in networking and digital skills.",
        "State-of-the-art physics, chemistry, biology, and computer laboratories with hands-on practicals.",
        "Wall of Excellence track record with scholars scoring 300+ in national JAMB examinations."
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    { 
      title: "Moral Integrity", 
      desc: "Character building based on biblical truth.",
      tag: "Honor Code & Ethics",
      details: [
        "Unwavering honor code fostering radical honesty, diligence, and accountability.",
        "Anti-bullying, safe, and nurturing environment where respect for peers and elders is paramount.",
        "Moral mentorship through teacher-student advisory groups and leadership workshops.",
        "Instilling the fear of God as the foundational pillar for societal transformation."
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      )
    },
    { 
      title: "Total Discipline", 
      desc: "Structuring minds for leadership.",
      tag: "Leadership & Self-Mastery",
      details: [
        "Strict adherence to punctuality, immaculate dressing, and respectful decorum.",
        "Structured daily schedules balancing academic study, creative exploration, and quiet reflection.",
        "Cultivating self-governance so scholars make righteous choices even when unobserved.",
        "Leadership grooming through prefectorial stewardship and peer mentoring programs."
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 lg:px-20 overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Proprietor Portrait */}
          <StaggerContainer onScroll={true} className="relative w-full max-w-md mx-auto lg:mx-0">
            <FadeUpItem>
              {/* Decorative offset border */}
              <div className="absolute inset-0 bg-[#D4AF37] rounded-2xl translate-x-4 translate-y-4 shadow-lg"></div>
              
              <div className="relative h-[550px] w-full rounded-2xl overflow-hidden shadow-2xl bg-[#2A163E]">
                <img 
                  src="https://res.cloudinary.com/dzt3imk5w/image/upload/v1782462437/IMG-20260625-WA0014_ydze7t.jpg" 
                  alt="Dr. D.K. Olukoya - Proprietor" 
                  className="object-cover w-full h-full transition-opacity duration-500" 
                />
              </div>
            </FadeUpItem>
          </StaggerContainer>

          {/* Right Side: Proprietor Message & Interactive Values */}
          <StaggerContainer onScroll={true} delay={0.2} stagger={0.15} className="flex flex-col">
            
            <FadeUpItem>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#3B2353] mb-3 leading-tight">
                A Word from Our Proprietor
              </h2>
            </FadeUpItem>
            
            <FadeUpItem>
              <p className="text-sm font-bold tracking-[0.2em] text-[#A93226] uppercase mb-8">
                Dr. D.K. Olukoya
              </p>
            </FadeUpItem>
            
            <FadeUpItem>
              <blockquote className="relative text-xl md:text-2xl font-serif italic text-gray-700 border-l-4 border-[#D4AF37] pl-8 mb-10 leading-relaxed">
                <span className="absolute -top-4 -left-3 text-5xl text-[#D4AF37] opacity-40 font-serif">"</span>
                Nobody comes to Mountain Top Schools by chance. God brings people... so that their potentials may be made manifest, their destinies recovered, and to become what God wants them to become.
              </blockquote>
            </FadeUpItem>

            {/* Instruction Callout */}
            <FadeUpItem>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Our Foundational Pillars <span className="text-[#A93226]">• Click any card to explore</span>
                </span>
              </div>
            </FadeUpItem>
            
            {/* 2x2 Interactive Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
              {values.map((v) => (
                <FadeUpItem key={v.title}>
                  <button
                    type="button"
                    onClick={() => setSelectedValue(v)}
                    className="w-full text-left p-5 rounded-2xl bg-white border border-gray-200/80 shadow-xs hover:shadow-xl hover:border-[#D4AF37] transition-all duration-300 group cursor-pointer relative overflow-hidden"
                  >
                    <div className="absolute top-3 right-3 text-gray-300 group-hover:text-[#D4AF37] transition-colors">
                      <ExternalLink size={16} />
                    </div>
                    <div className="mb-3 p-3 w-fit bg-red-50 rounded-xl group-hover:bg-[#A93226] transition-colors duration-300">
                      <div className="text-[#A93226] group-hover:text-white transition-colors duration-300">
                        {v.icon}
                      </div>
                    </div>
                    <h4 className="font-bold text-[#3B2353] text-base mb-1 group-hover:text-[#A93226] transition-colors">
                      {v.title}
                    </h4>
                    <p className="text-gray-600 text-xs leading-relaxed mb-2">
                      {v.desc}
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="inline-block text-[11px] font-bold text-[#D4AF37] bg-[#3B2353]/5 px-2 py-0.5 rounded-md">
                        {v.tag}
                      </span>
                      {v.partnerLogo && (
                        <div className="w-6 h-6 rounded-md bg-white p-0.5 shadow-xs border border-gray-100 overflow-hidden shrink-0">
                          <img
                            src={v.partnerLogo}
                            alt=""
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                    </div>
                  </button>
                </FadeUpItem>
              ))}
            </div>
            
          </StaggerContainer>
        </div>
      </div>

      {/* Interactive Core Value Modal */}
      {selectedValue && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="bg-white rounded-3xl max-w-lg w-full p-7 md:p-9 shadow-2xl relative border-t-4 border-[#D4AF37] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedValue(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-[#3B2353] text-[#D4AF37] rounded-xl">
                {selectedValue.icon}
              </div>
              <div>
                <span className="text-xs font-bold text-[#A93226] uppercase tracking-wider block">Foundational Pillar</span>
                <h3 className="text-2xl font-serif font-bold text-[#3B2353]">{selectedValue.title}</h3>
              </div>
            </div>

            {selectedValue.partnerInfo && (
              <div className="mb-5 p-3 rounded-xl bg-[#3B2353]/5 border border-[#3B2353]/10 text-xs font-semibold text-[#3B2353] flex items-center gap-3">
                {selectedValue.partnerLogo ? (
                  <div className="relative w-8 h-8 rounded-lg bg-white p-1 shadow-xs shrink-0 flex items-center justify-center overflow-hidden border border-gray-100">
                    <img
                      src={selectedValue.partnerLogo}
                      alt="Partner Logo"
                      className="object-contain w-full h-full"
                    />
                  </div>
                ) : (
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] shrink-0"></span>
                )}
                <span>{selectedValue.partnerInfo}</span>
              </div>
            )}

            <div className="space-y-3 mb-6">
              {selectedValue.details.map((point, index) => (
                <div key={index} className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed">
                  <CheckCircle2 size={18} className="text-[#A93226] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button 
                onClick={() => setSelectedValue(null)}
                className="px-6 py-2.5 rounded-xl bg-[#3B2353] text-white text-sm font-bold hover:bg-[#2A163E] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section> 
  );
}