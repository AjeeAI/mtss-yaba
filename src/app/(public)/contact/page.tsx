'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Submission failed');

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err: any) {
      console.error('Error submitting contact form:', err);
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      
      {/* Premium Dark Header Background */}
      <div className="bg-[#3B2353] pt-32 pb-40 px-6 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D4AF37] blur-3xl"></div>
          <div className="absolute top-1/2 -left-24 w-72 h-72 rounded-full bg-[#A93226] blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-4">
          <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm font-bold">Get in Touch</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            We'd love to hear from you
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Whether you have questions about admissions, our curriculum, or campus life, our team is ready to assist you.
          </p>
        </div>
      </div>

      {/* Overlapping Contact Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-24 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Left Sidebar: Contact Information */}
          <div className="lg:w-2/5 bg-[#2a193b] p-10 md:p-12 text-white relative overflow-hidden flex flex-col justify-between">
            {/* Decorative circles */}
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mb-16 pointer-events-none"></div>
            <div className="absolute bottom-12 right-12 w-32 h-32 bg-white opacity-5 rounded-full pointer-events-none"></div>

            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-2">Contact Information</h3>
              <p className="text-gray-400 mb-10">
                Fill out the form and our administrative team will get back to you within 24 hours.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-[#D4AF37] mt-1 shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-white">Secondary School (Onike - Main Campus)</h4>
                    <p className="text-gray-400 text-sm mt-1 leading-relaxed">2, Olarewaju Adeniyi Close,<br/>Onike, Yaba, Lagos State</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="text-[#D4AF37] mt-1 shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-white">Nursery &amp; Primary School (Prayer City)</h4>
                    <p className="text-gray-400 text-sm mt-1 leading-relaxed">Kilometer 12, Lagos-Ibadan Expressway,<br/>Ibafo</p>
                    <p className="text-[#D4AF37] text-xs mt-1.5 font-medium">
                      Tel: 07031348090, 07012638125
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="text-[#D4AF37] mt-1 shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-white">Nursery &amp; Primary School (Akoka)</h4>
                    <p className="text-gray-400 text-sm mt-1 leading-relaxed">97/99, St. Finbarrs Road,<br/>Akoka, Lagos State</p>
                    <p className="text-[#D4AF37] text-xs mt-1.5 font-medium">
                      Tel: 08182610827, 07084474052
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="text-[#D4AF37] mt-1 shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-white">General Inquiries</h4>
                    <p className="text-gray-400 text-sm mt-1">Available during school hours (Mon - Fri: 8:00 AM - 4:00 PM)</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="text-[#D4AF37] mt-1 shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-white">Email Us</h4>
                    <a href="mailto:mountaintopiwaya@gmail.com" className="text-gray-400 text-sm mt-1 hover:text-[#D4AF37] transition-colors">
                      mountaintopiwaya@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-12 pt-8 border-t border-white/10 flex items-center space-x-3 text-sm text-gray-400">
              <Clock className="text-[#D4AF37]" size={18} />
              <span>Mon - Fri: 8:00 AM - 4:00 PM</span>
            </div>
          </div>

          {/* Right Area: Contact Form */}
          <div className="lg:w-3/5 p-10 md:p-14 bg-white">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {status === 'success' && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start space-x-3 text-emerald-800 animate-in fade-in slide-in-from-top-2">
                  <CheckCircle2 className="shrink-0 mt-0.5" size={20} />
                  <div>
                    <h4 className="font-bold">Message Sent!</h4>
                    <p className="text-sm mt-1 text-emerald-700">Thank you for reaching out. We have received your message and will contact you shortly.</p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-3 text-red-800 animate-in fade-in slide-in-from-top-2">
                  <AlertCircle className="shrink-0 mt-0.5" size={20} />
                  <div>
                    <h4 className="font-bold">Submission Failed</h4>
                    <p className="text-sm mt-1 text-red-700">{errorMessage}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Your Full Name <span className="text-[#A93226]">*</span></label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Email Address <span className="text-[#A93226]">*</span></label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+234 800 000 0000"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Subject <span className="text-[#A93226]">*</span></label>
                  <select
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all appearance-none"
                  >
                    <option value="" disabled>Select an inquiry type</option>
                    <option value="Admissions">Admissions Inquiry</option>
                    <option value="Academics">Academics & Curriculum</option>
                    <option value="General">General Inquiry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Your Message <span className="text-[#A93226]">*</span></label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you today?"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-[#3B2353] font-bold rounded-xl hover:bg-[#c5a130] transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-200 ml-auto"
              >
                {status === 'loading' ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={18} className="ml-1" />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}