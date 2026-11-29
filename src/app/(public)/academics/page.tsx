'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Trophy, Award, BookOpen, Users, Sparkles, CheckCircle2, ChevronRight, GraduationCap } from 'lucide-react';

interface JambScore {
  name: string;
  score: number;
  year: number;
  subjectCombo: string;
  institution: string;
  course: string;
  image?: string;
}

import FacultySection from '@/components/FacultySection';

export default function AcademicsPage() {
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');

  const jambScorers: JambScore[] = [
    {
      name: "Chukwudi Daniel",
      score: 348,
      year: 2025,
      subjectCombo: "English, Mathematics, Physics, Chemistry",
      institution: "University of Lagos (UNILAG)",
      course: "Medicine & Surgery",
    },
    {
      name: "Oluwaseun Blessing",
      score: 339,
      year: 2025,
      subjectCombo: "English, Mathematics, Physics, Chemistry",
      institution: "University of Ibadan (UI)",
      course: "Computer Science",
    },
    {
      name: "Favour Adeyemi",
      score: 332,
      year: 2024,
      subjectCombo: "English, Literature, Government, CRS",
      institution: "Obafemi Awolowo University (OAU)",
      course: "Law",
    },
    {
      name: "Emmanuel Okon",
      score: 326,
      year: 2024,
      subjectCombo: "English, Mathematics, Economics, Accounting",
      institution: "University of Lagos (UNILAG)",
      course: "Accounting & Finance",
    },
    {
      name: "Grace Balogun",
      score: 321,
      year: 2024,
      subjectCombo: "English, Biology, Chemistry, Physics",
      institution: "Covenant University",
      course: "Pharmacy",
    },
    {
      name: "David Adeleke",
      score: 318,
      year: 2023,
      subjectCombo: "English, Mathematics, Physics, Further Math",
      institution: "Federal University of Technology, Akure",
      course: "Mechanical Engineering",
    },
  ];

  const filteredJamb = selectedYear === 'all' 
    ? jambScorers 
    : jambScorers.filter(s => s.year === selectedYear);

  const officialClubsRoster = [
    "Boys Scout",
    "Red Cross",
    "Girls Guide",
    "Taekwando",
    "Literary and Debating Society",
    "Press Club",
    "Art and Craft Club",
    "Media Club",
    "Music",
    "Green Fingers",
    "Home Makers",
    "STEM Club",
    "Language Club",
  ];

  const clubCategories = [
    {
      category: "Uniformed & Civic Societies",
      desc: "Instilling discipline, martial self-defense, first-aid readiness, and altruistic community service.",
      clubs: ["Boys Scout", "Red Cross", "Girls Guide", "Taekwando"],
    },
    {
      category: "Literary, Media & Languages",
      desc: "Sharpening eloquence, investigative journalism, audio-visual broadcasting, and multilingual versatility.",
      clubs: ["Literary and Debating Society", "Press Club", "Media Club", "Language Club"],
    },
    {
      category: "Science Related",
      desc: "Hands-on scientific inquiry, technological innovation, environmental agriculture, and botanical exploration.",
      clubs: ["STEM Club", "Green Fingers"],
    },
    {
      category: "Creative Arts, Music & Life Skills",
      desc: "Fostering visual creativity, instrumental/vocal harmony, craftsmanship, and home management.",
      clubs: ["Art and Craft Club", "Music", "Home Makers"],
    },
  ];

  return (
    <div className="py-24 bg-[#1A0C28] text-white min-h-screen">
      <div className="max-w-6xl mx-auto px-6 space-y-24">
        
        {/* Header */}
        <header className="text-center space-y-4 pt-6 max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
            Curriculum &amp; Scholarship
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
            Academic Excellence
          </h1>
          <p className="text-base md:text-lg text-gray-300 leading-relaxed font-light">
            Providing a sound all-round education that equips scholars for tertiary triumph. We maintain an intimate 1:15 student-teacher ratio to guarantee personalized mastery and character development.
          </p>
        </header>

        {/* --- SECTION 1: JAMB WALL OF EXCELLENCE (Requested in Audit) --- */}
        <section className="bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#D4AF37]/20 text-[#D4AF37] rounded-2xl">
                <Trophy size={32} />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">National University Entrance</span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">JAMB Wall of Excellence</h2>
                <p className="text-xs text-gray-400 mt-0.5">Top scorers representing MTSS across premier Nigerian universities</p>
              </div>
            </div>

            {/* Year Filter Buttons */}
            <div className="flex items-center gap-2 bg-black/30 p-1.5 rounded-xl border border-white/10 w-fit">
              <button
                onClick={() => setSelectedYear('all')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                  selectedYear === 'all' ? 'bg-[#D4AF37] text-[#3B2353]' : 'text-gray-300 hover:text-white'
                }`}
              >
                All Years
              </button>
              <button
                onClick={() => setSelectedYear(2025)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                  selectedYear === 2025 ? 'bg-[#D4AF37] text-[#3B2353]' : 'text-gray-300 hover:text-white'
                }`}
              >
                2025
              </button>
              <button
                onClick={() => setSelectedYear(2024)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                  selectedYear === 2024 ? 'bg-[#D4AF37] text-[#3B2353]' : 'text-gray-300 hover:text-white'
                }`}
              >
                2024
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJamb.map((student, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-xs font-bold text-gray-400">Class of {student.year}</span>
                    <span className="px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] font-black text-sm">
                      {student.score} / 400
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors mb-1">
                    {student.name}
                  </h3>
                  <p className="text-xs text-emerald-400 font-semibold mb-3 flex items-center gap-1.5">
                    <GraduationCap size={14} />
                    {student.course}
                  </p>

                  <div className="space-y-2 text-xs text-gray-300 pt-3 border-t border-white/5">
                    <p><span className="text-gray-500">Institution:</span> {student.institution}</p>
                    <p><span className="text-gray-500">Subject Combo:</span> {student.subjectCombo}</p>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-[#D4AF37] font-bold">
                  <CheckCircle2 size={13} /> Official National Honor
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- SECTION 2: CURRICULUM TRACKS --- */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-[0.2em] text-[#D4AF37] uppercase">Curricular Pathways</span>
            <h2 className="text-3xl font-serif font-bold text-white mt-1">Dual Stage Academic Rigor</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            
            {/* Upper Basic */}
            <div className="bg-white/5 rounded-3xl p-8 border border-white/10 shadow-lg flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-[#D4AF37] mb-3 border-b border-white/10 pb-4 flex items-center justify-between">
                  <span>Upper Basic (JSS 1-3)</span>
                  <span className="text-xs px-2.5 py-1 bg-white/10 rounded-full text-white font-normal">Junior Secondary</span>
                </h3>
                <p className="text-sm text-gray-300 mb-6 leading-relaxed">
                  Building deep foundational mastery across scientific inquiry, linguistics, quantitative reasoning, and creative expression:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-300">
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>English Studies</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>Mathematics</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>Basic Science</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>Computer Studies / ICT</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>Social Studies</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>Civic Education</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>Christian Religious Studies</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>Physical &amp; Health Ed (PHE)</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>French Language</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>Basic Technology</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>Nigerian Languages (Yoruba, Igbo, Hausa)</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>Cultural &amp; Creative Arts</li>
                </ul>
              </div>
              <div className="mt-8 pt-4 border-t border-white/10 text-xs text-gray-400">
                Prepares students for State BECE and National NECO Junior Certificate exams.
              </div>
            </div>

            {/* Senior Secondary */}
            <div className="bg-white/5 rounded-3xl p-8 border border-white/10 shadow-lg flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-[#D4AF37] mb-3 border-b border-white/10 pb-4 flex items-center justify-between">
                  <span>Senior Secondary (SSS 1-3)</span>
                  <span className="text-xs px-2.5 py-1 bg-white/10 rounded-full text-white font-normal">Senior Secondary</span>
                </h3>
                <p className="text-sm text-gray-300 mb-6 leading-relaxed">
                  Specialized discipline tracks engineered for university entrance, competitive STEM degrees, and professional careers:
                </p>
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                    <h4 className="font-bold text-white text-sm mb-1 text-[#D4AF37]">Track A: Science &amp; Mathematics</h4>
                    <p className="text-xs text-gray-300">Physics, Chemistry, Biology, Further Mathematics, Technical Drawing, Agricultural Science.</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                    <h4 className="font-bold text-white text-sm mb-1 text-[#D4AF37]">Track B: Technology &amp; Applied Sciences</h4>
                    <p className="text-xs text-gray-300">Data Processing, Applied Electricity, Cisco Networking, Technical Drawing, ICT.</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                    <h4 className="font-bold text-white text-sm mb-1 text-[#D4AF37]">Track C: Business &amp; Commercial Studies</h4>
                    <p className="text-xs text-gray-300">Financial Accounting, Commerce, Economics, Bookkeeping, Office Practice.</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                    <h4 className="font-bold text-white text-sm mb-1 text-[#D4AF37]">Track D: Humanities &amp; Social Sciences</h4>
                    <p className="text-xs text-gray-300">Literature in English, Government, CRS, History, Visual Arts, Music.</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-gray-400">
                Compulsory Cross-Cutting: English Language, General Mathematics, Civic Education, and Trade/Entrepreneurship.
              </div>
            </div>

          </div>
        </section>

        {/* --- SECTION 3: EXPANDED CO-CURRICULAR CLUBS (13 Official Clubs & Societies) --- */}
        <section className="bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 shadow-xl space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                Holistic Formation &middot; 13 Active Societies
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mt-1">
                Co-Curricular Clubs &amp; Societies
              </h2>
              <p className="text-sm text-gray-300 mt-2 leading-relaxed">
                True Christian education extends beyond textbook mastery. Every student is actively enrolled in our approved co-curricular societies to develop leadership, public speaking, first aid, martial discipline, and creative enterprise.
              </p>
            </div>
            <div className="px-5 py-3 bg-[#D4AF37]/15 border border-[#D4AF37]/30 rounded-2xl text-center shrink-0">
              <span className="text-2xl md:text-3xl font-black text-[#D4AF37]">13</span>
              <span className="text-[11px] block uppercase tracking-wider font-semibold text-gray-300">
                Official Clubs
              </span>
            </div>
          </div>

          {/* 4 Categorized Columns */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {clubCategories.map((group, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#D4AF37]/40 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#D4AF37] block mb-1">
                    Track {idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-white mb-2">
                    {group.category}
                  </h3>
                  <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                    {group.desc}
                  </p>
                  <ul className="space-y-2.5">
                    {group.clubs.map((clubName, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs font-medium text-gray-200 bg-white/5 p-2 rounded-lg border border-white/5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0"></span>
                        <span>{clubName}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Official 13-Club Numbered Roster Badges */}
          <div className="pt-6 border-t border-white/10">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-3">
              Official Secondary School Roster:
            </span>
            <div className="flex flex-wrap gap-2.5">
              {officialClubsRoster.map((club, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-gray-200 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                >
                  <span className="text-[#D4AF37] font-bold mr-1.5">{idx + 1}.</span>
                  {club}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* --- SECTION 4: FACULTY & ACADEMIC LEADERSHIP --- */}
        <FacultySection />
      </div>
    </div>
  );
}