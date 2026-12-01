import React, { useRef, useEffect, useState, useCallback } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JourneyPackage } from '../../types/travel';
import { JOURNEY_PACKAGES } from '../../data/journeys';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Section03SacredJourneysProps {
  onSelectPackage: (pkg: JourneyPackage) => void;
  onNavigateDestination?: (route: 'umrah' | 'alaqsa') => void;
}

interface DestinationCardProps {
  pkg: JourneyPackage;
  index: number;
  onSelectPackage: (pkg: JourneyPackage) => void;
  onNavigateDestination?: (route: 'umrah' | 'alaqsa') => void;
  beneathDescription: string;
  imageMaskRef: (el: HTMLDivElement | null) => void;
  imageParallaxRef: (el: HTMLImageElement | null) => void;
  cardContentRef: (el: HTMLDivElement | null) => void;
  cardSubtitleRef: (el: HTMLParagraphElement | null) => void;
}

const DestinationCard: React.FC<DestinationCardProps> = ({
  pkg,
  index,
  onSelectPackage,
  onNavigateDestination,
  beneathDescription,
  imageMaskRef,
  imageParallaxRef,
  cardContentRef,
  cardSubtitleRef,
}) => {
  const cardContainerRef = useRef<HTMLDivElement>(null);
  const imageElementRef = useRef<HTMLImageElement>(null);
  const arrowButtonRef = useRef<HTMLAnchorElement>(null);
  const isTouchDevice = useRef(false);

  // Check if touch device on mount
  useEffect(() => {
    isTouchDevice.current =
      'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }, []);

  // Pointer tilt & image shift (max 6-10px) using smooth GSAP quickTo
  useEffect(() => {
    const card = cardContainerRef.current;
    const img = imageElementRef.current;
    if (!card || !img || isTouchDevice.current) return;

    const xTo = gsap.quickTo(img, 'x', { duration: 0.5, ease: 'power2.out' });
    const yTo = gsap.quickTo(img, 'y', { duration: 0.5, ease: 'power2.out' });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
      const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1

      // Subtle restrained translation: 6 to 9px maximum
      xTo(normX * 8);
      yTo(normY * 7);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    card.addEventListener('mousemove', handleMouseMove, { passive: true });
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Specific WhatsApp prefilled enquiry URL for each destination
  const whatsAppUrl =
    pkg.category === 'umrah'
      ? `https://wa.me/6592702003?text=${encodeURIComponent(
          "Assalamualaikum, I'm interested in travelling with TravelWithGlamz for Umrah. Could you share details on departure dates, itinerary, and pricing for Makkah & Madinah?"
        )}`
      : `https://wa.me/6592702003?text=${encodeURIComponent(
          "Assalamualaikum, I'm interested in travelling with TravelWithGlamz for the Al-Aqsa journey, including Jordan and Petra. Could you share details on departure dates, itinerary, and pricing?"
        )}`;

  // Subtle magnetic attraction for circular arrow button on desktop
  const handleArrowMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isTouchDevice.current) return;
    const arrow = arrowButtonRef.current;
    if (!arrow) return;

    const rect = arrow.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.28;
    const deltaY = (e.clientY - centerY) * 0.28;

    // Constrain to maximum 5px
    const clampedX = Math.max(-5, Math.min(5, deltaX));
    const clampedY = Math.max(-5, Math.min(5, deltaY));

    gsap.to(arrow, {
      x: clampedX,
      y: clampedY,
      duration: 0.3,
      ease: 'power2.out',
    });
  }, []);

  const handleArrowMouseLeave = useCallback(() => {
    if (isTouchDevice.current) return;
    const arrow = arrowButtonRef.current;
    if (!arrow) return;

    gsap.to(arrow, {
      x: 0,
      y: 0,
      duration: 0.45,
      ease: 'back.out(2)',
    });
  }, []);

  // Keyboard accessibility handler
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectPackage(pkg);
    }
  };

  return (
    <div
      ref={cardContainerRef}
      role="button"
      tabIndex={0}
      aria-label={`Explore ${pkg.title} pilgrimage journey: ${pkg.subtitle}`}
      onClick={() => onSelectPackage(pkg)}
      onKeyDown={handleKeyDown}
      className="group cursor-pointer relative flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09131C] rounded-2xl will-change-transform"
    >
      {/* Environmental subtle background light spill */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-b from-[#E6C18C]/15 via-[#0c131d]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[8px] pointer-events-none" />

      {/* Outer Photographic Surface with Overflow Mask & Soft Environmental Shadow */}
      <div
        ref={imageMaskRef}
        className="relative aspect-[16/10] sm:aspect-[16/9.5] rounded-2xl overflow-hidden bg-[#0c131d]/90 backdrop-blur-[2px] border border-white/[0.09] group-hover:border-[#E6C18C]/45 transition-all duration-500 shadow-[0_20px_50px_rgba(4,8,17,0.7),0_0_35px_rgba(230,193,140,0.04)] group-hover:shadow-[0_24px_55px_rgba(4,8,17,0.85),0_0_45px_rgba(230,193,140,0.12)] will-change-transform"
      >
        {/* Parallax Image Container (Oversized to prevent exposed edges during internal scroll parallax) */}
        <div className="absolute -inset-x-2 -top-8 -bottom-8 overflow-hidden pointer-events-none">
          <img
            ref={(el) => {
              imageElementRef.current = el;
              imageParallaxRef(el);
            }}
            src={pkg.image}
            alt={`${pkg.title} pilgrimage — ${pkg.subtitle}`}
            className="w-full h-full object-cover group-hover:scale-[1.045] transition-transform duration-700 ease-out will-change-transform"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Dynamic Atmospheric Light & Shadow Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent group-hover:opacity-75 transition-opacity duration-500 pointer-events-none" />

        {/* Subtle Ambient Golden Shimmer Veil on Hover */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#E6C18C]/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* In-Card Title & Circular Action Button */}
        <div
          ref={cardContentRef}
          className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4 pointer-events-none will-change-transform"
        >
          <div className="max-w-[75%]">
            {/* Pilgrimage Tag */}
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] uppercase text-[#E6C18C]">
                {pkg.category === 'umrah' ? 'Makkah & Madinah' : 'Jerusalem & Jordan'}
              </span>
              <span className="text-white/30 text-[10px]">·</span>
              <span className="text-[10px] text-white/60 tracking-wider">
                {pkg.duration.split('/')[0].trim()}
              </span>
            </div>

            <h3 className="font-editorial text-3xl sm:text-4xl text-[#F5F1E8] font-medium group-hover:text-[#E6C18C] transition-colors duration-300 leading-tight">
              {pkg.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#F5F1E8]/75 mt-1.5 tracking-wide font-sans line-clamp-1">
              {pkg.subtitle}
            </p>
          </div>

          {/* Magnetic Circular WhatsApp Action Button */}
          <a
            ref={arrowButtonRef}
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.stopPropagation();
            }}
            onMouseMove={handleArrowMouseMove}
            onMouseLeave={handleArrowMouseLeave}
            aria-label={
              pkg.category === 'umrah'
                ? 'Chat on WhatsApp about Umrah pilgrimage'
                : 'Chat on WhatsApp about Al-Aqsa, Jordan and Petra pilgrimage'
            }
            className="w-12 h-12 rounded-full border border-white/30 bg-black/40 backdrop-blur-md flex items-center justify-center text-white group-hover:border-[#E6C18C] group-hover:text-[#15191B] group-hover:bg-[#E6C18C] transition-colors duration-300 shrink-0 shadow-lg group-hover:shadow-[0_4px_20px_rgba(230,193,140,0.35)] pointer-events-auto cursor-pointer will-change-transform"
          >
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Beneath-Card Supporting Text Matching Editorial Reference */}
      <p
        ref={cardSubtitleRef}
        className="mt-4 text-xs sm:text-sm text-[#F5F1E8]/65 leading-relaxed will-change-transform"
      >
        {beneathDescription}
      </p>

      {/* Direct Link to Dedicated Destination Page */}
      {onNavigateDestination && (
        <div className="mt-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigateDestination(pkg.category === 'umrah' ? 'umrah' : 'alaqsa');
            }}
            className="inline-flex items-center gap-1.5 text-xs text-[#E6C18C] hover:text-white tracking-wider uppercase font-medium transition-colors cursor-pointer group/link"
          >
            <span>Explore Dedicated {pkg.title} Page</span>
            <ArrowRight className="w-3 h-3 transition-transform group-hover/link:translate-x-1" />
          </button>
        </div>
      )}
    </div>
  );
};

export const Section03SacredJourneys: React.FC<Section03SacredJourneysProps> = ({
  onSelectPackage,
  onNavigateDestination,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const headerLabelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const sliderNavRef = useRef<HTMLDivElement>(null);

  // Element refs for cards
  const imageMaskRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageParallaxRefs = useRef<(HTMLImageElement | null)[]>([]);
  const cardContentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardSubtitleRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  const umrahPackage =
    JOURNEY_PACKAGES.find((p) => p.id === 'umrah-holy-cities') || JOURNEY_PACKAGES[0];
  const alaqsaPackage =
    JOURNEY_PACKAGES.find((p) => p.id === 'alaqsa-history') || JOURNEY_PACKAGES[1];

  const handleScrollLeft = () => {
    if (cardsContainerRef.current) {
      cardsContainerRef.current.scrollBy({ left: -420, behavior: 'smooth' });
    }
  };

  const handleScrollRight = () => {
    if (cardsContainerRef.current) {
      cardsContainerRef.current.scrollBy({ left: 420, behavior: 'smooth' });
    }
  };

  // Coordinated GSAP ScrollTrigger Sequence
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const isMobile = window.innerWidth < 768;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      // In reduced motion, ensure immediate clean visibility
      if (bgImageRef.current) gsap.set(bgImageRef.current, { scale: 1.0, y: 0, opacity: 0.75 });
      if (headerLabelRef.current) gsap.set(headerLabelRef.current, { opacity: 1, y: 0 });
      if (headlineRef.current) gsap.set(headlineRef.current, { opacity: 1, y: 0 });
      if (descriptionRef.current) gsap.set(descriptionRef.current, { opacity: 1, y: 0 });
      if (sliderNavRef.current) gsap.set(sliderNavRef.current, { opacity: 1, y: 0 });
      imageMaskRefs.current.forEach((mask) => {
        if (mask) gsap.set(mask, { clipPath: 'inset(0% 0% 0% 0% round 16px)', opacity: 1 });
      });
      imageParallaxRefs.current.forEach((img) => {
        if (img) gsap.set(img, { scale: 1, y: 0 });
      });
      cardContentRefs.current.forEach((content) => {
        if (content) gsap.set(content, { opacity: 1, y: 0 });
      });
      cardSubtitleRefs.current.forEach((sub) => {
        if (sub) gsap.set(sub, { opacity: 1, y: 0 });
      });
      return;
    }

    const ctx = gsap.context(() => {
      // -----------------------------------------------------------------------
      // 0. RESTFUL CINEMATIC BACKGROUND PARALLAX
      // Scale: 1.05 -> 1.0, Vertical translation: 15-25px, smooth subtle opacity
      // -----------------------------------------------------------------------
      if (bgImageRef.current) {
        gsap.fromTo(
          bgImageRef.current,
          {
            scale: isMobile ? 1.02 : 1.045,
            y: isMobile ? -6 : -16,
            opacity: 0.82,
          },
          {
            scale: 1.0,
            y: isMobile ? 6 : 16,
            opacity: 0.94,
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

      // -----------------------------------------------------------------------
      // 1. SECTION ENTRANCE & CHOREOGRAPHED IMAGE MASK REVEAL TIMELINE
      // -----------------------------------------------------------------------
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          end: 'top 18%',
          scrub: 0.9, // Direct scroll synchronization that advances and reverses cleanly
        },
      });

      // 0–20%: Section label and headline gradually become visible
      if (headerLabelRef.current) {
        gsap.set(headerLabelRef.current, { opacity: 0, y: 24 });
        entranceTl.to(headerLabelRef.current, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.0);
      }
      if (headlineRef.current) {
        gsap.set(headlineRef.current, { opacity: 0, y: 28 });
        entranceTl.to(headlineRef.current, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }, 0.05);
      }

      // 20–40%: Supporting description and navigation buttons fade into position
      if (descriptionRef.current) {
        gsap.set(descriptionRef.current, { opacity: 0, y: 20 });
        entranceTl.to(descriptionRef.current, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.2);
      }
      if (sliderNavRef.current) {
        gsap.set(sliderNavRef.current, { opacity: 0, y: 20 });
        entranceTl.to(sliderNavRef.current, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.25);
      }

      // 35–75%: Destination images reveal through elegant masks with settling scale
      imageMaskRefs.current.forEach((mask, i) => {
        if (!mask) return;
        const img = imageParallaxRefs.current[i];
        const staggerOffset = 0.35 + i * 0.12;

        // Elegant clipping mask: expands from bottom
        gsap.set(mask, {
          clipPath: 'inset(14% 0% 0% 0% round 16px)',
          opacity: 0.4,
        });

        entranceTl.to(
          mask,
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            opacity: 1,
            duration: 0.35,
            ease: 'power2.out',
          },
          staggerOffset
        );

        if (img) {
          gsap.set(img, { scale: 1.08 });
          entranceTl.to(
            img,
            {
              scale: 1.0,
              duration: 0.4,
              ease: 'power2.out',
            },
            staggerOffset
          );
        }
      });

      // 75–100%: Card titles, subtitles and supporting texts settle into place
      cardContentRefs.current.forEach((content, i) => {
        if (!content) return;
        gsap.set(content, { opacity: 0, y: 25 });
        entranceTl.to(
          content,
          {
            opacity: 1,
            y: 0,
            duration: 0.25,
            ease: 'power2.out',
          },
          0.72 + i * 0.1
        );
      });

      cardSubtitleRefs.current.forEach((sub, i) => {
        if (!sub) return;
        gsap.set(sub, { opacity: 0, y: 18 });
        entranceTl.to(
          sub,
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
            ease: 'power2.out',
          },
          0.78 + i * 0.1
        );
      });

      // -----------------------------------------------------------------------
      // 2. DEPTH-BASED INTERNAL IMAGE PARALLAX (Subtle 15-30px internal drift)
      // -----------------------------------------------------------------------
      imageParallaxRefs.current.forEach((img, i) => {
        if (!img) return;
        // Asymmetric rates between cards for natural organic depth
        const travelRange = i === 0 ? 24 : 20;
        gsap.fromTo(
          img,
          { y: -travelRange },
          {
            y: travelRange,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sacred-journeys-section"
      className="relative w-full pt-20 md:pt-28 pb-14 md:pb-18 px-6 sm:px-8 md:px-12 lg:px-16 bg-[#09131C] text-[#F5F1E8] select-none overflow-hidden"
    >
      {/* =========================================================================
          LAYER 0: Panoramic Atmospheric Background Artwork (Z-0)
          Conceptual cinematic illustration uniting Makkah and Medina sanctuaries
          ========================================================================= */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
      >
        <div className="absolute -inset-x-4 -top-16 -bottom-16">
          <img
            ref={bgImageRef}
            src="/src/assets/images/sacred_panoramic_journey_1791859289535.jpg"
            alt="Panoramic atmospheric twilight view of the Holy Sanctuaries"
            className="w-full h-full object-cover object-[52%_40%] sm:object-[50%_38%] lg:object-center will-change-transform"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Base atmospheric tone: Subtle midnight veil that keeps architecture visible yet secondary to cards */}
        <div className="absolute inset-0 bg-[#070e17]/35 mix-blend-multiply pointer-events-none" />

        {/* Ambient golden warmth boost: highlights illuminated minarets and twilight glow */}
        <div
          className="absolute inset-0 pointer-events-none opacity-45 mix-blend-screen"
          style={{
            background: 'radial-gradient(ellipse 85% 70% at 75% 25%, rgba(230, 193, 140, 0.28) 0%, rgba(212, 163, 102, 0.10) 45%, transparent 75%)',
          }}
        />

        {/* Subtle cool twilight atmospheric haze */}
        <div
          className="absolute inset-0 pointer-events-none opacity-25 mix-blend-screen"
          style={{
            background: 'radial-gradient(ellipse 65% 50% at 25% 45%, rgba(135, 175, 215, 0.14) 0%, transparent 65%)',
          }}
        />

        {/* Editorial contrast shield behind header typography */}
        <div className="absolute inset-x-0 top-0 h-44 sm:h-52 bg-gradient-to-b from-[#070e17]/85 via-[#070e17]/40 to-transparent pointer-events-none" />

        {/* Localized contrast support behind destination cards */}
        <div className="absolute inset-x-0 bottom-0 h-60 sm:h-72 bg-gradient-to-t from-[#09131c]/75 via-[#09131c]/35 to-transparent pointer-events-none" />

        {/* Top atmospheric transition seamlessly blending from Section 02 Jordan Desert */}
        <div
          className="absolute inset-x-0 top-0 h-32 sm:h-40 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, rgba(4, 8, 17, 0.95) 0%, rgba(4, 8, 17, 0.5) 45%, transparent 100%)',
          }}
        />

        {/* Bottom seamless atmospheric transition fading into Section 04 History */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 sm:h-36 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(10, 15, 25, 0.95) 0%, rgba(10, 15, 25, 0.45) 50%, transparent 100%)',
          }}
        />
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Top Header Row Matching Editorial Visual Reference */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-16">
          <div className="max-w-2xl">
            {/* Small Section Label */}
            <div
              ref={headerLabelRef}
              className="flex items-center gap-3 text-xs md:text-sm font-mono tracking-[0.25em] text-[#E6C18C] mb-3 will-change-transform"
            >
              <span className="font-semibold">03</span>
              <span className="w-8 h-px bg-[#E6C18C]/60" />
              <span className="uppercase text-[11px] tracking-[0.24em]">Explore Our Journeys</span>
            </div>

            {/* Headline with fluid typography */}
            <h2
              ref={headlineRef}
              className="font-editorial text-[clamp(2rem,5.5vw,3.75rem)] text-[#F5F1E8] font-light leading-[1.08] tracking-tight will-change-transform"
            >
              Two Sacred Journeys.<br />
              <span className="italic font-normal text-[#E6C18C]">
                A Deeper You.
              </span>
            </h2>
          </div>

          {/* Right Header Description & Slider Controls */}
          <div className="lg:max-w-md flex flex-col items-start lg:items-end gap-5">
            <p
              ref={descriptionRef}
              className="text-xs sm:text-sm text-[#F5F1E8]/70 leading-relaxed lg:text-right will-change-transform"
            >
              Choose a journey that speaks to your heart. Each experience is thoughtfully designed
              for a meaningful, serene and comfortable pilgrimage.
            </p>

            {/* Carousel Navigation Arrows with Accessible 44px Touch Targets */}
            <div ref={sliderNavRef} className="flex items-center gap-3 will-change-transform">
              <button
                onClick={handleScrollLeft}
                aria-label="Previous destination"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-white/20 hover:border-[#E6C18C] bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-[#E6C18C] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleScrollRight}
                aria-label="Next destination"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-white/20 hover:border-[#E6C18C] bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-[#E6C18C] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C]"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Two Large Side-by-Side Destination Cards */}
        <div
          ref={cardsContainerRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          {/* CARD 01 — UMRAH */}
          <DestinationCard
            pkg={umrahPackage}
            index={0}
            onSelectPackage={onSelectPackage}
            onNavigateDestination={onNavigateDestination}
            beneathDescription="Walk in the footsteps of the Prophets and experience the spiritual beauty of Makkah and Madinah."
            imageMaskRef={(el) => (imageMaskRefs.current[0] = el)}
            imageParallaxRef={(el) => (imageParallaxRefs.current[0] = el)}
            cardContentRef={(el) => (cardContentRefs.current[0] = el)}
            cardSubtitleRef={(el) => (cardSubtitleRefs.current[0] = el)}
          />

          {/* CARD 02 — AL-AQSA */}
          <DestinationCard
            pkg={alaqsaPackage}
            index={1}
            onSelectPackage={onSelectPackage}
            onNavigateDestination={onNavigateDestination}
            beneathDescription="Discover the rich history of Jerusalem, including Jordan, Petra and Al-Aqsa, on a journey of faith and discovery."
            imageMaskRef={(el) => (imageMaskRefs.current[1] = el)}
            imageParallaxRef={(el) => (imageParallaxRefs.current[1] = el)}
            cardContentRef={(el) => (cardContentRefs.current[1] = el)}
            cardSubtitleRef={(el) => (cardSubtitleRefs.current[1] = el)}
          />
        </div>
      </div>
    </section>
  );
};

