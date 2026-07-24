import { supabase } from '@/lib/supabase/client';
import AdmissionsForm from '@/components/AdmissionsForm';
import AdmissionsPolicies from '@/components/AdmissionsPolicies';

export default async function AdmissionsPage() {
  // Fetch the master switch status
  const { data: settings } = await supabase
    .from('site_settings')
    .select('admissions_open')
    .eq('id', 1)
    .single();

  const isAdmissionsOpen = settings?.admissions_open === true;

  return (
    <div className="min-h-screen bg-[#1a0f26] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {isAdmissionsOpen ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* The Form takes up 2/3 of the space on desktop */}
            <div className="lg:col-span-2">
              <AdmissionsForm />
            </div>
            
            {/* The Policies take up 1/3 of the space and stick to the top */}
            <div className="lg:col-span-1 lg:sticky lg:top-28">
              <AdmissionsPolicies />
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