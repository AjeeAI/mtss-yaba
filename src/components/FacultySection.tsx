'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { Award, Quote, GraduationCap, Expand, Users, X } from 'lucide-react';

export interface FacultyMember {
  name: string;
  image?: string;
  initials: string;
  isManagement?: boolean;
}

const FACULTY_MEMBERS: FacultyMember[] = [
  {
    name: "Administrative Staff",
    image: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1795810322/WhatsApp_Image_2026-11-27_at_13.54.37_admin_hltbcl.jpg",
    initials: "AD",
    isManagement: true,
  },
  {
    name: "Department of Science",
    image: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1795810322/WhatsApp_Image_2026-11-27_at_13.54.38_Science_by3jwu.jpg",
    initials: "SC",
  },
  {
    name: "Commercial Department",
    image: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1795810322/WhatsApp_Image_2026-11-27_at_13.54.35_commercial_zxzqnz.jpg",
    initials: "CM",
  },
  {
    name: "Department of Humanities",
    image: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1795810322/WhatsApp_Image_2026-11-27_at_13.54.35_humanities_htfozp.jpg",
    initials: "HM",
  },
  {
    name: "Academic Staff",
    image: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1795810321/WhatsApp_Image_2026-11-27_at_13.54.37_academic_h7imey.jpg",
    initials: "AS",
  },
  {
    name: "Languages Department",
    image: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1795802813/WhatsApp_Image_2026-11-27_at_13.54.37_3_dd319m.jpg",
    initials: "LG",
  },
  {
    name: "Department of ICT & Computing",
    initials: "IT",
  },
  {
    name: "Guidance, Counseling & Chaplaincy",
    initials: "GC",
  },
  {
    name: "Vocational & Creative Arts",
    initials: "VA",
  },
];

interface SelectedPhoto {
  src: string;
  title: string;
  subtitle: string;
}

export default function FacultySection() {
  const [selectedPhoto, setSelectedPhoto] = useState<SelectedPhoto | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPhoto]);

  return (
    <section id="faculty" className="py-20 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-[#1A0C28] via-[#241238] to-[#1A0C28] text-white relative overflow-hidden">
      
      {/* Decorative Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-[#A93226]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-bold uppercase tracking-widest border border-[#D4AF37]/30">
            <GraduationCap size={15} />
            Academic Leadership &amp; Faculty
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight">
            Our Faculty &amp; Educators
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            Mountain Top Secondary School is staffed by an army of spirit-filled, professionally certified, and dedicated educators committed to intellectual rigor, godly character, and global distinction.
          </p>
        </div>

        {/* --- PRINCIPAL'S LEADERSHIP SPOTLIGHT --- */}
        <div className="bg-white/5 rounded-3xl p-8 md:p-12 border border-[#D4AF37]/30 shadow-2xl relative overflow-hidden">
          <div className="max-w-4xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-300 text-xs font-bold uppercase tracking-wider border border-red-500/20">
                <Award size={14} className="text-[#D4AF37]" />
                From the Desk of the Principal
              </div>

              <h3 className="text-2xl md:text-3xl font-serif font-bold text-white leading-snug">
                Inspiring Every Scholar Toward Godly Purpose &amp; Academic Prowess
              </h3>

              <div className="relative text-gray-300 text-sm md:text-base leading-relaxed space-y-4">
                <Quote className="absolute -top-3 -left-3 text-[#D4AF37]/20 w-12 h-12 -z-10" />
                <p>
                  Welcome to Mountain Top Secondary School, Onike Yaba—a sanctuary of learning where faith and intellect meet in divine harmony. At MTSS, we believe every child is not merely a pupil to be instructed, but a divine heritage waiting to be unlocked.
                </p>
                <p>
                  Our academic system is deliberately rigorous, equipping students to excel in WASSCE, NECO, and JAMB while acquiring real-world digital capabilities through our certified Cisco Networking Academy. Beyond examinations, our primary assignment is to form unbreakable moral integrity and total discipline in each child.
                </p>
                <p>
                  Together with our spirit-filled faculty, we partner closely with parents to ensure that every student leaves our halls confident, grounded in the Word of God, and fully equipped to transform their world.
                </p>
              </div>

              {/* Leadership Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 text-center">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xl font-bold text-[#D4AF37]">1:15</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">Teacher-Student Ratio</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xl font-bold text-emerald-400">100%</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">WAEC Pass Rate</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xl font-bold text-white">ACSI &amp; Cisco</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">Accredited Standards</p>
                </div>
              </div>
          </div>
        </div>

        {/* --- FACULTY & SUBJECT SPECIALISTS DIRECTORY --- */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                Staff &amp; Management
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mt-1">
                Departments &amp; Administrative Teams
              </h3>
            </div>
            <p className="text-xs text-gray-400 max-w-md">
              Click any group photo to view it full size.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACULTY_MEMBERS.map((member, idx) => (
              <div
                key={idx}
                className="bg-white/5 rounded-2xl border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 group flex flex-col overflow-hidden"
              >
                {/* Wide Group Photo Header or Styled Monogram Fallback */}
                {member.image ? (
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedPhoto({
                        src: member.image!,
                        title: member.name,
                        subtitle: 'Mountain Top Secondary School, Onike Yaba',
                      })
                    }
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A0C28] border-b border-white/10 block text-left cursor-pointer"
                    aria-label={`View ${member.name} group photo`}
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A0C28]/75 via-transparent to-transparent" />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-xs border border-white/20 text-[11px] font-semibold text-white flex items-center gap-1.5 opacity-90 group-hover:opacity-100 group-hover:border-[#D4AF37]/60 transition-all">
                      <Expand size={12} className="text-[#D4AF37]" />
                      <span>View Photo</span>
                    </div>
                  </button>
                ) : (
                  <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-[#3B2353] via-[#2A163E] to-[#1A0C28] border-b border-white/10 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white font-serif font-bold text-xl border border-[#D4AF37]/40 shadow-md group-hover:scale-105 transition-transform">
                      {member.initials}
                    </div>
                  </div>
                )}

                <div className="p-5 flex items-center justify-between gap-3">
                  <h4 className="font-bold text-white text-base group-hover:text-[#D4AF37] transition-colors leading-tight">
                    {member.name}
                  </h4>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D4AF37]/80 shrink-0">
                    <Users size={13} />
                    {member.isManagement ? 'Staff' : 'Dept.'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* --- FULL-SCREEN GROUP PHOTO LIGHTBOX --- */}
      {selectedPhoto &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-[#1A0C28] rounded-3xl border border-[#D4AF37]/40 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 text-white hover:bg-[#D4AF37] hover:text-[#1A0C28] transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="w-full bg-black flex items-center justify-center overflow-hidden">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  width={1600}
                  height={1200}
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="w-auto h-auto max-w-full max-h-[75vh] object-contain"
                />
              </div>

              <div className="px-6 py-4 border-t border-white/10 shrink-0">
                <h4 className="text-lg font-serif font-bold text-[#D4AF37]">{selectedPhoto.title}</h4>
                <p className="text-xs text-gray-300 mt-0.5">{selectedPhoto.subtitle}</p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
