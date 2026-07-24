'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';
import { Search, Eye, Filter, X, Mail, Phone, MapPin, Calendar, School, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

// 1. Expand the type to include all database columns
type Admission = {
  id: string;
  student_name: string;
  parent_name: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  admission_level: string;
  campus: string;
  address: string;
  start_term: string;
  previous_school: string | null;
  has_special_needs: boolean;
  special_needs_description: string | null;
  status: string;
  created_at: string;
};

export default function AdminAdmissionsPage() {
  const [applications, setApplications] = useState<Admission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [selectedApp, setSelectedApp] = useState<Admission | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      // Fetch ALL columns so we have the data ready for the modal
      const { data, error } = await supabase
        .from('admissions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) setApplications(data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Status Update Logic
  const handleStatusChange = async (newStatus: string) => {
    if (!selectedApp) return;
    setIsUpdating(true);
    
    try {
      const { error } = await supabase
        .from('admissions')
        .update({ status: newStatus })
        .eq('id', selectedApp.id);

      if (error) throw error;

      // Update the local state instantly so the UI reflects the change without a refresh
      setApplications(apps => 
        apps.map(app => app.id === selectedApp.id ? { ...app, status: newStatus } : app)
      );
      setSelectedApp({ ...selectedApp, status: newStatus });
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Failed to update status. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  const filteredApps = applications.filter(app => 
    app.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.parent_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'reviewed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'admitted': return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 relative">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admissions Pipeline</h1>
          <p className="text-gray-500 mt-1">Review and manage incoming student applications.</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent w-full md:w-64"
            />
          </div>
          <button className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50/50 border-b border-gray-200 text-gray-700">
              <tr>
                <th className="px-6 py-4 font-semibold">Student Name</th>
                <th className="px-6 py-4 font-semibold">Parent / Guardian</th>
                <th className="px-6 py-4 font-semibold">Level</th>
                <th className="px-6 py-4 font-semibold">Campus</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Date Submitted</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    <div className="flex justify-center mb-4">
                      <div className="w-6 h-6 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    Loading applications...
                  </td>
                </tr>
              ) : filteredApps.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    No applications found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredApps.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4 font-medium text-gray-900">{app.student_name}</td>
                    <td className="px-6 py-4">{app.parent_name}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2.5 py-1 rounded-md bg-gray-100 text-xs font-medium text-gray-700">
                        {app.admission_level}
                      </span>
                    </td>
                    <td className="px-6 py-4">{app.campus}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {format(new Date(app.created_at), 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {/* Open Modal Button */}
                      <button 
                        onClick={() => setSelectedApp(app)}
                        className="text-gray-400 hover:text-[#3B2353] transition-colors p-1.5 rounded-lg hover:bg-gray-100"
                        title="View Application Details"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over Modal for Application Details */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
            onClick={() => setSelectedApp(null)}
          />
          
          {/* Modal Content */}
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Application Details</h2>
                <p className="text-sm text-gray-500">Submitted on {format(new Date(selectedApp.created_at), 'MMMM d, yyyy h:mm a')}</p>
              </div>
              <button 
                onClick={() => setSelectedApp(null)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8 space-y-8">
              
              {/* Status Control */}
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Current Status</h3>
                  <p className="text-sm text-gray-500">Update the application progress here.</p>
                </div>
                <div className="flex items-center space-x-3">
                  <select 
                    value={selectedApp.status}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    disabled={isUpdating}
                    className={`font-medium text-sm rounded-lg border-2 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#D4AF37] ${getStatusColor(selectedApp.status)} ${isUpdating ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <option value="Pending" className="bg-white text-gray-900">Pending</option>
                    <option value="Reviewed" className="bg-white text-gray-900">Reviewed</option>
                    <option value="Admitted" className="bg-white text-gray-900">Admitted</option>
                    <option value="Rejected" className="bg-white text-gray-900">Rejected</option>
                  </select>
                </div>
              </div>

              {/* Grid Layout for Data */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Student Info */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-[#3B2353] border-b border-gray-100 pb-2">Student Information</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Full Name</p>
                      <p className="font-medium text-gray-900">{selectedApp.student_name}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Date of Birth</p>
                        <p className="font-medium text-gray-900 flex items-center gap-2">
                          <Calendar size={16} className="text-gray-400" />
                          {format(new Date(selectedApp.dob), 'MMM d, yyyy')}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Gender</p>
                        <p className="font-medium text-gray-900">{selectedApp.gender}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Parent Info */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-[#3B2353] border-b border-gray-100 pb-2">Guardian Information</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Name</p>
                      <p className="font-medium text-gray-900">{selectedApp.parent_name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Contact</p>
                      <p className="font-medium text-gray-900 flex items-center gap-2 mt-1">
                        <Mail size={16} className="text-gray-400" />
                        <a href={`mailto:${selectedApp.email}`} className="text-[#A93226] hover:underline">{selectedApp.email}</a>
                      </p>
                      <p className="font-medium text-gray-900 flex items-center gap-2 mt-1">
                        <Phone size={16} className="text-gray-400" />
                        <a href={`tel:${selectedApp.phone}`} className="text-[#A93226] hover:underline">{selectedApp.phone}</a>
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Home Address</p>
                      <p className="font-medium text-gray-900 flex items-start gap-2 mt-1">
                        <MapPin size={16} className="text-gray-400 mt-0.5 shrink-0" />
                        {selectedApp.address}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Application Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-[#3B2353] border-b border-gray-100 pb-2">Academic Details</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Admission Level</p>
                      <p className="font-medium text-gray-900">{selectedApp.admission_level}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Preferred Campus</p>
                      <p className="font-medium text-gray-900">{selectedApp.campus}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Start Term</p>
                      <p className="font-medium text-gray-900">{selectedApp.start_term}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Previous School</p>
                      <p className="font-medium text-gray-900 flex items-center gap-2 mt-1">
                        <School size={16} className="text-gray-400" />
                        {selectedApp.previous_school || 'None provided'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Medical Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-[#3B2353] border-b border-gray-100 pb-2">Medical & Special Needs</h3>
                  
                  {selectedApp.has_special_needs ? (
                    <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                      <div className="flex items-center gap-2 text-red-800 font-semibold mb-2">
                        <AlertCircle size={18} />
                        Needs Noted
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {selectedApp.special_needs_description}
                      </p>
                    </div>
                  ) : (
                    <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
                      <p className="text-sm text-gray-500">No special learning or medical needs indicated on the application.</p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}