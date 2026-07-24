'use client';

import Sidebar from '@/components/admin/Sidebar';
import TopNav from '@/components/admin/TopNav';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // --- 1. Sidebar Management State ---
  // We manage the sidebar's open/close state in this parent component so it can be passed down to both the TopNav and Sidebar.
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // --- 2. Authentication State ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  const router = useRouter();
  const pathname = usePathname();

  const isLoginPage = pathname === '/admin/login';

  const toggleSidebar = () => {
    // Updating based on previous state ensures accuracy when toggling.
    setIsSidebarOpen((prev) => !prev);
  };

  // --- 3. Auth Guard Logic ---
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session && !isLoginPage) {
        // Not logged in? Kick them to the login page immediately without keeping history
        router.replace('/admin/login');
      } else {
        // Either they are logged in, or they are legally on the login page
        setIsAuthenticated(!!session);
        setIsChecking(false);
      }
    };

    checkSession();

    // Set up a listener for auth state changes (e.g., when they click "Sign Out")
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        router.replace('/admin/login');
      } else if (event === 'SIGNED_IN') {
        setIsAuthenticated(true);
      }
    });

    return () => subscription.unsubscribe();
  }, [pathname, isLoginPage, router]);


  // --- 4. Render Logic ---

  // If it's the login page, render strictly the children (no sidebar, topnav, or dark overlays)
  if (isLoginPage) {
    return <div className="min-h-screen bg-gray-50">{children}</div>;
  }

  // Show a sleek loading state while verifying the Supabase session
  if (isChecking || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Render the fully protected Admin Dashboard
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      
      {/* 
        The Sidebar receives the current state and a function to close itself.
        Data flows DOWN through props.
      */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col w-full h-screen overflow-hidden">
        
        {/* 
          The TopNav receives the toggle function as a callback. 
          Events flow UP through this callback to update the parent's state.
        */}
        <TopNav onToggleSidebar={toggleSidebar} />

        {/* 
          The Main Workspace.
          The special `children` prop contains whatever nested page component is currently active in the Next.js router. 
        */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth">
          {children}
        </main>

      </div>

      {/* Mobile Overlay Background */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-[#250d3d]/50 z-40 md:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
}