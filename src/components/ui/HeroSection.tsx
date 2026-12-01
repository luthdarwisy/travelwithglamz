import React from 'react';
import { HeroCanvas } from '../canvas/HeroCanvas';
import { HeroOverlay } from './HeroOverlay';
import kaabaHeroImg from '../../assets/images/kaaba_cinematic_hero_1791785940929.jpg';
import foregroundCloudImg from '../../assets/images/foreground_golden_cloud_1791785963164.jpg';
import cloudPackImg from '../../assets/images/atmospheric_clouds_pack_1791785952628.jpg';

interface HeroSectionProps {
  scrollProgress: number;
  mousePos: { x: number; y: number };
  onExploreJourneys: () => void;
  onWatchStory: () => void;
  onSelectCategory: (cat: string) => void;
  activeCategory: string;
  onOpenPreview: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  scrollProgress,
  mousePos,
  onExploreJourneys,
  onWatchStory,
  onSelectCategory,
  activeCategory,
  onOpenPreview,
}) => {
  // =========================================================================
  // STAGE-DRIVEN BACKGROUND SCALING:
  // Stage 1 (0.0 - 0.3): 1.0 -> 1.025
  // Stage 2 (0.3 - 0.7): 1.025 -> 1.075
  // Stage 3 (0.7 - 1.0): 1.075 -> 1.10
  // =========================================================================
  const bgScale = scrollProgress <= 0.3
    ? 1.0 + (scrollProgress / 0.3) * 0.025
    : scrollProgress <= 0.7
      ? 1.025 + ((scrollProgress - 0.3) / 0.4) * 0.050
      : 1.075 + ((scrollProgress - 0.7) / 0.3) * 0.025;

  // Left shadow eases slightly as headline fades to reveal more of Mecca panorama
  const leftGradientOpacity = Math.max(0.45, 1.0 - scrollProgress * 0.60);

  // Layer 4 static cloud base dispersion
  const cloudBaseOpacity = Math.max(0, (1.0 - scrollProgress * 1.5) * 0.32);

  return (
    <section className="relative w-full h-[100svh] overflow-hidden select-none">
      {/* =========================================================================
          LAYER 1: Main Photographic Background (Z-0)
          Scales gradually from 1.0 to 1.10 across the 3 scroll stages.
          Kaaba remains clearly framed in right / lower-central region.
          ========================================================================= */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={kaabaHeroImg}
          alt="Cinematic Kaaba and Masjid al-Haram at golden twilight"
          className="w-full h-full object-cover object-[74%_36%] sm:object-[68%_40%] lg:object-[65%_center] transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: `scale(${bgScale})`,
          }}
          referrerPolicy="no-referrer"
        />
      </div>

      {/* =========================================================================
          LAYER 2: Dark Cinematic Gradient (Z-10)
          Ensures pristine editorial contrast for typography in Stage 1, then
          softens in Stage 3 as the view opens up into the reveal.
          ========================================================================= */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Left editorial shadow gradient */}
        <div
          className="absolute inset-y-0 left-0 w-full md:w-[65%] lg:w-[56%] bg-gradient-to-r from-[#040811] via-[#040811]/90 via-35% via-[#040811]/40 to-transparent transition-opacity duration-300"
          style={{ opacity: leftGradientOpacity }}
        />

        {/* Top vignette for clean navigation contrast */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#040811]/90 via-[#040811]/25 to-transparent" />

        {/* Soft, non-opaque lower atmospheric veil preserving photographic details */}
        <div
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#040811]/55 via-[#040811]/20 to-transparent transition-opacity duration-300 pointer-events-none"
        />

        {/* Dawn light horizon glow bridging into Section 02 desert morning (activates smoothly in Stage 3) */}
        <div
          className="absolute inset-x-0 bottom-0 h-72 pointer-events-none mix-blend-screen transition-opacity duration-700"
          style={{
            opacity: Math.max(0, (scrollProgress - 0.4) / 0.6) * 0.55,
            background: 'radial-gradient(ellipse 90% 80% at 50% 100%, rgba(230, 193, 140, 0.45) 0%, rgba(212, 163, 102, 0.20) 40%, rgba(184, 115, 51, 0.05) 70%, transparent 100%)',
          }}
        />

        {/* Mobile-specific balanced base veil: preserves Kaaba illumination while shielding text */}
        <div className="block md:hidden absolute inset-0 bg-gradient-to-b from-[#040811]/60 via-[#040811]/15 to-[#040811]/75 pointer-events-none" />
      </div>

      {/* =========================================================================
          LAYER 3: Dedicated WebGL Canvas Layer (Z-15)
          Three.js CloudAtmosphere with 3 depth layers:
          - Stage 1: arrival, subtle edge drift
          - Stage 2: travelling through clouds, forward camera feel, outward dispersal
          - Stage 3: reveal, clouds clear central view, soft haze
          ========================================================================= */}
      <div className="absolute inset-0 z-15 pointer-events-none">
        <HeroCanvas scrollProgress={scrollProgress} mousePos={mousePos} />
      </div>

      {/* =========================================================================
          LAYER 4: Foreground Atmospheric Cloud Base (Z-20)
          Disperses outward and downward in tandem with WebGL clouds.
          ========================================================================= */}
      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
        {/* Lower-left golden cloud cluster */}
        <div
          className="absolute -bottom-16 -left-20 w-[38rem] md:w-[44rem] h-[26rem] mix-blend-screen transition-transform duration-300 ease-out will-change-transform"
          style={{
            backgroundImage: `url(${foregroundCloudImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: cloudBaseOpacity,
            maskImage: 'radial-gradient(ellipse 65% 55% at 45% 65%, black 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 55% at 45% 65%, black 20%, transparent 75%)',
            transform: `translate3d(${-scrollProgress * 55}px, ${scrollProgress * 35}px, 0)`,
          }}
        />

        {/* Lower-right golden cloud cluster */}
        <div
          className="absolute -bottom-24 -right-24 w-[42rem] md:w-[48rem] h-[28rem] mix-blend-screen transition-transform duration-300 ease-out will-change-transform"
          style={{
            backgroundImage: `url(${cloudPackImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: cloudBaseOpacity * 1.1,
            maskImage: 'radial-gradient(ellipse 65% 55% at 55% 65%, black 25%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 55% at 55% 65%, black 25%, transparent 75%)',
            transform: `translate3d(${scrollProgress * 60}px, ${scrollProgress * 40}px, 0)`,
          }}
        />
      </div>

      {/* =========================================================================
          LAYER 5: HTML Text and Navigation Layer (Z-30)
          Editorial typography, buttons, celestial indicators and interactive CTAs.
          Headline fades out and translates upward between 25% and 65%.
          ========================================================================= */}
      <div className="relative z-30 w-full h-full pointer-events-none">
        <HeroOverlay
          scrollProgress={scrollProgress}
          onExploreJourneys={onExploreJourneys}
          onWatchStory={onWatchStory}
          onSelectCategory={onSelectCategory}
          activeCategory={activeCategory}
          onOpenPreview={onOpenPreview}
        />
      </div>
    </section>
  );
};
