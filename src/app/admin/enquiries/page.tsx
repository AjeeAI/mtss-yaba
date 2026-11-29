'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';
import { Mail, Calendar, ChevronDown, ChevronUp, Trash2, Reply, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import ConfirmModal from '@/components/ConfirmModal'; // <-- Added import

type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: string;
  created_at: string;
};

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState<string | null>(null);
  
  // --- Deletion State ---
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) setEnquiries(data);
    } catch (error) {
      console.error('Error fetching enquiries:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    setIsUpdating(id);
    try {
      const { error } = await supabase
        .from('contacts')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;

      setEnquiries(items => 
        items.map(item => item.id === id ? { ...item, status: newStatus } : item)
      );
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Failed to update status. Please try again.');
    } finally {
      setIsUpdating(null);
    }
  };

  // --- 1. Trigger the Modal ---
  const handleDeleteClick = (id: string) => {
    setItemToDelete(id);
  };

  // --- 2. Execute the Deletion ---
  const executeDelete = async () => {
    if (!itemToDelete) return;

    setIsDeleting(true);
    try {
      const { error } = await supabase
        .from('contacts')
        .delete()
        .eq('id', itemToDelete);

      if (error) throw error;

      setEnquiries(items => items.filter(item => item.id !== itemToDelete));
      if (expandedId === itemToDelete) setExpandedId(null);
    } catch (err) {
      console.error('Failed to delete message:', err);
      alert('Failed to delete message.');
    } finally {
      setIsDeleting(false);
      setItemToDelete(null); // Close the modal
    }
  };

  const toggleExpand = (enq: Enquiry) => {
    // If opening an unread message, automatically mark it as read
    if (expandedId !== enq.id && enq.status === 'Unread') {
      handleStatusChange(enq.id, 'Read');
    }
    setExpandedId(expandedId === enq.id ? null : enq.id);
  };

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto w-full min-h-screen bg-gray-50/30 relative">
      
      {/* Header matching the screenshot */}
      <div className="flex items-center gap-3 mb-8">
        <Mail className="w-7 h-7 text-blue-600" strokeWidth={2} />
        <h1 className="text-2xl font-bold text-[#0f172a]">Inbox Messages</h1>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="py-12 text-center text-gray-500">
            <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            Loading messages...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-12 text-center text-gray-500">
            No messages in your inbox.
          </div>
        ) : (
          enquiries.map((enq) => {
            const isExpanded = expandedId === enq.id;

            return (
              <div 
                key={enq.id} 
                className={`bg-white border rounded-xl overflow-hidden transition-all duration-200 ${
                  isExpanded ? 'border-gray-300 shadow-md' : 'border-gray-200 hover:border-gray-300 shadow-sm'
                }`}
              >
                {/* Collapsed View (Matches Screenshot exactly) */}
                <div 
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-5 cursor-pointer bg-white"
                  onClick={() => toggleExpand(enq)}
                >
                  <div className="flex items-center gap-4">
                    {/* Optional Red Dot for Unread */}
                    {enq.status === 'Unread' && (
                      <div className="w-2.5 h-2.5 bg-red-500 rounded-full shrink-0"></div>
                    )}
                    <div>
                      <h3 className="text-[17px] font-medium text-[#0f172a] tracking-tight">{enq.subject}</h3>
                      <p className="text-[15px] text-[#059669] mt-0.5">{enq.name}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 text-gray-400 mt-3 sm:mt-0">
                    <div className="flex items-center gap-1.5 text-[13px]">
                      <Calendar size={14} />
                      {/* Formats exact to screenshot: 2/5/2026 10:41 PM */}
                      {format(new Date(enq.created_at), 'M/d/yyyy h:mm a')}
                    </div>
                    {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </div>

                {/* Expanded View (Reveals message & actions) */}
                {isExpanded && (
                  <div className="border-t border-gray-100 bg-gray-50/50 p-6 animate-in slide-in-from-top-2 duration-200">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      
                      {/* Left Side: Message Content */}
                      <div className="md:col-span-2 space-y-4">
                        <div>
                          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Message</h4>
                          <div className="bg-white border border-gray-200 rounded-lg p-4 text-gray-700 whitespace-pre-wrap leading-relaxed text-[15px]">
                            {enq.message}
                          </div>
                        </div>
                      </div>

                      {/* Right Side: Contact Details & Actions */}
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Contact Details</h4>
                          <div className="space-y-2 bg-white border border-gray-200 rounded-lg p-4">
                            <div>
                              <p className="text-xs text-gray-500">Email Address</p>
                              <a href={`mailto:${enq.email}`} className="text-sm font-medium text-blue-600 hover:underline">
                                {enq.email}
                              </a>
                            </div>
                            {enq.phone && (
                              <div className="pt-2">
                                <p className="text-xs text-gray-500">Phone Number</p>
                                <a href={`tel:${enq.phone}`} className="text-sm font-medium text-gray-800 hover:underline">
                                  {enq.phone}
                                </a>
                              </div>
                            )}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Actions</h4>
                          <div className="flex flex-col gap-2">
                            <a 
                              href={`mailto:${enq.email}?subject=Re: ${enq.subject}`}
                              onClick={() => {
                                if (enq.status !== 'Replied') handleStatusChange(enq.id, 'Replied');
                              }}
                              className="w-full py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                            >
                              <Reply size={16} />
                              Reply via Email
                            </a>
                            
                            {enq.status !== 'Read' && enq.status !== 'Replied' && (
                              <button 
                                onClick={() => handleStatusChange(enq.id, 'Read')}
                                disabled={isUpdating === enq.id}
                                className="w-full py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                              >
                                <CheckCircle size={16} />
                                {isUpdating === enq.id ? 'Updating...' : 'Mark as Read'}
                              </button>
                            )}

                            <button 
                              onClick={() => handleDeleteClick(enq.id)}
                              className="w-full py-2 bg-white border border-red-200 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2 mt-2"
                            >
                              <Trash2 size={16} />
                              Delete
                            </button>
                          </div>
                        </div>
                        
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* --- CUSTOM CONFIRMATION MODAL --- */}
      <ConfirmModal
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={executeDelete}
        title="Delete Message"
        message="Are you sure you want to permanently delete this message? This action cannot be undone."
        confirmText="Delete Message"
        type="danger"
        isLoading={isDeleting}
      />

    </div>
  );
}