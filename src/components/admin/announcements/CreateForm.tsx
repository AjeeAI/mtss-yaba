'use client';

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { BellPlus, Send, Loader2, X, Calendar } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { Announcement, FormErrors } from '@/types/announcement';
import { Broadcast } from '@/types/broadcast';

interface CreateFormProps {
  onAdd: () => void;
  editingBroadcast: Broadcast | null;
  onCancelEdit: () => void;
}

export default function CreateForm({ onAdd, editingBroadcast, onCancelEdit }: CreateFormProps) {
  const [formData, setFormData] = useState<Announcement>({
    title: '',
    body: '',
    expiresAt: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync the form with the broadcast data when editingBroadcast changes
  useEffect(() => {
    if (editingBroadcast) {
      let formattedDate = '';
      
      // Look for the raw timestamp first, fallback to the formatted string
      const targetDate = editingBroadcast.rawExpiresAt || editingBroadcast.expiresAt;
      
      if (targetDate) {
        // Parse the incoming string and convert to strict YYYY-MM-DDTHH:mm format
        const d = new Date(targetDate);
        if (!isNaN(d.getTime())) {
          // Adjust for timezone offset so it displays the correct local time
          const offset = d.getTimezoneOffset() * 60000;
          formattedDate = new Date(d.getTime() - offset).toISOString().slice(0, 16);
        }
      }

      setFormData({
        title: editingBroadcast.title,
        body: editingBroadcast.body,
        expiresAt: formattedDate
      });
    } else {
      setFormData({ title: '', body: '', expiresAt: '' });
      setErrors({});
    }
  }, [editingBroadcast]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required.';
    if (!formData.body.trim()) newErrors.body = 'Message body is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    try {
      // --- THE FIX: Convert local time to standard UTC before saving ---
      let expiryToSave = null;
      if (formData.expiresAt) {
        // This converts the "YYYY-MM-DDTHH:mm" local time into a proper UTC ISO string
        expiryToSave = new Date(formData.expiresAt).toISOString();
      }

      if (editingBroadcast) {
        // UPDATE Logic
        const { error } = await supabase
          .from('announcements')
          .update({
            title: formData.title,
            message: formData.body,
            expires_at: expiryToSave // <-- Save the converted time
          })
          .eq('id', editingBroadcast.id);
        
        if (error) throw error;
      } else {
        // INSERT Logic
        const { error } = await supabase
          .from('announcements')
          .insert([{
            title: formData.title,
            message: formData.body,
            expires_at: expiryToSave, // <-- Save the converted time
            is_active: true
          }]);
        
        if (error) throw error;
      }

      setFormData({ title: '', body: '', expiresAt: '' });
      onCancelEdit(); // Clear edit mode
      onAdd();        // Refresh list
    } catch (err: any) {
      console.error("Submission error:", err);
      alert("Failed to save announcement: " + (err.message || "Unknown error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg shadow-black/5 border border-gray-100 overflow-hidden">
      
      <div className="px-6 py-4 border-b border-gray-100 bg-white/80 backdrop-blur-md flex justify-between items-center">
        <h3 className="text-lg font-bold text-admin-primary flex items-center gap-3">
          <div className="bg-admin-primary/5 p-1.5 rounded-lg text-admin-primary">
            <BellPlus size={18} /> 
          </div>
          {editingBroadcast ? 'Edit Announcement' : 'New Announcement'}
        </h3>
      </div>
      
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="space-y-2">
            <label className="block text-gray-500 uppercase text-[10px] tracking-widest font-bold" htmlFor="title">
              Title <span className="text-admin-error">*</span>
            </label>
            <input 
              id="title" 
              name="title" 
              value={formData.title} 
              onChange={handleChange} 
              placeholder="Enter headline..." 
              className={`w-full rounded-lg border px-4 py-2 text-sm transition-all duration-200 outline-none placeholder:text-gray-400 ${
                errors.title 
                  ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                  : 'border-gray-200 bg-gray-50/50 hover:border-gray-300 focus:bg-white focus:border-admin-primary focus:ring-2 focus:ring-admin-primary/20'
              }`}
              disabled={isSubmitting} 
            />
            {errors.title && <p className="text-admin-error text-xs font-medium">{errors.title}</p>}
          </div>

          <div className="space-y-2">
            <label className="block text-gray-500 uppercase text-[10px] tracking-widest font-bold" htmlFor="body">
              Message <span className="text-admin-error">*</span>
            </label>
            <textarea 
              id="body" 
              name="body" 
              value={formData.body} 
              onChange={handleChange} 
              placeholder="Draft your announcement..." 
              className={`w-full rounded-lg border px-4 py-2 text-sm transition-all duration-200 outline-none resize-none placeholder:text-gray-400 ${
                errors.body 
                  ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                  : 'border-gray-200 bg-gray-50/50 hover:border-gray-300 focus:bg-white focus:border-admin-primary focus:ring-2 focus:ring-admin-primary/20'
              }`}
              rows={4} 
              disabled={isSubmitting} 
            />
            {errors.body && <p className="text-admin-error text-xs font-medium">{errors.body}</p>}
          </div>

          <div className="space-y-2">
            <label className="block text-gray-500 uppercase text-[10px] tracking-widest font-bold" htmlFor="expiry">
              Expiration <span className="text-gray-400 font-medium normal-case tracking-normal">(Optional)</span>
            </label>
            <div className="relative group">
              <input 
                type="datetime-local" 
                id="expiry" 
                name="expiresAt" 
                value={formData.expiresAt} 
                onChange={handleChange} 
                className="w-full rounded-lg border border-gray-200 bg-gray-50/50 pl-4 pr-10 py-2 text-sm text-gray-700 transition-all duration-200 outline-none hover:border-gray-300 focus:bg-white focus:border-admin-primary focus:ring-2 focus:ring-admin-primary/20 appearance-none cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer" 
                disabled={isSubmitting} 
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-admin-primary group-focus-within:text-admin-primary transition-colors">
                <Calendar size={16} />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting} 
            className="w-full bg-admin-gold text-admin-primary-container font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-md hover:opacity-90 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Send size={18} /> 
            )}
            {editingBroadcast ? 'Update Announcement' : 'Broadcast Announcement'}
          </button>
          
        </form>
      </div>
    </div>
  );
}