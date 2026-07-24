'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { Loader2, Mail, Lock, AlertCircle } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    } else {
      router.push('/admin/dashboard');
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden p-4">
      
      {/* 1. Full-Screen Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-105"
        style={{ backgroundImage: `url('https://res.cloudinary.com/dzt3imk5w/image/upload/v1778089560/imgi_19_655211024_18082785305364612_6761735849518066849_n_xd77bt.jpg')` }}
      />
      
      {/* 2. Deep Purple Glass Overlay */}
      <div className="absolute inset-0 z-0 bg-[#1a0f26]/85 backdrop-blur-sm" />

      {/* 3. Glassmorphic Login Card */}
      <div className="w-full max-w-md relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
        
        <form 
          onSubmit={handleLogin} 
          className="bg-white/10 backdrop-blur-md p-8 sm:p-10 rounded-3xl shadow-2xl border border-white/20 relative overflow-hidden"
        >
          {/* Top Gradient Accent */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-80"></div>

          {/* Branding Header inside the card */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-20 h-20 bg-white/5 rounded-2xl shadow-inner border border-white/10 flex items-center justify-center mb-4 backdrop-blur-lg">
              <Image 
                src="https://res.cloudinary.com/dzt3imk5w/image/upload/v1779699881/ChatGPT_Image_May_25_2026_12_29_14_AM_ruhvv5.png" 
                alt="MTSS Logo" 
                width={56} 
                height={56} 
                className="object-contain drop-shadow-lg"
              />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-wide">MTSS Portal</h1>
            <p className="text-white/60 text-sm mt-1 text-center font-medium">Authorized personnel only</p>
          </div>

          {/* Inline Error Message */}
          {errorMsg && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl flex items-start gap-3 animate-in fade-in zoom-in-95 duration-300">
              <AlertCircle size={18} className="text-red-200 shrink-0 mt-0.5" />
              <p className="text-sm text-red-100 font-medium leading-snug">{errorMsg}</p>
            </div>
          )}
          
          <div className="space-y-5">
            {/* Email Input */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/40 group-focus-within:text-[#D4AF37] transition-colors">
                <Mail size={18} />
              </div>
              <input 
                type="email" 
                placeholder="Admin Email" 
                required 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-black/20 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] focus:bg-black/40 transition-all text-white placeholder:text-white/30 backdrop-blur-sm"
              />
            </div>
            
            {/* Password Input */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/40 group-focus-within:text-[#D4AF37] transition-colors">
                <Lock size={18} />
              </div>
              <input 
                type="password" 
                placeholder="Password" 
                required 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-black/20 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] focus:bg-black/40 transition-all text-white placeholder:text-white/30 backdrop-blur-sm"
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-8 bg-[#D4AF37] text-[#3B2353] py-3.5 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-[#e0be4d] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin text-[#3B2353]" />
                <span>Authenticating...</span>
              </>
            ) : (
              "Secure Login"
            )}
          </button>
        </form>

        {/* Footer Text */}
        <div className="mt-8 text-center text-white/40 text-xs font-medium tracking-wider uppercase">
          &copy; {new Date().getFullYear()} Mountain Top Secondary School
        </div>

      </div>
    </div>
  );
}