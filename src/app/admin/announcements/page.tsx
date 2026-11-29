'use client';

import { useState, useEffect } from 'react';
import { Megaphone, AlertTriangle, Plus, X } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { Broadcast } from '@/types/broadcast';
import CreateForm from '@/components/admin/announcements/CreateForm';
import BroadcastsTable from '@/components/admin/announcements/BroadcastTable';
import ConfirmModal from '@/components/ConfirmModal';

export default function AnnouncementsPage() {
  const [broadcasts, setBroadcasts] = useState<Broadcast[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  // --- Form Modal State ---
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingBroadcast, setEditingBroadcast] = useState<Broadcast | null>(null);

  // --- Deletion State ---
  const [itemToDelete, setItemToDelete] = useState<string | number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const formatDate = (dateString: string | null) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  async function fetchBroadcasts() {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase
        .from('announcements')
        .select('*')

        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedData: Broadcast[] = (data || []).map((item) => ({
        id: item.id,
        title: item.title,
        body: item.message,
        createdAt: formatDate(item.created_at) || '',
        expiresAt: formatDate(item.expires_at),
        rawExpiresAt: item.expires_at,
        isActive: item.is_active
      }));

      setBroadcasts(formattedData);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch announcements');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBroadcasts();
  }, []);

  // --- Form Modal Handlers ---
  const handleAddBroadcast = () => {
    fetchBroadcasts();
    setEditingBroadcast(null);
    setIsFormModalOpen(false); // Close the form modal on success
  };

  const handleEditClick = (broadcast: Broadcast) => {
    setEditingBroadcast(broadcast);
    setIsFormModalOpen(true); // Open the form modal with the selected broadcast
  };

  const handleCloseFormModal = () => {
    setEditingBroadcast(null);
    setIsFormModalOpen(false);
  };

  // --- Delete Modal Handlers ---
  const handleDeleteBroadcast = (id: string | number) => {
    setItemToDelete(id); 
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    
    setIsDeleting(true);
    try {
      const { error } = await supabase.from('announcements').delete().eq('id', itemToDelete);
      if (error) throw error;
      setBroadcasts(prev => prev.filter(broadcast => broadcast.id !== itemToDelete));
    } catch (err: any) {
      alert("Failed to delete announcement: " + err.message);
    } finally {
      setIsDeleting(false);
      setItemToDelete(null);
    }
  };

  return (
    <div className="max-w-[var(--max-content-width)] mx-auto w-full relative pb-12">
      
      {/* Header with Create Button */}
      <header className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div>
          <h2 className="text-3xl font-bold text-admin-primary">Announcements Hub</h2>
          <p className="text-gray-500 mt-2 font-medium">Broadcast critical updates to faculty, students, and staff.</p>
        </div>
        <button 
          onClick={() => setIsFormModalOpen(true)}
          className="bg-admin-gold text-admin-primary-container px-6 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-sm shrink-0"
        >
          <Plus size={20} /> Create Announcement
        </button>
      </header>

      {/* Top Stats Row */}
      <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="bg-admin-primary rounded-xl shadow-md p-6 text-white border border-admin-primary-container inline-block min-w-[250px]">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="text-sm text-admin-gold/80 uppercase tracking-wide font-semibold mb-1">Active Broadcasts</p>
              <p className="text-4xl font-bold">{broadcasts.length}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-admin-primary-container flex items-center justify-center shrink-0">
              <Megaphone size={24} className="text-admin-gold" />
            </div>
          </div>
        </div>
      </div>

      {/* Full Width Data Table */}
      <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
        {loading ? (
          <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl shadow-sm border border-gray-100 min-h-[400px]">
            <div className="w-12 h-12 border-4 border-gray-100 border-t-admin-primary rounded-full animate-spin mb-4"></div>
            <p className="text-gray-500 font-medium">Loading broadcasts...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl shadow-sm border border-admin-error min-h-[400px] text-center">
            <AlertTriangle size={48} className="text-admin-error mb-4" />
            <p className="text-admin-error font-bold text-lg mb-4">{error}</p>
            <button 
              onClick={fetchBroadcasts} 
              className="bg-admin-error text-white px-6 py-2 rounded font-bold hover:opacity-90 transition-opacity"
            >
              Try Again
            </button>
          </div>
        ) : (
          <BroadcastsTable 
            broadcasts={broadcasts} 
            onDelete={handleDeleteBroadcast}
            onEdit={handleEditClick}
          />
        )}
      </div>

      {/* --- CUSTOM CONFIRMATION MODAL (For Deletions) --- */}
      <ConfirmModal
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={confirmDelete}
        title="Delete Announcement"
        message="Are you sure you want to permanently delete this announcement? It will be immediately removed from the live site."
        confirmText="Delete"
        type="danger"
        isLoading={isDeleting}
      />

      {/* --- CREATE / EDIT FORM MODAL --- */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-gray-50 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-300 relative border border-gray-200">
            
            {/* Close Button */}
            <button 
              onClick={handleCloseFormModal}
              className="absolute top-4 right-4 z-10 p-2 bg-gray-100 hover:bg-gray-200 hover:text-red-600 text-gray-500 rounded-full transition-colors shadow-sm"
              title="Close Form"
            >
              <X size={20} />
            </button>

            {/* Injected Form Component */}
            <div className="p-2 pt-6">
              <CreateForm 
                onAdd={handleAddBroadcast} 
                editingBroadcast={editingBroadcast}
                onCancelEdit={handleCloseFormModal}
              />
            </div>
            
          </div>
        </div>
      )}
      
    </div>
  );
}