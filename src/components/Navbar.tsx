'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useScrollspy } from '@/hooks/useScrollspy';
import { Bell } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { useQuery } from '@tanstack/react-query';
import AnnouncementModal, { Announcement } from '@/components/AnnouncementModal';

// --- MAIN NAV LINKS ---
const navLinks = [
  { name: 'Home', href: '/#home', id: 'home' },
  { name: 'About MTSS', href: '/about', id: 'about' },
  { name: 'Academics', href: '/academics', id: 'academics' },
  { name: 'Campus Life', href: '/#campus-life', id: 'campus-life' },
  { name: 'Reviews', href: '/#testimonials', id: 'testimonials' },
  { name: 'Full Gallery', href: '/gallery', id: 'gallery' },
  { name: 'Contact Us', href: '/contact', id: 'contact' },
];

export default function Navbar() {
  // Navigation State
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Announcement State
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const pathname = usePathname();
  const router = useRouter();

  // Detect pages with light backgrounds where white nav text lacks contrast
  const isLightHeader = pathname.startsWith('/gallery');

  const hashIds = navLinks.filter(link => link.href.includes('#')).map(link => link.id);
  const activeSection = useScrollspy(hashIds);

  // Fetch Global Admissions Setting (Cached automatically by React Query!)
  const { data: settings } = useQuery({
    queryKey: ['site-settings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('site_settings')
        .select('admissions_open')
        .eq('id', 1)
        .single();
      
      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching site settings:', error);
      }
      return data;
    }
  });

  const isAdmissionsOpen = settings?.admissions_open === true;

  // Fetch Announcements
  useEffect(() => {
    async function fetchActiveAnnouncements() {
      const { data, error } = await supabase
        .from('announcements')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error || !data) return;

      const now = new Date();
      const validAnnouncements = data.filter((item) => {
        if (!item.expires_at) return true;
        return new Date(item.expires_at) > now;
      });

      if (validAnnouncements.length > 0) {
        setAnnouncements(validAnnouncements);
        setIsModalOpen(true);
      }
    }

    fetchActiveAnnouncements();
  }, []);

  // Handle Scroll styling
  useEffect(() => {
    const handleScrollBackground = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScrollBackground);
    return () => window.removeEventListener('scroll', handleScrollBackground);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    setIsOpen(false); 

    const isHomePage = pathname === '/';
    const isHashLink = href.startsWith('/#');

    if (isHomePage && isHashLink) {
      e.preventDefault();
      
      // --- THE FIX: Safely override the URL without double-hashing ---
      window.history.pushState(null, '', href);
      
      const element = document.getElementById(id);
      if (element) {
        const y = element.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    } else if (isHomePage && href === '/') {
      e.preventDefault();
      
      // Clear any hashes if they explicitly click the root home link
      window.history.pushState(null, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const checkIsActive = (linkHref: string, linkId: string) => {
    if (pathname === '/') {
      if (linkHref === '/') return activeSection === 'home' || activeSection === '';
      if (linkHref.startsWith('/#')) return activeSection === linkId;
      return false;
    } else {
      return pathname.startsWith(linkHref) && linkHref !== '/';
    }
  };

  const useDarkNav = isScrolled || isLightHeader;

  return (
    <>
      <nav 
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200/50' 
            : isLightHeader
              ? 'bg-white/85 backdrop-blur-md border-b border-gray-200/40 shadow-xs'
              : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex justify-between items-center transition-all duration-300 ${isScrolled ? 'h-16' : 'h-20'}`}>
            
            {/* Logo Section */}
            <div className="flex lg:flex-1 items-center justify-start">
              <Link 
                href="/" 
                className="relative block w-14 h-14 md:w-16 md:h-16 transition-transform hover:scale-105 duration-300"
              >
                <Image 
                  src="https://res.cloudinary.com/dzt3imk5w/image/upload/v1779699881/ChatGPT_Image_May_25_2026_12_29_14_AM_ruhvv5.png" 
                  alt="MTSS Logo" 
                  fill
                  sizes="(max-width: 768px) 56px, 64px"
                  className="object-contain drop-shadow-md"
                  priority
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center justify-center space-x-5 xl:space-x-7">
              {navLinks.map((link) => {
                const isActive = checkIsActive(link.href, link.id);
                
                return (
                  <div key={link.name} className="relative flex flex-col items-center group h-20 justify-center">
                    <div className={`absolute top-0 w-full h-[3px] bg-[#D4AF37] transition-transform duration-300 origin-top ${
                      isActive ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-50'
                    }`}></div>
                    
                    <Link 
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href, link.id)}
                      className={`text-sm font-medium transition-colors duration-300 ${
                        useDarkNav
                          ? (isActive ? 'text-[#3B2353] font-bold' : 'text-gray-800 hover:text-[#A93226]')
                          : (isActive ? 'text-white font-bold drop-shadow-md' : 'text-white/90 hover:text-[#D4AF37] drop-shadow-md')
                      }`}
                    >
                      {link.name}
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons & Notification Bell (Desktop) */}
            <div className="hidden lg:flex lg:flex-1 items-center justify-end space-x-4">
              
              {/* Conditionally Render Apply Now */}
              {isAdmissionsOpen && (
                <Link 
                  href="/admissions"
                  target='_blank'
                  onClick={(e) => handleNavClick(e, '/admissions', 'admissions')} 
                  className={`px-5 py-2 text-sm font-bold bg-[#D4AF37] text-[#3B2353] rounded hover:bg-[#c5a130] transition-colors cursor-pointer ${
                    useDarkNav ? 'shadow-sm' : 'shadow-lg'
                  }`}
                >
                  Apply Now
                </Link>
              )}

              {/* Notification Bell */}
              <button 
                onClick={() => setIsModalOpen(true)}
                className={`relative p-2 transition-colors focus:outline-none ${
                  useDarkNav 
                    ? 'text-gray-700 hover:text-[#3B2353]' 
                    : 'text-white/90 hover:text-white drop-shadow-md'
                }`}
                title="View Announcements"
              >
                <Bell size={24} />
                {announcements.length > 0 && (
                  <span className="absolute top-0 right-0 flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-red-600 rounded-full border-2 border-transparent">
                    {announcements.length}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Hamburger & Bell */}
            <div className="lg:hidden flex items-center space-x-4">
              
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`focus:outline-none transition-colors duration-300 ${
                  useDarkNav ? 'text-[#3B2353]' : 'text-white drop-shadow-md'
                }`}
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>

              {/* Mobile Notification Bell */}
              <button 
                onClick={() => setIsModalOpen(true)}
                className={`relative p-2 transition-colors focus:outline-none ${
                  useDarkNav 
                    ? 'text-gray-700' 
                    : 'text-white drop-shadow-md'
                }`}
              >
                <Bell size={22} />
                {announcements.length > 0 && (
                  <span className="absolute top-0 right-0 flex items-center justify-center w-4 h-4 text-[9px] font-bold text-white bg-red-600 rounded-full">
                    {announcements.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100 pb-4 shadow-lg absolute w-full max-h-[85vh] overflow-y-auto">
            <div className="px-4 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => {
                const isActive = checkIsActive(link.href, link.id);
                
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                    className={`block px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                      isActive ? 'text-[#3B2353] bg-[#D4AF37]/10 border-l-4 border-[#D4AF37]' : 'text-gray-700 hover:text-[#A93226] hover:bg-white/50 border-l-4 border-transparent'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              
              {/* Conditionally Render Apply Now on Mobile */}
              {isAdmissionsOpen && (
                <div className="mt-4 pt-4 border-t border-gray-200/50 flex flex-col space-y-3 px-1">
                  <Link 
                    href="/admissions" 
                    onClick={(e) => handleNavClick(e, '/admissions', 'admissions')} 
                    className="text-center px-5 py-3 text-sm font-bold bg-[#D4AF37] text-[#3B2353] rounded hover:bg-[#c5a130] transition-colors"
                  >
                    Apply Now
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Global Announcement Modal */}
      <AnnouncementModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        announcements={announcements} 
      />
    </>
  );
}