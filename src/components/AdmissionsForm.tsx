'use client';

import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AdmissionsForm() {
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    phone: '',
    studentName: '',
    dob: '',
    gender: '',
    admissionLevel: '',
    campus: 'Mountain Top Secondary School (Onike, Yaba)',
    previousSchool: '',
    address: '',
    startTerm: '',
    hasSpecialNeeds: false,
    specialNeedsDescription: '',
    confirmed: false,
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.confirmed) {
      setStatus('error');
      setErrorMessage('You must confirm the information is accurate.');
      return;
    }
    
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Submission failed');

      setStatus('success');
      // Reset form
      setFormData({
        parentName: '', email: '', phone: '', studentName: '', dob: '', gender: '',
        admissionLevel: '', campus: 'Mountain Top Secondary School (Onike, Yaba)', previousSchool: '', address: '', startTerm: '',
        hasSpecialNeeds: false, specialNeedsDescription: '', confirmed: false
      });
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div id="admissions" className="w-full max-w-4xl mx-auto bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl">
      <div className="mb-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Online Admission Application</h2>
        <p className="text-gray-300">Complete the form below to apply for admission into Mountain Top Secondary School (Onike, Yaba).</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {status === 'success' && (
          <div className="p-4 bg-emerald-500/20 border border-emerald-500/50 rounded-2xl flex items-center space-x-3 text-emerald-300">
            <CheckCircle2 size={24} />
            <span>Application submitted successfully! Check your email for further entrance exam instructions.</span>
          </div>
        )}

        {status === 'error' && (
          <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-2xl flex items-center space-x-3 text-red-300">
            <AlertCircle size={24} />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Section 1: Parent/Guardian Info */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#D4AF37] border-b border-white/10 pb-2">Parent / Guardian Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Full Name *</label>
              <input type="text" name="parentName" required value={formData.parentName} onChange={handleChange} className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Phone Number *</label>
              <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+234..." className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-300">Email Address *</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-300">Home Address *</label>
              <input type="text" name="address" required value={formData.address} onChange={handleChange} className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
            </div>
          </div>
        </div>

        {/* Section 2: Student Info */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#D4AF37] border-b border-white/10 pb-2">Student Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-300">Student's Full Name *</label>
              <input type="text" name="studentName" required value={formData.studentName} onChange={handleChange} className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Date of Birth *</label>
              <input type="date" name="dob" required value={formData.dob} onChange={handleChange} className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Gender *</label>
              <select name="gender" required value={formData.gender} onChange={handleChange} className="w-full bg-[#1a0f26] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]">
                <option value="" disabled>Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Application Details */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#D4AF37] border-b border-white/10 pb-2">Application Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">School / Campus</label>
              <input 
                type="text" 
                readOnly 
                value="Mountain Top Secondary School (Onike, Yaba)" 
                className="w-full bg-[#1a0f26]/70 border border-white/10 rounded-xl px-4 py-3 text-[#D4AF37] font-semibold cursor-not-allowed focus:outline-none" 
              />
              <input type="hidden" name="campus" value="Mountain Top Secondary School (Onike, Yaba)" />
              <p className="text-[11px] text-gray-400">Main day secondary campus. For sister branches, see advisory notice above.</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Admission Level *</label>
              <select name="admissionLevel" required value={formData.admissionLevel} onChange={handleChange} className="w-full bg-[#1a0f26] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]">
                <option value="" disabled>Select Level</option>
                <option value="JSS 1">JSS 1 (Junior Secondary 1)</option>
                <option value="JSS 2">JSS 2 (Junior Secondary 2)</option>
                <option value="JSS 3">JSS 3 (Junior Secondary 3)</option>
                <option value="SSS 1 Science">SSS 1 Science</option>
                <option value="SSS 1 Commercial">SSS 1 Commercial</option>
                <option value="SSS 1 Arts">SSS 1 Arts</option>
                <option value="SSS 2 Science">SSS 2 Science</option>
                <option value="SSS 2 Commercial">SSS 2 Commercial</option>
                <option value="SSS 2 Arts">SSS 2 Arts</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Preferred Start Term *</label>
              <select name="startTerm" required value={formData.startTerm} onChange={handleChange} className="w-full bg-[#1a0f26] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]">
                <option value="" disabled>Select Term</option>
                <option value="First Term (September)">First Term (September)</option>
                <option value="Second Term (January)">Second Term (January)</option>
                <option value="Third Term (April/May)">Third Term (April/May)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Previous School Attended</label>
              <input type="text" name="previousSchool" value={formData.previousSchool} onChange={handleChange} placeholder="e.g. Previous School Name" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
            </div>
          </div>
        </div>

        {/* Section 4: Medical / Special Needs */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3 bg-black/20 p-4 rounded-xl border border-white/5">
            <input 
              type="checkbox" 
              name="hasSpecialNeeds" 
              id="hasSpecialNeeds"
              checked={formData.hasSpecialNeeds} 
              onChange={handleChange} 
              className="w-5 h-5 accent-[#D4AF37]"
            />
            <label htmlFor="hasSpecialNeeds" className="text-sm font-medium text-gray-300 cursor-pointer">
              Does the student have any special learning or medical needs?
            </label>
          </div>
          
          {formData.hasSpecialNeeds && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-4 duration-300">
              <label htmlFor="specialNeedsDescription" className="text-sm font-medium text-[#D4AF37]">Please describe the student's support needs *</label>
              <textarea 
                id="specialNeedsDescription"
                name="specialNeedsDescription" 
                required={formData.hasSpecialNeeds}
                rows={3} 
                value={formData.specialNeedsDescription} 
                onChange={handleChange} 
                className="w-full bg-black/30 border border-[#D4AF37]/50 rounded-xl p-4 text-white focus:outline-none focus:border-[#D4AF37] resize-none" 
              />
            </div>
          )}
        </div>

        {/* Section 5: Confirmation & Submit */}
        <div className="space-y-6 pt-4 border-t border-white/10">
          <div className="flex items-start space-x-3">
            <input 
              type="checkbox" 
              name="confirmed" 
              id="confirmed"
              required
              checked={formData.confirmed} 
              onChange={handleChange} 
              className="w-5 h-5 mt-1 accent-[#D4AF37]"
            />
            <label htmlFor="confirmed" className="text-sm text-gray-400 cursor-pointer">
              I confirm that the information provided is accurate to the best of my knowledge. I understand that all fee payments must be made directly to official school bank accounts (no cash allowed).
            </label>
          </div>

          <button type="submit" disabled={status === 'loading'} className="w-full py-4 bg-[#D4AF37] text-[#3B2353] font-bold rounded-xl hover:bg-[#c5a130] transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer shadow-lg">
            {status === 'loading' ? (
              <span>Processing Application...</span>
            ) : (
              <>
                <span>Submit Application</span>
                <Send size={18} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}