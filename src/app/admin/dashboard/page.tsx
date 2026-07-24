'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';
import { 
  AlertTriangle, 
  FileText, 
  Mail, 
  Megaphone, 
  History, 
  Zap, 
  ArrowRight,
  Loader2
} from 'lucide-react';

// 1. Updated interfaces to match actual database tables
interface DashboardStats {
  totalAdmissions: number;
  totalEnquiries: number;
  activeAnnouncements: number;
}

interface RecentActivity {
  id: string | number;
  action: string;
  timestamp: string;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDashboardData() {
      setLoading(true);
      setError(null);
      
      try {
        // Run all count queries concurrently for maximum performance
        const [
          { count: admissionsCount, error: admissionsError },
          { count: enquiriesCount, error: enquiriesError },
          { count: announcementsCount, error: announcementsError }
        ] = await Promise.all([
          supabase.from('admissions').select('*', { count: 'exact', head: true }),
          supabase.from('contacts').select('*', { count: 'exact', head: true }),
          supabase.from('announcements').select('*', { count: 'exact', head: true }).eq('is_active', true)
        ]);

        if (admissionsError && admissionsError.code !== '42P01') throw admissionsError;
        if (enquiriesError && enquiriesError.code !== '42P01') throw enquiriesError;
        if (announcementsError && announcementsError.code !== '42P01') throw announcementsError;

        setStats({
          totalAdmissions: admissionsCount || 0,
          totalEnquiries: enquiriesCount || 0,
          activeAnnouncements: announcementsCount || 0
        });

        // Fetch recent enquiries to populate the activity feed
        const { data: recentEnquiries, error: activityError } = await supabase
          .from('contacts')
          .select('id, name, created_at') // Include name for the activity feed
          .order('created_at', { ascending: false })
          .limit(4);

        if (activityError && activityError.code !== '42P01') throw activityError;

        const formattedActivities = (recentEnquiries || []).map((item) => {
          // Simple relative time formatter
          const date = new Date(item.created_at);
          return {
            id: item.id,
            action: `New message from ${item.name || 'a visitor'}`,
            timestamp: date.toLocaleDateString('en-NG', {
              month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
            })
          };
        });

        setActivities(formattedActivities);
      } catch (err: any) {
        console.error("Dashboard Fetch Error:", err);
        setError(err.message || 'An unexpected error occurred while loading the dashboard.');
      } finally {
        setLoading(false); 
      }
    }
    
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <Loader2 className="w-12 h-12 text-[#D4AF37] animate-spin mb-4" />
        <p className="text-gray-500 font-semibold animate-pulse">Syncing dashboard data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] bg-white rounded-2xl shadow-sm border border-red-100 p-8 text-center max-w-lg mx-auto mt-10">
        <AlertTriangle size={48} className="text-red-500 mb-4" />
        <p className="text-red-600 font-bold text-lg mb-4">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="bg-red-500 text-white px-6 py-2.5 rounded-xl font-medium shadow-md hover:bg-red-600 transition-colors"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full animate-in fade-in duration-500">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-[#3B2353]">Admin Overview</h2>
        <p className="text-gray-500 mt-2 font-medium">Welcome back. Here is the current status of MTSS operations.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* Admissions Card */}
        <div className="bg-[#3B2353] text-white p-6 rounded-2xl shadow-lg border border-[#2a193b] flex items-center justify-between hover:-translate-y-1 transition-transform">
          <div>
            <p className="text-[#D4AF37] text-sm font-bold uppercase tracking-wider mb-1">Total Admissions</p>
            <h3 className="text-4xl font-black">{stats?.totalAdmissions?.toLocaleString() ?? 0}</h3>
          </div>
          <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
            <FileText size={28} className="text-[#D4AF37]" />
          </div>
        </div>

        {/* Enquiries Card */}
        <div className="bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center justify-between hover:-translate-y-1 transition-transform">
          <div>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-1">Inbox Enquiries</p>
            <h3 className="text-4xl font-black text-[#3B2353]">{stats?.totalEnquiries?.toLocaleString() ?? 0}</h3>
          </div>
          <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
            <Mail size={28} className="text-blue-600" />
          </div>
        </div>

        {/* Announcements Card */}
        <div className="bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center justify-between hover:-translate-y-1 transition-transform">
          <div>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-1">Active Broadcasts</p>
            <h3 className="text-4xl font-black text-[#3B2353]">{stats?.activeAnnouncements ?? 0}</h3>
          </div>
          <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center border border-amber-100">
            <Megaphone size={28} className="text-amber-500" />
          </div>
        </div>
      </div>

      {/* Activity Feed & Quick Actions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Activity List */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
            <h3 className="text-lg font-bold text-[#3B2353] flex items-center gap-2">
              <History size={20} className="text-[#D4AF37]" />
              Recent Enquiries
            </h3>
          </div>
          <div className="p-0">
            <ul className="divide-y divide-gray-100">
              {activities.map((activity) => (
                <li key={activity.id} className="p-6 hover:bg-gray-50 transition-colors flex items-start gap-4">
                  <div className="mt-1.5 w-2.5 h-2.5 rounded-full bg-[#D4AF37] shrink-0 shadow-sm"></div>
                  <div>
                    <p className="font-semibold text-gray-800">{activity.action}</p>
                    <p className="text-sm text-gray-500 mt-1 font-medium">{activity.timestamp}</p>
                  </div>
                </li>
              ))}
            </ul>
            {activities.length === 0 && (
               <div className="p-10 text-center text-gray-500 font-medium">No recent activity found.</div>
            )}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-6">
             <h3 className="text-lg font-bold text-[#3B2353] mb-5 flex items-center gap-2">
               <Zap size={20} className="text-[#D4AF37]" />
               Quick Actions
             </h3>
             <div className="space-y-3">
                <Link href="/admin/announcements" className="w-full px-4 py-3.5 rounded-xl border border-gray-200 hover:border-[#3B2353] hover:bg-gray-50 transition-all font-semibold text-[#3B2353] flex items-center justify-between group">
                  <span>Create Announcement</span>
                  <ArrowRight size={18} className="text-gray-400 group-hover:text-[#3B2353] transition-colors" />
                </Link>
                <Link href="/admin/admissions" className="w-full px-4 py-3.5 rounded-xl border border-gray-200 hover:border-[#3B2353] hover:bg-gray-50 transition-all font-semibold text-[#3B2353] flex items-center justify-between group">
                  <span>Review Admissions</span>
                  <ArrowRight size={18} className="text-gray-400 group-hover:text-[#3B2353] transition-colors" />
                </Link>
                <Link href="/admin/enquiries" className="w-full px-4 py-3.5 rounded-xl border border-gray-200 hover:border-[#3B2353] hover:bg-gray-50 transition-all font-semibold text-[#3B2353] flex items-center justify-between group">
                  <span>Check Inbox</span>
                  <ArrowRight size={18} className="text-gray-400 group-hover:text-[#3B2353] transition-colors" />
                </Link>
             </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}