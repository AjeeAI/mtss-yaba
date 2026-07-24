'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to your console or error reporting service (e.g., Sentry)
    console.error('Application Error Caught by Boundary:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* --- DECORATIVE BACKGROUND GRADIENTS --- */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-[#A93226]/5 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-[-5%] w-72 h-72 bg-[#3B2353]/5 rounded-full blur-3xl pointer-events-none z-0" />

      {/* --- ERROR CARD --- */}
      <div className="max-w-md w-full relative z-10 animate-in fade-in zoom-in-95 duration-500 ease-out">
        <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col items-center text-center relative overflow-hidden">
          
          {/* Top Gradient Accent Line */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#A93226] to-transparent opacity-80"></div>

          {/* Icon Container */}
          <div className="w-20 h-20 bg-red-50 rounded-2xl flex items-center justify-center mb-6 border border-red-100 shadow-sm mt-2">
            <AlertTriangle className="w-10 h-10 text-red-500" strokeWidth={1.5} />
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3B2353] mb-3 tracking-tight">
            Something went wrong
          </h2>
          
          <p className="text-gray-500 text-sm sm:text-base font-medium mb-8 leading-relaxed">
            We apologize for the interruption. An unexpected error has occurred while trying to process your request.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <button
              onClick={() => reset()}
              className="flex-1 flex items-center justify-center gap-2 bg-[#3B2353] text-white py-3.5 px-4 rounded-xl font-semibold text-sm hover:bg-[#2a193b] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <RefreshCcw size={16} />
              Try Again
            </button>
            
            <Link
              href="/"
              className="flex-1 flex items-center justify-center gap-2 bg-white text-[#3B2353] border border-gray-200 py-3.5 px-4 rounded-xl font-semibold text-sm hover:border-[#3B2353]/30 hover:bg-gray-50 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Home size={16} />
              Return Home
            </Link>
          </div>
          
        </div>
      </div>
      
    </div>
  );
}