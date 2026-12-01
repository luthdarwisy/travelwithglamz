import React from 'react';
import { HeroCanvas } from './HeroCanvas';

interface SharedVisualCompositorProps {
  scrollProgress: number;
  mousePos: { x: number; y: number };
}

/**
 * SharedVisualCompositor
 *
 * Implements a single, unified viewport-sized visual compositor for Section 01 (Kaaba)
 * and Section 02 (Jordan Desert).
 *
 * Architecture:
 * - Occupies ONE consistent viewport-sized coordinate system (100vw x 100svh).
 * - Contains both photographs as overlapping full-cover layers.
 * - Desert photograph sits directly underneath the Kaaba scene.
 * - A single coordinated scroll progress value smoothly controls the crossfade,
 *   scaling, Three.js cloud dispersal, and atmospheric dawn bloom.
 * - Eliminates any container boundaries or rectangular seams between the sections.
 */
export const SharedVisualCompositor: React.FC<SharedVisualCompositorProps> = ({
  scrollProgress,
  mousePos,
}) => {
  // =========================================================================
  // 1. COORDINATED TRANSITION METRICS:
  // - 0.00 to 0.35: Stage 1 (Kaaba prominent, Hero typography active)
  // - 0.35 to 0.50: Stage 2 (Hero typography departs, clouds disperse, Kaaba scales)
  // - 0.45 to 0.78: Cinematic Environmental Transition (Kaaba dissolves into Desert)
  // - 0.78 to 1.00: Desert in full prominence (Section 02 typography active)
  // =========================================================================

  // Kaaba photographic background scale across sequence
  const kaabaScale = scrollProgress <= 0.3
    ? 1.0 + (scrollProgress / 0.3) * 0.025
    : scrollProgress <= 0.7
      ? 1.025 + ((scrollProgress - 0.3) / 0.4) * 0.050
      : 1.075 + ((scrollProgress - 0.7) / 0.3) * 0.025;

  // Kaaba opacity crossfade:
  // Fully solid until 0.42, then smooth continuous dissolve to 0.0 by 0.78
  const kaabaDissolveProgress = Math.max(0, Math.min(1, (scrollProgress - 0.42) / 0.36));
  // Smooth cubic ease-in-out curve for seamless optical blending
  const smoothT = kaabaDissolveProgress * kaabaDissolveProgress * (3 - 2 * kaabaDissolveProgress);
  const kaabaOpacity = 1.0 - smoothT;

  // Left shadow gradient eases to reveal panorama before dissolve
  const leftGradientOpacity = Math.max(0.40, 1.0 - scrollProgress * 0.70);

  // Layer 4 static golden cloud base dispersion
  const cloudBaseOpacity = Math.max(0, (1.0 - scrollProgress * 1.6) * 0.32);

  // Horizon bridge dawn glow peaking during transition midpoint
  const horizonBridgeGlow = Math.sin(kaabaDissolveProgress * Math.PI) * 0.55;

  // Desert golden sunrise bloom intensity (activates as desert is revealed)
  const desertSunlightIntensity = Math.min(1.0, Math.max(0.2, (scrollProgress - 0.35) / 0.45));

  // Three.js cloud progress maps 0 to 1 across the hero flight sequence
  const heroCanvasProgress = Math.min(1.0, scrollProgress * 1.35);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none">
      {/* =======================================================================
          LAYER 0 (UNDERNEATH): Expansive Jordanian Desert Landscape
          Always present directly beneath Kaaba layer in the identical coordinate system.
          Zero container boundaries or seams can ever appear.
          ======================================================================= */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Full-Cover Desert Photograph with gentle cursor parallax & subtle scale */}
        <div
          className="w-full h-full will-change-transform"
          style={{
            transform: `translate3d(${mousePos.x * 6}px, ${mousePos.y * 4}px, 0) scale(${1.02 + scrollProgress * 0.03})`,
            transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <img
            src="/src/assets/images/jordan_desert_purpose_1791790175564.jpg"
            alt="Contemplative pilgrim in the dramatic desert landscape of Jordan"
            className="w-full h-full object-cover object-[70%_center] lg:object-[65%_center]"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Desert Warm Golden Light Bloom (Wadi Rum Sunrise/Sunset) */}
        <div
          className="absolute -top-24 right-[-10%] sm:right-[5%] md:right-[15%] w-[42rem] sm:w-[56rem] md:w-[70rem] h-[42rem] sm:h-[52rem] rounded-full mix-blend-screen blur-3xl pointer-events-none transition-opacity duration-700 ease-out will-change-transform"
          style={{
            opacity: 0.22 + desertSunlightIntensity * 0.35,
            background: 'radial-gradient(circle, rgba(230, 193, 140, 0.50) 0%, rgba(212, 163, 102, 0.25) 40%, rgba(184, 115, 51, 0.08) 65%, transparent 75%)',
            transform: `translate3d(${mousePos.x * -10}px, ${mousePos.y * -6}px, 0)`,
          }}
        />

        {/* Ambient Desert Heat Haze Shimmer */}
        <div
          className="absolute inset-x-0 bottom-24 h-72 pointer-events-none mix-blend-screen transition-opacity duration-700"
          style={{
            opacity: 0.15 + desertSunlightIntensity * 0.20,
            background: 'linear-gradient(to top, rgba(230, 193, 140, 0.16) 0%, rgba(200, 155, 90, 0.05) 50%, transparent 100%)',
          }}
        />

        {/* Subtle left-side legibility shield for Section 02 editorial typography */}
        <div className="absolute inset-y-0 left-0 w-full sm:w-[80%] md:w-[68%] lg:w-[54%] bg-gradient-to-r from-[#040811]/90 via-[#040811]/70 via-35% via-[#040811]/30 to-transparent pointer-events-none" />

        {/* Bottom soft gradient seamlessly integrating into Section 03 (#09131C) */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#09131C] via-[#09131C]/65 to-transparent pointer-events-none" />
      </div>

      {/* =======================================================================
          LAYER 1 (ON TOP OF DESERT): Cinematic Kaaba Hero Scene
          Fades out continuously with zero horizontal clipping or container movement.
          ======================================================================= */}
      <div
        className="absolute inset-0 z-10 overflow-hidden pointer-events-none will-change-opacity"
        style={{
          opacity: kaabaOpacity,
          visibility: kaabaOpacity <= 0.001 ? 'hidden' : 'visible',
          transition: 'opacity 0.15s linear',
        }}
      >
        {/* Full-Cover Kaaba Photograph */}
        <img
          src="/src/assets/images/kaaba_cinematic_hero_1791785940929.jpg"
          alt="Cinematic Kaaba and Masjid al-Haram at golden twilight"
          className="w-full h-full object-cover object-[74%_center] sm:object-[68%_center] lg:object-[65%_center] transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: `scale(${kaabaScale})`,
          }}
          referrerPolicy="no-referrer"
        />

        {/* Left editorial contrast gradient */}
        <div
          className="absolute inset-y-0 left-0 w-full md:w-[65%] lg:w-[56%] bg-gradient-to-r from-[#040811] via-[#040811]/90 via-35% via-[#040811]/40 to-transparent transition-opacity duration-300"
          style={{ opacity: leftGradientOpacity }}
        />

        {/* Top vignette for clean navigation contrast */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#040811]/90 via-[#040811]/25 to-transparent" />

        {/* Atmospheric Horizon Dawn Glow: Bridges Kaaba twilight with Desert morning */}
        <div
          className="absolute inset-x-0 bottom-0 h-80 pointer-events-none mix-blend-screen transition-opacity duration-300"
          style={{
            opacity: horizonBridgeGlow,
            background: 'radial-gradient(ellipse 90% 80% at 50% 100%, rgba(230, 193, 140, 0.55) 0%, rgba(212, 163, 102, 0.25) 40%, rgba(184, 115, 51, 0.08) 70%, transparent 100%)',
          }}
        />

        {/* Mobile-specific tone stabilizer */}
        <div className="block md:hidden absolute inset-0 bg-gradient-to-b from-[#040811]/70 via-[#040811]/30 to-[#040811]/80" />
      </div>

      {/* =======================================================================
          LAYER 2: Dedicated Three.js WebGL Clouds Canvas
          Preserves all existing Three.js cloud shaders and flight dynamics.
          Fades gently as the clouds disperse into the desert atmosphere.
          ======================================================================= */}
      <div
        className="absolute inset-0 z-15 pointer-events-none"
        style={{
          opacity: Math.max(0, 1.0 - Math.max(0, scrollProgress - 0.5) * 1.8),
        }}
      >
        <HeroCanvas scrollProgress={heroCanvasProgress} mousePos={mousePos} />
      </div>

      {/* =======================================================================
          LAYER 3: Foreground Golden Cloud Clusters
          Disperses outward in tandem with WebGL clouds
          ======================================================================= */}
      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
        {/* Lower-left golden cloud cluster */}
        <div
          className="absolute -bottom-16 -left-20 w-[38rem] md:w-[44rem] h-[26rem] mix-blend-screen transition-transform duration-300 ease-out will-change-transform"
          style={{
            backgroundImage: `url('/src/assets/images/foreground_golden_cloud_1791785963164.jpg')`,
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
            backgroundImage: `url('/src/assets/images/atmospheric_clouds_pack_1791785952628.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: cloudBaseOpacity * 1.1,
            maskImage: 'radial-gradient(ellipse 65% 55% at 55% 65%, black 25%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 55% at 55% 65%, black 25%, transparent 75%)',
            transform: `translate3d(${scrollProgress * 60}px, ${scrollProgress * 40}px, 0)`,
          }}
        />
      </div>
    </div>
  );
};
