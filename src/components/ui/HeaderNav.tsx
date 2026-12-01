import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import officialLogo from '../../assets/images/travelwithglamz_official_logo.png';

interface HeaderNavProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenEnquiry: () => void;
  onOpenMenu: () => void;
  isScrolled: boolean;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeSection,
  onNavigate,
  onOpenEnquiry,
  onOpenMenu,
  isScrolled,
}) => {
  const navItems = [
    { label: 'HOME', key: 'home' },
    { label: 'UMRAH', key: 'umrah' },
    { label: 'AQSA', key: 'aqsa' },
    { label: 'ABOUT', key: 'about' },
    { label: 'CONTACT', key: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3.5 bg-[#09131C]/92 backdrop-blur-md border-b border-white/5 shadow-2xl'
          : 'py-6 md:py-7 bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 flex items-center justify-between">
        {/* Brand / Logo (Top-Left) */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-400 cursor-pointer"
          aria-label="TravelWithGlamz Home"
        >
          {/* Official TravelWithGlamz Brand Logo */}
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-300 group-hover:scale-105">
            <img
              src={officialLogo}
              alt="TravelWithGlamz Official Logo"
              className="w-full h-full object-contain"
              width={40}
              height={40}
              loading="eager"
            />
          </div>
          <span className="text-xs md:text-sm tracking-[0.26em] font-medium text-white/95 uppercase font-sans">
            TRAVELWITHGLAMZ
          </span>
        </button>

        {/* Center Floating Pill Navigation Matching Reference */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-8 px-7 py-2 rounded-full border border-white/10 bg-black/30 backdrop-blur-md"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.key;
            return (
              <button
                key={item.key}
                onClick={() => onNavigate(item.key)}
                className={`relative text-[11px] tracking-[0.22em] font-medium transition-colors py-1 focus:outline-none focus-visible:text-amber-200 ${
                  isActive ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#E6C18C] shadow-[0_0_8px_#E6C18C]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action: Pill Button + Hamburger */}
        <div className="flex items-center gap-3.5">
          <button
            onClick={onOpenEnquiry}
            className="hidden sm:inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-white/20 hover:border-[#E6C18C]/60 bg-white/5 hover:bg-[#E6C18C]/10 text-[11px] tracking-[0.18em] font-medium text-white/95 uppercase backdrop-blur-sm transition-all duration-300 group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E6C18C]"
          >
            <span>Plan Your Journey</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#E6C18C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {/* Minimal Accessible Hamburger Menu Button */}
          <button
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-white/20 bg-white/5 hover:bg-white/10 flex flex-col items-center justify-center gap-1.5 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
          >
            <span className="w-4 h-[1.5px] bg-white/90" />
            <span className="w-4 h-[1.5px] bg-white/90" />
          </button>
        </div>
      </div>
    </header>
  );
};
