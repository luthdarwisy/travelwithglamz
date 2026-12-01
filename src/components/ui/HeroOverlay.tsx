import React from 'react';
import { ArrowRight, Play, ChevronDown } from 'lucide-react';
import { CelestialGlobe } from './CelestialGlobe';

interface HeroOverlayProps {
  scrollProgress: number;
  onExploreJourneys: () => void;
  onWatchStory: () => void;
  onSelectCategory: (cat: string) => void;
  activeCategory: string;
  onOpenPreview: () => void;
}

export const HeroOverlay: React.FC<HeroOverlayProps> = ({
  scrollProgress,
  onExploreJourneys,
  onWatchStory,
  onSelectCategory,
  activeCategory,
  onOpenPreview,
}) => {
  const categories = [
    { id: 'sacred', label: 'SACRED PLACES' },
    { id: 'cultural', label: 'CULTURAL JOURNEYS' },
    { id: 'nature', label: 'NATURE ESCAPES' },
    { id: 'bespoke', label: 'BESPOKE TRAVEL' },
  ];

  // Stage 1 (0 - 0.25): Fully visible
  // Stage 2 (0.25 - 0.65): Fades out and translates upward
  // Stage 3 (0.65 - 1.0): Fully cleared
  const headlineOpacity = scrollProgress <= 0.25
    ? 1
    : Math.max(0, 1 - (scrollProgress - 0.25) / 0.40);

  const headlineTranslateY = -scrollProgress * 70;

  // Bottom row anchors fade out as the user enters Stage 2
  const bottomControlsOpacity = scrollProgress <= 0.15
    ? 1
    : Math.max(0, 1 - (scrollProgress - 0.15) / 0.30);

  return (
    <div className="relative z-30 w-full h-full flex flex-col justify-between px-5 sm:px-8 md:px-12 lg:px-16 pt-24 sm:pt-28 pb-8 sm:pb-10 select-none">
      {/* Decorative Celestial Sky Arc (Matches Reference Screenshot) */}
      <svg
        className="absolute top-10 left-1/4 w-[55vw] h-64 pointer-events-none transition-opacity duration-300 hidden lg:block"
        style={{ opacity: Math.max(0, (1 - scrollProgress * 1.5) * 0.4) }}
        viewBox="0 0 800 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 20 200 C 260 40, 520 30, 780 180"
          stroke="url(#celestialGradient)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        {/* Glowing star/coordinate marker along the arc */}
        <circle cx="430" cy="52" r="3" fill="#fde09e" />
        <circle cx="430" cy="52" r="8" fill="#fde09e" opacity="0.3" />
        <defs>
          <linearGradient id="celestialGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fde09e" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#fde09e" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fde09e" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      {/* 1. Main Hero Editorial Typography Block (Vertically Centered on the Left) */}
      <div
        className={`max-w-2xl my-auto transition-transform duration-100 ease-out ${
          headlineOpacity <= 0.05 ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
        style={{
          opacity: headlineOpacity,
          transform: `translate3d(0, ${headlineTranslateY}px, 0)`,
        }}
      >
        {/* Kicker */}
        <div className="flex items-center gap-2 sm:gap-3 text-[9px] sm:text-[11px] md:text-xs tracking-[0.22em] sm:tracking-[0.32em] uppercase text-amber-200/90 font-medium mb-3 sm:mb-4">
          <span>FAITH</span>
          <span className="text-amber-400/50">·</span>
          <span>TRAVEL</span>
          <span className="text-amber-400/50">·</span>
          <span className="truncate">A MORE MEANINGFUL YOU</span>
        </div>

        {/* Oversized Editorial Serif Headline with Fluid Clamp */}
        <h1 className="font-editorial text-[clamp(2.35rem,6.5vw,5.5rem)] leading-[0.98] text-[#f8f9fc] font-light tracking-tight mb-5 sm:mb-6">
          Journeys<br />
          That Bring You<br />
          <span className="italic font-normal bg-gradient-to-r from-[#fae8c6] via-[#ecd19b] to-[#faecd0] bg-clip-text text-transparent">
            Closer
          </span>
        </h1>

        {/* Supporting description */}
        <p className="text-xs sm:text-sm md:text-base text-white/80 font-normal leading-relaxed max-w-lg mb-6 sm:mb-8">
          Meaningful travel experiences to sacred and inspiring places around the world.
          Discover, connect, and grow with TravelWithGlamz.
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center gap-3.5 sm:gap-5">
          <button
            onClick={onExploreJourneys}
            className="inline-flex items-center gap-3 px-7 sm:px-8 py-3.5 min-h-[46px] rounded-full bg-[#ebd5ad] hover:bg-[#f3e3c2] text-[#16120b] font-medium text-xs md:text-[13px] tracking-[0.16em] uppercase shadow-[0_4px_24px_rgba(235,213,173,0.25)] hover:shadow-[0_6px_32px_rgba(235,213,173,0.4)] transition-all duration-300 group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
          >
            <span>Explore Journeys</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            onClick={onWatchStory}
            className="inline-flex items-center gap-3 px-3.5 py-2.5 min-h-[46px] rounded-full text-white/90 hover:text-white transition-colors group focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-400 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full border border-amber-300/40 bg-black/30 backdrop-blur-sm flex items-center justify-center group-hover:border-amber-300 transition-colors">
              <Play className="w-3.5 h-3.5 text-amber-200 fill-amber-200/40 ml-0.5" />
            </div>
            <span className="text-xs tracking-[0.2em] uppercase font-medium">
              Watch Our Story
            </span>
          </button>
        </div>
      </div>

      {/* 2. Bottom Row Controls & Anchors */}
      <div
        className={`w-full flex flex-col md:flex-row items-end md:items-center justify-between gap-6 transition-opacity duration-200 ${
          bottomControlsOpacity <= 0.05 ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
        style={{ opacity: bottomControlsOpacity }}
      >
        {/* Lower Left: Celestial Globe and Category List */}
        <div className="hidden sm:flex items-center gap-8">
          <CelestialGlobe />

          <div className="h-12 w-px bg-white/15" />

          {/* Category Vertical List */}
          <div className="flex flex-col gap-1.5 text-[10px] tracking-[0.22em] uppercase font-medium">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`flex items-center gap-2 text-left transition-colors cursor-pointer ${
                    isActive ? 'text-amber-200 font-semibold' : 'text-white/40 hover:text-white/80'
                  }`}
                >
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Bottom: Scroll to Explore */}
        <div className="hidden lg:flex flex-col items-center gap-2 mx-auto -translate-x-8">
          <span className="text-[10px] tracking-[0.25em] text-white/60 uppercase font-mono">
            Scroll To Explore
          </span>
          <div className="w-px h-6 bg-gradient-to-b from-amber-300/80 to-transparent" />
          <ChevronDown className="w-3.5 h-3.5 text-amber-300/70 -mt-2 animate-bounce" />
        </div>

        {/* Lower Right: Interactive Destination Preview Card */}
        <button
          onClick={onOpenPreview}
          className="flex items-center gap-3.5 p-2 pr-4 rounded-full bg-black/40 backdrop-blur-md border border-white/15 hover:border-amber-300/60 transition-all duration-300 group text-left cursor-pointer"
        >
          <div className="w-12 h-12 rounded-full overflow-hidden border border-amber-300/30 relative">
            <img
              src="/src/assets/images/kaaba_cinematic_hero_1791785940929.jpg"
              alt="Mecca preview"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-0.5">
            <p className="text-[10px] tracking-[0.2em] uppercase font-mono text-amber-300/90 font-medium">
              MECCA, SAUDI ARABIA
            </p>
            <p className="text-xs text-white/90 font-sans tracking-wide">
              A Journey of the Heart
            </p>
          </div>
          <div className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-white/70 group-hover:text-amber-200 group-hover:border-amber-300/50 transition-colors ml-1">
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </button>
      </div>

      {/* 3. Right Edge Orbital Vertical Pagination Indicator */}
      <div
        className={`hidden xl:flex fixed right-10 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-6 transition-opacity duration-200 ${
          bottomControlsOpacity <= 0.05 ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
        style={{ opacity: bottomControlsOpacity }}
      >
        {[
          { num: '01', active: scrollProgress < 0.35 },
          { num: '02', active: scrollProgress >= 0.35 && scrollProgress < 0.65 },
          { num: '03', active: scrollProgress >= 0.65 && scrollProgress < 0.9 },
          { num: '04', active: scrollProgress >= 0.9 },
        ].map((item) => (
          <div key={item.num} className="flex items-center gap-3 group cursor-pointer">
            <span
              className={`text-[10px] font-mono tracking-widest transition-colors ${
                item.active ? 'text-amber-200 font-bold' : 'text-white/30 group-hover:text-white/70'
              }`}
            >
              {item.num}
            </span>
            <div
              className={`w-3 h-3 rounded-full transition-all duration-300 flex items-center justify-center ${
                item.active
                  ? 'border border-amber-300 scale-110'
                  : 'border border-white/20 group-hover:border-white/50'
              }`}
            >
              {item.active && <div className="w-1.5 h-1.5 rounded-full bg-amber-300" />}
            </div>
          </div>
        ))}
        {/* Orbital trajectory curve */}
        <div className="w-px h-24 bg-gradient-to-b from-amber-300/30 via-white/10 to-transparent -my-2" />
      </div>
    </div>
  );
};
