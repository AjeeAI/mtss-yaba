'use client';

import { useState, useEffect, useMemo } from 'react';
import { Upload, Loader2, X, Save, MapPin } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { DEFAULT_CAMPUS, GALLERY_CAMPUSES } from '@/lib/gallery';
import UploadModal from '@/components/admin/admin-gallery/UploadModal';
import AlbumGrid from '@/components/admin/admin-gallery/AlbumGrid';
import MediaGrid from '@/components/admin/admin-gallery/MediaGrid';
import ConfirmModal from '@/components/ConfirmModal'; 

export default function AdminGalleryPage() {
  const [media, setMedia] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCampus, setActiveCampus] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All'); 
  const [activeAlbum, setActiveAlbum] = useState<string | null>(null); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // --- Edit State ---
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // --- New Deletion State ---
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchMedia();
  }, []);

  async function fetchMedia() {
    setLoading(true);
    const { data, error } = await supabase
      .from('gallery_media')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (data) setMedia(data);
    if (error) console.error("Error fetching media:", error);
    setLoading(false);
  }

  // --- Updated Delete Logic ---
  function triggerDelete(id: string) {
    setItemToDelete(id); // Opens the modal
  }

  async function confirmDelete() {
    if (!itemToDelete) return;
    
    setIsDeleting(true);
    try {
      const { error } = await supabase.from('gallery_media').delete().eq('id', itemToDelete);
      if (error) throw error;
      
      await fetchMedia(); // Refresh grid after successful deletion
    } catch (error) {
      console.error("Error deleting media:", error);
      alert("Failed to delete the item.");
    } finally {
      setIsDeleting(false);
      setItemToDelete(null); // Closes the modal
    }
  }

  // --- Save Logic ---
  async function handleEditSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editingItem) return;

    const updatedCampus = editingItem.campus || DEFAULT_CAMPUS;
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('gallery_media')
        .update({
          campus: updatedCampus,
          category: editingItem.category,
          album: editingItem.album,
          alt_text: editingItem.alt_text, // <--- Corrected to alt_text
        })
        .eq('id', editingItem.id);

      if (error) throw error;
      
      // Update local state for instant UI refresh
      const updatedItem = { ...editingItem, campus: updatedCampus };
      setMedia(media.map(item => item.id === editingItem.id ? updatedItem : item));
      setEditingItem(null);
    } catch (err) {
      console.error("Error updating item:", err);
      alert("Failed to update. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  const campusFilteredMedia = useMemo(() => {
    if (activeCampus === 'All') return media;
    return media.filter(item => (item.campus || DEFAULT_CAMPUS) === activeCampus);
  }, [media, activeCampus]);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(campusFilteredMedia.map(item => item.category).filter(Boolean)));
    return ['All', ...uniqueCategories];
  }, [campusFilteredMedia]);

  const filteredMedia = useMemo(() => {
    return activeCategory === 'All' ? campusFilteredMedia : campusFilteredMedia.filter(item => item.category === activeCategory);
  }, [campusFilteredMedia, activeCategory]);

  const albums = useMemo(() => {
    const groups: Record<string, any[]> = {};
    filteredMedia.forEach(item => {
      const albumName = item.album || 'Uncategorized';
      if (!groups[albumName]) groups[albumName] = [];
      groups[albumName].push(item);
    });
    return groups;
  }, [filteredMedia]);

  useEffect(() => {
    if (activeAlbum && (!albums[activeAlbum] || albums[activeAlbum].length === 0)) setActiveAlbum(null);
  }, [albums, activeAlbum]);

  return (
    <div className="max-w-[var(--max-content-width)] mx-auto w-full animate-fade-in relative pb-12">
      <header className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-admin-primary">Gallery Manager</h2>
          <p className="text-gray-500 mt-2 font-medium">Add, categorize, and manage public media.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-admin-gold text-admin-primary-container px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:opacity-90 transition-opacity shadow-sm"
        >
          <Upload size={20} /> Upload New
        </button>
      </header>

      {/* Campus & Dynamic Category Filters */}
      {!activeAlbum && !loading && (
        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap gap-2 items-center justify-center">
            <button
              onClick={() => { setActiveCampus('All'); setActiveCategory('All'); setActiveAlbum(null); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200 ${
                activeCampus === 'All'
                  ? 'bg-admin-gold text-admin-primary-container shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <MapPin size={13} />
              All Campuses
            </button>
            {GALLERY_CAMPUSES.map((campus) => (
              <button
                key={campus.slug}
                onClick={() => { setActiveCampus(campus.slug); setActiveCategory('All'); setActiveAlbum(null); }}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200 ${
                  activeCampus === campus.slug
                    ? 'bg-admin-gold text-admin-primary-container shadow-sm'
                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <MapPin size={13} />
                {campus.label}
              </button>
            ))}
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2 items-center justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setActiveAlbum(null); }}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    activeCategory === cat ? 'bg-admin-primary text-white shadow-md transform scale-105' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="animate-spin text-admin-primary" size={32} /></div>
      ) : (
        <div className="animate-in fade-in duration-300">
          {!activeAlbum ? (
            <AlbumGrid albums={albums} onSelectAlbum={setActiveAlbum} />
          ) : (
            <MediaGrid 
              activeAlbum={activeAlbum} 
              activeCategory={activeCategory}
              items={albums[activeAlbum]} 
              onBack={() => setActiveAlbum(null)}
              onDelete={triggerDelete}
              onEdit={setEditingItem} 
            />
          )}
        </div>
      )}

      <UploadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={() => { setIsModalOpen(false); fetchMedia(); }}
        media={media}
        defaultCampus={activeCampus === 'All' ? DEFAULT_CAMPUS : activeCampus}
      />

      {/* --- EDIT MODAL --- */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            
            <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-gray-50/50">
              <h3 className="text-xl font-bold text-admin-primary">Edit Media Labels</h3>
              <button 
                onClick={() => setEditingItem(null)}
                className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleEditSave} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Campus</label>
                <select
                  value={editingItem.campus || DEFAULT_CAMPUS}
                  onChange={(e) => setEditingItem({ ...editingItem, campus: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-admin-primary/20 focus:border-admin-primary transition-all outline-none"
                >
                  {GALLERY_CAMPUSES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Category (Pill Filter)</label>
                <input 
                  type="text"
                  required
                  value={editingItem.category || ''}
                  onChange={(e) => setEditingItem({...editingItem, category: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-admin-primary/20 focus:border-admin-primary transition-all outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Album Name</label>
                <input 
                  type="text"
                  value={editingItem.album || ''}
                  onChange={(e) => setEditingItem({...editingItem, album: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-admin-primary/20 focus:border-admin-primary transition-all outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Alt Text / Description</label>
                <textarea 
                  value={editingItem.alt_text || ''} // <--- Corrected to alt_text
                  onChange={(e) => setEditingItem({...editingItem, alt_text: e.target.value})} // <--- Corrected to alt_text
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-admin-primary/20 focus:border-admin-primary transition-all outline-none resize-none"
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="flex-1 px-4 py-3 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 px-4 py-3 rounded-xl font-bold text-admin-primary-container bg-admin-primary hover:opacity-90 hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* --- CUSTOM CONFIRMATION MODAL --- */}
      <ConfirmModal
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={confirmDelete}
        title="Delete Media"
        message="Are you sure you want to permanently delete this item from the gallery? This action cannot be undone."
        confirmText="Delete"
        type="danger"
        isLoading={isDeleting}
      />

    </div>
  );
}