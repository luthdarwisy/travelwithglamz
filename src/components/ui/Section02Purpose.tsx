import React, { useRef, useEffect, useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import jordanDesertImg from '../../assets/images/jordan_desert_purpose_1791790175564.jpg';

interface Section02PurposeProps {
  onOpenPhilosophy: () => void;
}

export const Section02Purpose: React.FC<Section02PurposeProps> = ({ onOpenPhilosophy }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const skyLayerRef = useRef<HTMLDivElement>(null);
  const mountainLayerRef = useRef<HTMLDivElement>(null);
  const foregroundLayerRef = useRef<HTMLDivElement>(null);
  const goldenLightRef = useRef<HTMLDivElement>(null);
  const dustContainerRef = useRef<HTMLDivElement>(null);
  const hazeLayerRef = useRef<HTMLDivElement>(null);

  // Typography elements
  const indexLabelRef = useRef<HTMLDivElement>(null);
  const headlineLine1Ref = useRef<HTMLSpanElement>(null);
  const headlineLine2Ref = useRef<HTMLSpanElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaButtonRef = useRef<HTMLButtonElement>(null);

  // Mouse tilt tracking for subtle desktop cursor reaction
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Generate deterministic atmospheric desert dust particles
  const dustParticles = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      left: `${(i * 19 + 7) % 94 + 3}%`,
      top: `${(i * 23 + 13) % 85 + 10}%`,
      size: (i % 3) * 1.2 + 1.8,
      opacity: ((i % 5) + 3) * 0.08,
      duration: 5 + (i % 6) * 1.5,
      delay: (i % 4) * 0.8,
      driftX: ((i % 7) - 3) * 18,
      driftY: -35 - (i % 5) * 12,
    }));
  }, []);

  // Subtle interactive parallax cursor listener
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      // Only track when section is partially or fully visible in viewport
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x: normX, y: normY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // GSAP ScrollTrigger timeline implementation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      // In reduced motion, ensure all editorial text is immediately and cleanly visible
      if (indexLabelRef.current) gsap.set(indexLabelRef.current, { opacity: 1, y: 0 });
      if (headlineLine1Ref.current) gsap.set(headlineLine1Ref.current, { opacity: 1, y: 0 });
      if (headlineLine2Ref.current) gsap.set(headlineLine2Ref.current, { opacity: 1, y: 0 });
      if (paragraphRef.current) gsap.set(paragraphRef.current, { opacity: 1, y: 0 });
      if (ctaButtonRef.current) gsap.set(ctaButtonRef.current, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      // -----------------------------------------------------------------------
      // 1. DUAL PARALLAX SYSTEM & ATMOSPHERIC LIGHTING (0% -> 100% Scroll Range)
      // -----------------------------------------------------------------------

      // Mountain / Distant Ridge parallax: travels gently
      if (mountainLayerRef.current) {
        gsap.fromTo(
          mountainLayerRef.current,
          { yPercent: -3, scale: 1.03 },
          {
            yPercent: 5,
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }

      // Foreground Landscape & Desert Floor: moves noticeably faster for multi-plane depth
      if (foregroundLayerRef.current) {
        gsap.fromTo(
          foregroundLayerRef.current,
          { yPercent: 4 },
          {
            yPercent: -7,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          }
        );
      }

      // Golden Hour Sunlight Intensity: blooms as section centers into viewport
      if (goldenLightRef.current) {
        gsap.fromTo(
          goldenLightRef.current,
          { opacity: 0.25, scale: 0.98 },
          {
            opacity: 0.70,
            scale: 1.15,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'center center',
              scrub: 1.0,
            },
          }
        );
      }

      // Subtle atmospheric heat haze shimmer layer
      if (hazeLayerRef.current) {
        gsap.fromTo(
          hazeLayerRef.current,
          { opacity: 0.1 },
          {
            opacity: 0.45,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'bottom 40%',
              scrub: 1.0,
            },
          }
        );
      }

      // -----------------------------------------------------------------------
      // 2. EDITORIAL TYPOGRAPHY STAGED REVEAL TIMELINE
      // Smoothly choreographs elements as user scrolls down:
      // Index Label (02) -> Headline Line 1 -> Headline Line 2 -> Paragraph -> CTA
      // Reverses cleanly when scrolling back up.
      // -----------------------------------------------------------------------
      const textTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          end: 'top 15%',
          scrub: 0.8,
        },
      });

      // Initial states
      if (indexLabelRef.current) gsap.set(indexLabelRef.current, { opacity: 0, y: 28 });
      if (headlineLine1Ref.current) gsap.set(headlineLine1Ref.current, { opacity: 0, y: 38 });
      if (headlineLine2Ref.current) gsap.set(headlineLine2Ref.current, { opacity: 0, y: 38 });
      if (paragraphRef.current) gsap.set(paragraphRef.current, { opacity: 0, y: 32 });
      if (ctaButtonRef.current) gsap.set(ctaButtonRef.current, { opacity: 0, y: 24, scale: 0.96 });

      textTl
        .to(indexLabelRef.current, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }, 0.0)
        .to(headlineLine1Ref.current, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.12)
        .to(headlineLine2Ref.current, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.24)
        .to(paragraphRef.current, { opacity: 0.85, y: 0, duration: 0.35, ease: 'power2.out' }, 0.36)
        .to(ctaButtonRef.current, { opacity: 1, y: 0, scale: 1.0, duration: 0.3, ease: 'back.out(1.2)' }, 0.48);

      // Dust container gentle upward drift on scroll
      if (dustContainerRef.current) {
        gsap.to(dustContainerRef.current, {
          y: -40,
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="purpose-section"
      className="relative w-full min-h-[100svh] lg:min-h-[112svh] overflow-hidden flex flex-col justify-end select-none bg-[#040811] -mt-[14vh] sm:-mt-[18vh] lg:-mt-[22vh] pt-[14vh] sm:pt-[18vh] lg:pt-[22vh] z-20"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.15) 5%, rgba(0,0,0,0.75) 15%, black 25%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.15) 5%, rgba(0,0,0,0.75) 15%, black 25%)',
      }}
    >
      {/* =========================================================================
          LAYER A: Distant Sky & Mountain Silhouette
          Parallaxes slowly with a slight counter-depth ratio
          ========================================================================= */}
      <div
        ref={skyLayerRef}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none will-change-transform"
      >
        <div
          ref={mountainLayerRef}
          className="absolute -inset-x-4 -top-32 sm:-top-44 lg:-top-52 -bottom-20 will-change-transform transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${mousePos.x * 5}px, ${mousePos.y * 4}px, 0)`,
          }}
        >
          <img
            src={jordanDesertImg}
            alt="Contemplative pilgrim in the dramatic desert landscape of Jordan"
            className="w-full h-full object-cover object-[70%_center] lg:object-[65%_center]"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* =========================================================================
          LAYER B: Atmospheric Warm Golden Light Bloom (Wadi Rum Sunrise/Sunset)
          Simulates warm golden-hour rays radiating across the sandstone ridges
          ========================================================================= */}
      <div
        ref={goldenLightRef}
        className="absolute -top-24 right-[-10%] sm:right-[5%] md:right-[15%] w-[38rem] sm:w-[50rem] md:w-[65rem] h-[38rem] sm:h-[48rem] rounded-full pointer-events-none z-[1] will-change-transform mix-blend-screen opacity-20 blur-3xl transition-transform duration-700 ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(230, 193, 140, 0.45) 0%, rgba(212, 163, 102, 0.22) 40%, rgba(184, 115, 51, 0.08) 65%, transparent 75%)',
          transform: `translate3d(${mousePos.x * -12}px, ${mousePos.y * -8}px, 0)`,
        }}
      />

      {/* =========================================================================
          LAYER C: Ambient Heat Haze / Golden Mist Shimmer
          Soft horizontal warmth that gently diffuses the lower horizon
          ========================================================================= */}
      <div
        ref={hazeLayerRef}
        className="absolute inset-x-0 bottom-24 h-72 pointer-events-none z-[2] mix-blend-screen opacity-25"
        style={{
          background: 'linear-gradient(to top, rgba(230, 193, 140, 0.12) 0%, rgba(200, 155, 90, 0.04) 50%, transparent 100%)',
        }}
      />

      {/* =========================================================================
          LAYER D: Foreground Atmospheric Dust Particles (Micro-Parallax Motes)
          Floating golden sun motes caught in the desert sunlight
          ========================================================================= */}
      <div
        ref={dustContainerRef}
        className="absolute inset-0 z-[3] pointer-events-none overflow-hidden"
      >
        {dustParticles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-[#FFE6B8] pointer-events-none animate-pulse"
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              boxShadow: `0 0 ${particle.size * 2}px rgba(230, 193, 140, 0.65)`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
              transform: `translate3d(${mousePos.x * particle.driftX * 0.4}px, ${mousePos.y * 10}px, 0)`,
              transition: 'transform 0.5s ease-out',
            }}
          />
        ))}
      </div>

      {/* =========================================================================
          SEAMLESS ATMOSPHERIC TRANSITIONS (Top & Bottom Vignettes)
          Top: Blends effortlessly out of the deep twilight Kaaba Hero into desert dawn.
          Left: Preserves uncompromising contrast for editorial typography.
          Bottom: Blends softly into Section 03 (Two Sacred Journeys).
          ========================================================================= */}
      <div className="absolute inset-0 z-[4] pointer-events-none">
        {/* Seamless Atmospheric Sky Tone Integration (Harmonizes with Kaaba twilight base) */}
        <div
          className="absolute inset-x-0 top-0 h-56 sm:h-72 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, rgba(4, 8, 17, 0.55) 0%, rgba(4, 8, 17, 0.18) 45%, transparent 100%)',
          }}
        />

        {/* Dawn Horizon Light Bloom connecting directly to Hero's Stage 3 dawn glow */}
        <div
          className="absolute inset-x-0 top-0 h-80 pointer-events-none mix-blend-screen opacity-45"
          style={{
            background: 'radial-gradient(ellipse 85% 65% at 50% 0%, rgba(230, 193, 140, 0.45) 0%, rgba(212, 163, 102, 0.18) 50%, transparent 80%)',
          }}
        />

        {/* Editorial gradient behind text on lower-left (rich, multi-stop legibility shield) */}
        <div className="absolute inset-y-0 left-0 w-full sm:w-[80%] md:w-[68%] lg:w-[56%] bg-gradient-to-r from-[#040811]/95 via-[#040811]/80 via-35% via-[#040811]/40 to-transparent" />

        {/* Bottom soft gradient blending naturally into Section 03 */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#09131C] via-[#09131C]/70 to-transparent" />
      </div>

      {/* =========================================================================
          LAYER E: Foreground Interactive Text & Editorial Content Block
          Staged GSAP reveals: 02 tag -> Headline -> Paragraph -> Button
          ========================================================================= */}
      <div
        ref={foregroundLayerRef}
        className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 md:px-12 lg:px-16 pb-14 md:pb-24 pt-28 sm:pt-36 will-change-transform"
      >
        <div className="max-w-2xl">
          {/* Section index label */}
          <div
            ref={indexLabelRef}
            className="flex items-center gap-3 text-xs md:text-sm font-mono tracking-[0.25em] text-[#E6C18C] mb-3 sm:mb-4 will-change-transform"
          >
            <span className="font-semibold">02</span>
            <span className="w-10 h-px bg-[#E6C18C]/60" />
            <span className="text-[#E6C18C]/70 uppercase text-[10px] tracking-[0.3em]">Desert Pilgrimage</span>
          </div>

          {/* Headline with split lines and fluid typography */}
          <h2 className="font-editorial text-[clamp(2.35rem,6vw,5.4rem)] leading-[1.0] text-[#F5F1E8] font-light tracking-tight mb-5 sm:mb-6">
            <span ref={headlineLine1Ref} className="block will-change-transform">
              Every Journey
            </span>
            <span ref={headlineLine2Ref} className="block will-change-transform">
              Begins With{' '}
              <span className="italic font-normal text-[#E6C18C] drop-shadow-[0_2px_18px_rgba(230,193,140,0.25)]">
                Purpose.
              </span>
            </span>
          </h2>

          {/* Supporting paragraph */}
          <p
            ref={paragraphRef}
            className="text-xs sm:text-sm md:text-base text-[#F5F1E8]/85 font-normal leading-relaxed max-w-lg mb-6 sm:mb-8 will-change-transform"
          >
            More than a trip, a pilgrimage is a return — to faith, to history, and to a deeper
            connection within. We curate meaningful journeys that inspire the heart and enrich the soul.
          </p>

          {/* Philosophy CTA Button with gold glow hover & accessible min touch target */}
          <div>
            <button
              ref={ctaButtonRef}
              onClick={onOpenPhilosophy}
              className="inline-flex items-center gap-3 px-8 py-3.5 min-h-[46px] rounded-full bg-[#E6C18C] hover:bg-[#edd8af] text-[#15191B] font-medium text-xs tracking-[0.18em] uppercase shadow-[0_4px_28px_rgba(230,193,140,0.32)] hover:shadow-[0_6px_36px_rgba(230,193,140,0.48)] transition-all duration-300 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C] cursor-pointer will-change-transform"
            >
              <span>Our Philosophy</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

