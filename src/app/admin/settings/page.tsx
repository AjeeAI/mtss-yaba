'use client';

import AdmissionsControl from '@/components/admin/AdmissionsControl';

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
        <p className="text-gray-500 mt-2">
          Manage global configurations and administrative switches for the MTSS portal.
        </p>
      </header>

      <div className="space-y-6">
        {/* Admissions Master Switch */}
        <AdmissionsControl />
        
        {/* You can add more admin toggle controls here later */}
      </div>
    </div>
  );
}