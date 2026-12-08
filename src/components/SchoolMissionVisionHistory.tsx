'use client';

import React from 'react';
import StaggerContainer from '@/components/animations/StaggerContainer';
import FadeUpItem from '@/components/animations/FadeUpItem';
import { Compass, Target, Clock, CheckCircle2, ChevronRight, Award } from 'lucide-react';
import Link from 'next/link';

export default function SchoolMissionVisionHistory() {
  const milestones = [
    {
      year: "The Vision",
      title: "A Divine Mandate",
      desc: "Founded on the vision given to our Proprietor, Dr. D. K. Olukoya, General Overseer of Mountain of Fire and Miracles Ministries (Worldwide).",
    },
    {
      year: "17 September 2007",
      title: "Doors Open in Yaba",
      desc: "The school began at 44 Montgomery Street, Yaba, with 34 pioneer students admitted into the Junior Secondary School.",
    },
    {
      year: "Pioneer Leadership",
      title: "Principal & Board",
      desc: "Led by Pioneer Principal Mrs. Hannah N. Alalade and guided by the Board of Governors, chaired by Mrs. M. R. A. Adeleke.",
    },
    {
      year: "2014",
      title: "First WASSCE Candidates",
      desc: "A major milestone: the school presented its first candidates for the West African Senior School Certificate Examination.",
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 lg:px-20 bg-[#1A0C28] text-white relative overflow-hidden" id="vision-history">
      
      {/* Decorative Glow Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#A93226]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <StaggerContainer onScroll={true} className="text-center max-w-3xl mx-auto mb-16">
          <FadeUpItem>
            <span className="text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase mb-3 block">
              Heritage &amp; Mandate
            </span>
          </FadeUpItem>
          <FadeUpItem>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 tracking-tight">
              Our Vision, Mission &amp; History
            </h2>
          </FadeUpItem>
          <FadeUpItem>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              Anchored in the unchanging Word of God, Mountain Top Schools is committed to developing balanced, spiritually fervent, and academically unstoppable scholars.
            </p>
          </FadeUpItem>
        </StaggerContainer>

        {/* Vision & Mission Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          
          {/* Vision Card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 relative overflow-hidden group hover:border-[#D4AF37]/50 transition-all duration-300 shadow-xl flex flex-col justify-between">
            <div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl group-hover:bg-[#D4AF37]/20 transition-all"></div>
              
              <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] mb-6">
                <Compass size={28} />
              </div>

              <h3 className="text-2xl font-serif font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                &ldquo;To raise children (Spiritually, Morally and Academically) who will be confidently assured of a place in the society under the supervision of highly qualified teachers; Teachers who are well committed to the development, education, discipline, spiritual and moral instructions of students.&rdquo;
              </p>
            </div>

            <ul className="space-y-3 text-sm text-gray-300 border-t border-white/10 pt-6">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0" />
                <span>Spiritual, Moral, and Academic excellence</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0" />
                <span>Confidently assured of a place in society</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0" />
                <span>Supervision of committed, highly qualified teachers</span>
              </li>
            </ul>
          </div>

          {/* Mission Card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 relative overflow-hidden group hover:border-[#A93226]/50 transition-all duration-300 shadow-xl flex flex-col justify-between">
            <div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#A93226]/10 rounded-full blur-2xl group-hover:bg-[#A93226]/20 transition-all"></div>
              
              <div className="w-14 h-14 rounded-2xl bg-[#A93226]/20 flex items-center justify-center text-[#A93226] mb-6">
                <Target size={28} />
              </div>

              <h3 className="text-2xl font-serif font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                &ldquo;To be the best Educational Institution which will help each child discover and actualize God&apos;s plan for his/her life in order to be a well balanced and cultured individual in his/her society and the world at large. To train boys and girls to develop a deep sense of honesty, Integrity and industry. To Enhance improvement of educational standard in the country and train boys and girls to become Godly leaders.&rdquo;
              </p>
            </div>

            <ul className="space-y-3 text-sm text-gray-300 border-t border-white/10 pt-6">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-[#A93226] shrink-0" />
                <span>Discovering and actualizing God&apos;s divine plan</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-[#A93226] shrink-0" />
                <span>Cultivating honesty, integrity, and industry</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-[#A93226] shrink-0" />
                <span>Enhancing educational standards &amp; raising Godly leaders</span>
              </li>
            </ul>
          </div>

        </div>

        {/* History Timeline */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-12">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10 flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#D4AF37]/20 text-[#D4AF37] rounded-xl">
                <Clock size={22} />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-white">Our School History</h3>
                <p className="text-xs text-gray-400">From 34 pioneer students to a school committed to godliness, discipline, and academic excellence</p>
              </div>
            </div>
            <Link
              href="/about#history"
              className="text-xs font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
            >
              Explore Detailed History <ChevronRight size={14} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all">
                <span className="text-[11px] font-bold text-[#D4AF37] tracking-wider uppercase block mb-2">
                  {m.year}
                </span>
                <h4 className="text-base font-bold text-white mb-2">{m.title}</h4>
                <p className="text-xs text-gray-300 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
