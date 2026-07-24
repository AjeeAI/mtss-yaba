'use client';

import { supabase } from '@/lib/supabase/client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Power, CheckCircle2, XCircle, Loader2 } from 'lucide-react';

export default function AdmissionsControl() {
  const queryClient = useQueryClient();

  // 1. Fetch current status
  const { data: settings, isLoading } = useQuery({
    queryKey: ['site-settings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('site_settings')
        .select('admissions_open')
        .eq('id', 1)
        .single();
      
      if (error && error.code !== 'PGRST116') throw error;
      return data || { admissions_open: false };
    }
  });

  // 2. Mutation to update status
  const toggleMutation = useMutation({
    mutationFn: async (newState: boolean) => {
      const { error } = await supabase
        .from('site_settings')
        .upsert({ id: 1, admissions_open: newState, updated_at: new Date().toISOString() });
      
      if (error) throw error;
      return newState;
    },
    onSuccess: () => {
      // Instantly refresh the local cache so the switch updates visually
      queryClient.invalidateQueries({ queryKey: ['site-settings'] });
    },
    onError: (error) => {
      console.error("Failed to update admissions status:", error);
      alert("Failed to update admissions status. Check console.");
    }
  });

  const isAdmissionsOpen = settings?.admissions_open === true;
  const isPending = isLoading || toggleMutation.isPending;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden max-w-xl">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Power size={20} className="text-admin-primary" />
            Admissions Master Switch
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Toggle global admissions visibility across the public website.
          </p>
        </div>
      </div>

      {/* Control Area */}
      <div className="p-6 flex items-center justify-between">
        
        {/* Status Indicator */}
        <div className="flex items-center gap-4">
          <div className={`flex items-center justify-center w-12 h-12 rounded-full transition-colors duration-500 ${
            isAdmissionsOpen ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
          }`}>
            {isPending ? (
              <Loader2 size={24} className="animate-spin" />
            ) : isAdmissionsOpen ? (
              <CheckCircle2 size={24} />
            ) : (
              <XCircle size={24} />
            )}
          </div>
          
          <div>
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-0.5">
              Current Status
            </p>
            <p className={`text-xl font-bold transition-colors duration-500 ${
              isAdmissionsOpen ? 'text-green-700' : 'text-red-700'
            }`}>
              {isAdmissionsOpen ? 'Open (Accepting)' : 'Closed (Hidden)'}
            </p>
          </div>
        </div>

        {/* The Toggle Switch */}
        <button
          type="button"
          disabled={isPending}
          onClick={() => toggleMutation.mutate(!isAdmissionsOpen)}
          className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-500 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-admin-primary focus-visible:ring-offset-2 ${
            isAdmissionsOpen ? 'bg-green-500' : 'bg-gray-300'
          } ${isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
          role="switch"
          aria-checked={isAdmissionsOpen}
        >
          <span className="sr-only">Toggle Admissions</span>
          <span
            aria-hidden="true"
            className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-500 ease-in-out ${
              isAdmissionsOpen ? 'translate-x-6' : 'translate-x-0'
            }`}
          />
        </button>
        
      </div>
    </div>
  );
}