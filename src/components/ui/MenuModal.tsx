import React, { useEffect, useRef } from 'react';
import { X, ArrowUpRight, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import officialLogo from '../../assets/images/travelwithglamz_official_logo.png';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: string) => void;
  onOpenEnquiry: () => void;
}

export const MenuModal: React.FC<MenuModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenEnquiry,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // Escape key support to close menu
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Auto-focus close button when modal opens for keyboard accessibility
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const menuItems = [
    { label: 'Home Sanctuary', key: 'home', sub: 'The beginning of your sacred path' },
    { label: 'Umrah Pilgrimage', key: 'umrah', sub: 'Makkah Al-Mukarramah & Madinah Al-Munawwarah' },
    { label: 'Al-Aqsa & Historic Lands', key: 'aqsa', sub: 'Jerusalem, Jordan & Petra timeless legacy' },
    { label: 'About Glamz', key: 'about', sub: 'Our philosophy of purposeful luxury pilgrimage' },
    { label: 'Direct Contact & Concierge', key: 'contact', sub: 'Singapore, Malaysia & Saudi Arabia teams' },
    { label: 'Staff Admin Portal', key: 'admin', sub: 'Secure package management & departures control' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      className="fixed inset-0 z-50 bg-[#040811]/98 backdrop-blur-2xl flex flex-col justify-between p-5 sm:p-8 md:p-14 text-white overflow-y-auto animate-fadeIn select-none"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-5 shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0">
            <img
              src={officialLogo}
              alt="TravelWithGlamz Official Logo"
              className="w-full h-full object-contain"
              width={40}
              height={40}
            />
          </div>
          <span className="text-xs tracking-[0.25em] font-medium text-white/90 uppercase font-sans">
            TRAVELWITHGLAMZ
          </span>
        </div>

        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-white/20 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white hover:text-amber-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 my-auto max-w-6xl mx-auto w-full py-6 sm:py-8">
        {/* Navigation Links Column */}
        <div className="space-y-4">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] uppercase text-amber-300/80">
            SANCTUARY PORTALS
          </span>
          <nav aria-label="Mobile Navigation Links" className="space-y-1.5 sm:space-y-2">
            {menuItems.map((item, index) => (
              <button
                key={item.key}
                onClick={() => {
                  onNavigate(item.key);
                  onClose();
                }}
                className="group flex flex-col items-start w-full py-2.5 sm:py-3 border-b border-white/5 hover:border-amber-300/40 transition-colors text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-300 rounded-sm cursor-pointer min-h-[48px] justify-center"
              >
                <div className="flex items-center gap-3 sm:gap-4 w-full">
                  <span className="text-xs font-mono text-white/35 group-hover:text-amber-300 transition-colors shrink-0">
                    0{index + 1}
                  </span>
                  <span className="font-editorial text-xl sm:text-2xl md:text-3xl text-white group-hover:text-amber-200 group-hover:translate-x-1.5 transition-all duration-300">
                    {item.label}
                  </span>
                  <ArrowUpRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 text-amber-300 transition-opacity shrink-0" />
                </div>
                <span className="text-[11px] sm:text-xs text-white/45 pl-7 sm:pl-8 group-hover:text-white/70 transition-colors mt-0.5">
                  {item.sub}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Global Concierge Desks Column */}
        <div className="flex flex-col justify-between space-y-6 sm:space-y-8 bg-black/40 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8">
          <div>
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] uppercase text-amber-300/80">
              GLOBAL CONCIERGE HUBS
            </span>
            <div className="mt-4 space-y-3.5 sm:space-y-4 text-xs text-white/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Headquarters</p>
                  <p className="text-white/60">Singapore</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Saudi Arabia Ground Operations</p>
                  <p className="text-white/60">Jeddah, Makkah & Madinah Concierge Teams</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <a
                  href="mailto:admin@travelwithglamz.com"
                  className="text-white/80 hover:text-amber-200 transition-colors underline-offset-2 hover:underline"
                >
                  admin@travelwithglamz.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <a
                  href="tel:+6592702003"
                  className="text-white/80 hover:text-amber-200 transition-colors underline-offset-2 hover:underline"
                >
                  +65 9270 2003
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <a
                  href="https://wa.me/6592702003?text=Assalamualaikum%2C%20I%27m%20interested%20in%20travelling%20with%20TravelWithGlamz.%20Could%20you%20share%20details%20on%20upcoming%20departure%20dates%2C%20packages%2C%20and%20pricing%3F"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-amber-200 transition-colors underline-offset-2 hover:underline"
                >
                  WhatsApp: +65 9270 2003
                </a>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              onOpenEnquiry();
            }}
            className="w-full py-3.5 sm:py-4 min-h-[46px] rounded-full bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200 text-black font-medium text-xs tracking-widest uppercase hover:brightness-105 transition-all text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
          >
            Request Private Consultation
          </button>
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex flex-col sm:flex-row items-center justify-between text-[10px] sm:text-[11px] text-white/40 border-t border-white/10 pt-4 gap-2 shrink-0">
        <p>© 2026 TravelWithGlamz. All rights reserved.</p>
        <p className="font-mono tracking-widest uppercase text-center sm:text-right">
          Meaningful Journeys to Sacred Destinations
        </p>
      </div>
    </div>
  );
};
