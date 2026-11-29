'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { X, Megaphone, Clock, Sparkles, Check } from 'lucide-react';

export interface Announcement {
  id: string | number;
  title: string;
  message: string;
  created_at: string;
  expires_at: string | null;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  announcements: Announcement[];
}

export default function AnnouncementModal({ isOpen, onClose, announcements }: Props) {
  const pathname = usePathname();
  
  // Only show if we are on the home page, the modal is open, and there is data
  const shouldShow = pathname === '/' && isOpen && announcements.length > 0;

  // Prevent background scrolling ONLY when the modal is actually visible
  useEffect(() => {
    if (shouldShow) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [shouldShow]);

  // If we aren't on the home page, or it's closed, render nothing
  if (!shouldShow) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#1a0f26]/80 backdrop-blur-md animate-in fade-in duration-500">
      <div className="bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] border border-white/20 w-full max-w-2xl overflow-hidden relative animate-in zoom-in-95 slide-in-from-bottom-4 duration-500 flex flex-col max-h-[85vh]">
        
        {/* Premium Top Gradient Line */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#3B2353] via-[#D4AF37] to-[#3B2353]"></div>
        
        {/* Header */}
        <div className="px-8 pt-10 pb-6 flex items-start justify-between bg-white relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-[#3B2353]/5 rounded-xl text-[#3B2353]">
                <Megaphone size={22} strokeWidth={2.5} />
              </div>
              <h2 className="text-2xl font-bold text-[#3B2353] tracking-tight">Official Updates</h2>
            </div>
            <p className="text-gray-500 text-sm ml-14">
              Recent announcements and notices from the administration.
            </p>
          </div>
          
          <button 
            onClick={onClose}
            className="p-2.5 text-gray-400 hover:text-[#3B2353] hover:bg-gray-100 rounded-full transition-all duration-300"
            title="Dismiss"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

        {/* Announcement List with Cinematic Scrollbar & Layout */}
        <div className="px-8 pb-8 overflow-y-auto space-y-5 flex-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 hover:[&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full">
          {announcements.map((announcement, index) => (
            <div 
              key={announcement.id} 
              className="group relative bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#D4AF37]/30 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <h3 className="font-bold text-gray-900 text-lg leading-tight group-hover:text-[#3B2353] transition-colors">
                  {announcement.title}
                </h3>
                
                {/* Elegant 'New' Badge for the most recent announcement */}
                {index === 0 && (
                  <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-md text-[10px] font-bold uppercase tracking-widest bg-[#D4AF37]/10 text-[#A93226] border border-[#D4AF37]/20 shrink-0">
                    <Sparkles size={12} className="text-[#D4AF37]" /> 
                    New
                  </span>
                )}
              </div>
              
              <p className="text-gray-600 text-[15px] whitespace-pre-wrap leading-relaxed">
                {announcement.message}
              </p>
              
              <div className="mt-6 pt-5 border-t border-gray-100/60 flex items-center gap-2 text-[11px] text-gray-400 font-bold uppercase tracking-widest">
                <Clock size={14} className="text-gray-300" />
                {new Date(announcement.created_at).toLocaleDateString('en-US', {
                  month: 'long', day: 'numeric', year: 'numeric'
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sleek Footer Action */}
        <div className="p-6 bg-gray-50/80 border-t border-gray-100 backdrop-blur-sm">
          <button 
            onClick={onClose}
            className="w-full sm:w-auto sm:ml-auto flex items-center justify-center gap-2 bg-[#3B2353] text-white font-bold py-3.5 px-8 rounded-xl hover:bg-[#2a193b] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
          >
            <span>Acknowledge & Close</span>
            <Check size={18} />
          </button>
        </div>
        
      </div>
    </div>
  );
}