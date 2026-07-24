'use client';

export default function AcademicsPage() {
  return (
    <div className="py-24 bg-admin-primary text-white">
      <div className="max-w-6xl mx-auto px-6 space-y-20">
        
        {/* Header */}
        <header className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">Academic Excellence</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Providing a sound all-round basic education to enable youths to cope effectively with the challenges of tertiary education. We maintain a student/teacher ratio of 1-20 per class (i.e one teacher to 25 students) for an effective class control.
          </p>
        </header>

        {/* Curriculum Sections */}
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Upper Basic */}
          <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-admin-gold mb-6 border-b border-white/10 pb-4">
              Upper Basic Education (JSS 1-3)
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-300">
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-admin-gold"></span>English Studies</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-admin-gold"></span>Mathematics</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-admin-gold"></span>Basic Science</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-admin-gold"></span>Computer Studies / ICT</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-admin-gold"></span>Social Studies</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-admin-gold"></span>Civic Education</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-admin-gold"></span>Christian Religious Studies</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-admin-gold"></span>Physical & Health Education (PHE)</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-admin-gold"></span>French Language</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-admin-gold"></span>Basic Technology</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-admin-gold"></span>One major Nigerian language (Hausa, Igbo, Yoruba)</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-admin-gold"></span>Cultural and Creative Arts (CCA)</li>
            </ul>
          </div>

          {/* Senior Secondary */}
          <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-admin-gold mb-6 border-b border-white/10 pb-4">
              Senior Secondary Curriculum
            </h2>
            <p className="text-sm text-gray-400 mb-4">
              A field of study represents a group of subjects representing a student's potential area of specialization.
            </p>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-white mb-2">Core Tracks</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>A. Senior Secondary Science and Mathematics</li>
                  <li>B. Senior Secondary Technology</li>
                  <li>C. Senior Secondary Humanities</li>
                  <li>D. Senior Secondary Business Studies</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">Compulsory Cross-Cutting Subjects</h3>
                <p className="text-gray-300">Mathematics, English studies, Civic Education, and Computer.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Co-Curricular Section */}
        <section className="bg-white/5 rounded-3xl p-8 border border-white/10 text-center">
          <h2 className="text-2xl font-bold text-admin-gold mb-6">Co-Curricular Activities</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            The ultimate aim of the School is to ensure that we provide all - round education, that will guarantee excellent results for our students in the State, NECO and WASSCE Examination and to ensure that they are prepared as vessels of honour for the Master's use.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-black/20 rounded-full text-gray-300 border border-white/5">Quiz Session/Literary and Debating Club</span>
            <span className="px-4 py-2 bg-black/20 rounded-full text-gray-300 border border-white/5">Musical instrument</span>
            <span className="px-4 py-2 bg-black/20 rounded-full text-gray-300 border border-white/5">Young Farmers' Club</span>
            <span className="px-4 py-2 bg-black/20 rounded-full text-gray-300 border border-white/5">JET Club</span>
            <span className="px-4 py-2 bg-black/20 rounded-full text-gray-300 border border-white/5">Bible Club</span>
            <span className="px-4 py-2 bg-black/20 rounded-full text-gray-300 border border-white/5">Christian Fellowship</span>
          </div>
        </section>

      </div>
    </div>
  );
}