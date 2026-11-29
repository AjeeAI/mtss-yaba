import { supabase } from '@/lib/supabase/client';
import AdmissionsForm from '@/components/AdmissionsForm';
import AdmissionsPolicies from '@/components/AdmissionsPolicies';
import { CheckCircle2, FileText, AlertTriangle, ShieldCheck } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdmissionsPage() {
  // Fetch the master switch status
  const { data: settings } = await supabase
    .from('site_settings')
    .select('admissions_open')
    .eq('id', 1)
    .single();

  const isAdmissionsOpen = settings?.admissions_open === true;

  const requirements = [
    {
      title: "Age Eligibility",
      desc: "Age 10–16 years for Upper Basic (JSS 1–3) and Senior Secondary (SSS 1–3).",
    },
    {
      title: "Photocopy of Birth Certificate",
      desc: "National Population Commission (NPC) or recognized birth certificate.",
    },
    {
      title: "Previous Academic Records",
      desc: "Last school report card, continuous assessment dossier, and letter of testimonial.",
    },
    {
      title: "Certified Medical Report",
      desc: "Recent medical fitness certificate from a recognized clinic or hospital.",
    },
    {
      title: "Recent Passport Photographs",
      desc: "4 clear, colored passport-sized photographs of the applicant.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#1a0f26] pt-32 pb-24 text-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Intro */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase mb-2 block">
            Admissions &amp; Enrollment
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Join the Army of Valiant Christian Scholars
          </h1>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            Begin your child's journey into an environment where spiritual depth, academic mastery, and total discipline converge at our Onike, Yaba campus.
          </p>
        </div>

        {/* Sister Campuses Admissions Advisory Banner */}
        <div className="mb-10 bg-white/5 border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-bold uppercase tracking-wider rounded-full">
              Sister Campuses Notice
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Applying for Nursery &amp; Primary School?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              This online form processes applications for <strong>Mountain Top Secondary School (Onike Day Secondary Campus)</strong>. For Nursery &amp; Primary enrollment at our sister campuses in <strong>Akoka (08182610827, 07084474052)</strong> or <strong>Prayer City, KM 12 Ibafo (07031348090, 07012638125)</strong>, please reach out directly to their liaison desks.
            </p>
          </div>
          <div className="shrink-0 w-full md:w-auto">
            <a 
              href="/contact" 
              className="inline-block w-full md:w-auto px-6 py-3.5 bg-[#D4AF37] hover:bg-[#c5a130] text-[#1a0f26] font-bold text-xs uppercase tracking-wider rounded-xl text-center transition-colors shadow-lg"
            >
              Sister Campus Directory &rarr;
            </a>
          </div>
        </div>

        {isAdmissionsOpen ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* The Form takes up 2/3 of the space on desktop */}
            <div className="lg:col-span-2">
              <AdmissionsForm />
            </div>
            
            {/* The Sidebar takes up 1/3 of the space and sticks */}
            <div className="lg:col-span-1 lg:sticky lg:top-28 space-y-6">
              
              {/* --- ADMISSION REQUIREMENTS CARD (Requested in Audit) --- */}
              <div className="bg-white/5 p-7 rounded-3xl border border-[#D4AF37]/30 shadow-xl relative overflow-hidden">
                <div className="flex items-center gap-3 mb-5 border-b border-white/10 pb-4">
                  <div className="p-2.5 rounded-xl bg-[#D4AF37]/20 text-[#D4AF37]">
                    <FileText size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Admission Requirements</h3>
                    <p className="text-xs text-gray-400">Required documentation for placement</p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3 text-xs leading-relaxed text-gray-300">
                      <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white block font-semibold mb-0.5">{req.title}</strong>
                        <span>{req.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-emerald-400 font-semibold">
                  <ShieldCheck size={16} />
                  <span>Entrance Examination scheduled upon submission</span>
                </div>
              </div>

              {/* School Policies Accordion */}
              <AdmissionsPolicies />

              {/* Sister Campuses Quick Directory Box */}
              <div className="bg-white/5 p-6 rounded-3xl border border-white/10 text-xs space-y-3">
                <h4 className="font-bold text-[#D4AF37] uppercase tracking-wider text-xs flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  Other Locations &amp; Branches
                </h4>
                <div className="space-y-3 text-gray-300 leading-relaxed">
                  <div>
                    <strong className="text-white block font-semibold">Prayer City Nursery &amp; Primary School</strong>
                    <span className="block text-gray-400">Kilometer 12, Lagos-Ibadan Expressway, Ibafo</span>
                    <span className="text-[#D4AF37] text-[11px] font-medium">07031348090, 07012638125</span>
                  </div>
                  <div>
                    <strong className="text-white block font-semibold">Akoka Nursery &amp; Primary School</strong>
                    <span className="block text-gray-400">97/99, St. Finbarrs Road, Akoka, Lagos</span>
                    <span className="text-[#D4AF37] text-[11px] font-medium">08182610827, 07084474052</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-white/10">
                  <a href="/contact" className="text-[#D4AF37] hover:underline font-semibold block">
                    View Phone &amp; Email Contacts &rarr;
                  </a>
                </div>
              </div>

            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto text-center bg-white/5 p-12 rounded-3xl border border-white/10 mt-12">
            <h2 className="text-3xl font-bold text-white mb-4">Admissions Are Currently Closed</h2>
            <p className="text-gray-300">
              We are not accepting new applications at this time. Please check back later or contact our administrative office for information regarding the next enrollment period.
            </p>
          </div>
        )}
        
      </div>
    </div>
  );
}
