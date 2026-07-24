'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { 
  LayoutDashboard, 
  Megaphone, 
  Images, 
  Settings, 
  X, 
  Building2, 
  LogOut,
  GraduationCap,
  MessageSquare // <-- Imported new icon
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const navLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Admissions', path: '/admin/admissions', icon: GraduationCap },
    { name: 'Enquiries', path: '/admin/enquiries', icon: MessageSquare }, // <-- Added new route
    { name: 'Announcements', path: '/admin/announcements', icon: Megaphone },
    { name: 'Gallery', path: '/admin/gallery-manager', icon: Images },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const handleSignOut = async () => {
    // 1. Tell Supabase to destroy the current session
    await supabase.auth.signOut();
    
    // 2. Push the user to the login page
    router.push('/admin/login');
    
    // 3. Force a router refresh to clear out any cached authenticated states
    router.refresh(); 
  };

  return (
    <aside 
      className={`
        bg-admin-primary text-white w-[280px] h-screen fixed left-0 top-0 z-50 flex flex-col py-6 
        transition-transform duration-300 ease-in-out md:relative overflow-y-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}
    >
      {/* Brand Header */}
      <div className="px-6 mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white tracking-wide">MTSS Admin</h1>
          <p className="text-xs text-gray-300 opacity-80 mt-1 uppercase tracking-wider">Management Portal</p>
        </div>
        <button 
          onClick={onClose} 
          className="md:hidden text-white p-2 hover:bg-admin-primary-container rounded transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {/* School Crest / Avatar */}
      <div className="px-6 mb-8 flex justify-center">
        <div className="w-16 h-16 rounded-full bg-admin-primary-container overflow-hidden border-2 border-admin-gold/30 flex items-center justify-center shadow-inner">
          <Building2 size={32} className="text-admin-gold" />
        </div>
      </div>

      {/* Navigation Links */}
      <ul className="flex-1 space-y-1">
        {navLinks.map((link) => {
          // Exact match OR starts with parent path
          const isActive = pathname === link.path || (link.path !== '/admin/dashboard' && pathname?.startsWith(link.path + '/'));
          const Icon = link.icon; 
          
          return (
            <li key={link.path}>
              <Link 
                href={link.path}
                onClick={() => onClose()} // close mobile menu on click
                className={`
                  flex items-center gap-4 py-3 px-6 transition-colors
                  ${isActive 
                    ? 'bg-admin-primary-container text-admin-gold font-bold border-l-4 border-admin-gold' 
                    : 'text-gray-300 hover:bg-admin-primary-container hover:text-white border-l-4 border-transparent'
                  }
                `}
              >
                <Icon size={20} className={isActive ? "fill-admin-gold/20" : ""} />
                <span>{link.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      
      {/* Footer Area with fully wired Sign Out */}
      <div className="px-6 pt-6 border-t border-admin-primary-container mt-auto">
        <button 
          onClick={handleSignOut}
          className="flex items-center gap-4 text-gray-400 hover:text-red-400 transition-colors w-full py-2"
        >
          <LogOut size={20} />
          <span className="font-semibold text-sm">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}