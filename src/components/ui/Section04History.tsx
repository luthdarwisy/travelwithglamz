import React, { useRef, useEffect, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JourneyPackage } from '../../types/travel';
import { JOURNEY_PACKAGES } from '../../data/journeys';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Section04HistoryProps {
  onSelectPackage: (pkg: JourneyPackage) => void;
}

interface HistoryCardProps {
  item: {
    num: string;
    title: string;
    subtitle: string;
    image: string;
    pkg: JourneyPackage;
  };
  index: number;
  onSelectPackage: (pkg: JourneyPackage) => void;
  imageMaskRef: (el: HTMLDivElement | null) => void;
  imageParallaxRef: (el: HTMLImageElement | null) => void;
  cardContentRef: (el: HTMLDivElement | null) => void;
}

const HistoryCard: React.FC<HistoryCardProps> = ({
  item,
  index,
  onSelectPackage,
  imageMaskRef,
  imageParallaxRef,
  cardContentRef,
}) => {
  const cardContainerRef = useRef<HTMLDivElement>(null);
  const imageElementRef = useRef<HTMLImageElement>(null);
  const arrowButtonRef = useRef<HTMLAnchorElement>(null);
  const isTouchDevice = useRef(false);

  useEffect(() => {
    isTouchDevice.current =
      'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }, []);

  // Desktop pointer micro-shift (max 6-9px) using GSAP quickTo
  useEffect(() => {
    const card = cardContainerRef.current;
    const img = imageElementRef.current;
    if (!card || !img || isTouchDevice.current) return;

    const xTo = gsap.quickTo(img, 'x', { duration: 0.5, ease: 'power2.out' });
    const yTo = gsap.quickTo(img, 'y', { duration: 0.5, ease: 'power2.out' });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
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

  const whatsAppUrl = `https://wa.me/6592702003?text=${encodeURIComponent(
    `Assalamualaikum, I'm interested in travelling with TravelWithGlamz for the ${item.title} journey, including Jordan and Petra. Could you share details on departure dates, itinerary, and pricing?`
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

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectPackage(item.pkg);
    }
  };

  return (
    <div
      ref={cardContainerRef}
      role="button"
      tabIndex={0}
      aria-label={`Explore ${item.title}: ${item.subtitle}`}
      onClick={() => onSelectPackage(item.pkg)}
      onKeyDown={handleKeyDown}
      className="group cursor-pointer relative flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0a0f19] rounded-2xl will-change-transform"
    >
      {/* Environmental subtle background light spill */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-b from-[#E6C18C]/15 via-[#12161f]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[8px] pointer-events-none" />

      {/* Outer Photographic Surface with Overflow Mask & Soft Environmental Shadow */}
      <div
        ref={imageMaskRef}
        className="relative aspect-[3/4] sm:aspect-[4/5] rounded-2xl overflow-hidden bg-[#12161f]/90 backdrop-blur-[2px] border border-white/[0.09] group-hover:border-[#E6C18C]/45 transition-all duration-500 shadow-[0_20px_50px_rgba(8,12,20,0.7),0_0_35px_rgba(212,163,102,0.05)] group-hover:shadow-[0_24px_55px_rgba(8,12,20,0.85),0_0_45px_rgba(212,163,102,0.14)] flex flex-col justify-end p-6 sm:p-7 will-change-transform"
      >
        {/* Parallax Image Container (Oversized to prevent exposed edges during internal scroll parallax) */}
        <div className="absolute -inset-x-2 -top-7 -bottom-7 overflow-hidden pointer-events-none">
          <img
            ref={(el) => {
              imageElementRef.current = el;
              imageParallaxRef(el);
            }}
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-[1.045] transition-transform duration-700 ease-out will-change-transform"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Dynamic Atmospheric Light & Shadow Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />

        {/* Subtle Ambient Golden Shimmer Veil on Hover */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#E6C18C]/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* In-Panel Text & Circular Arrow Button */}
        <div
          ref={cardContentRef}
          className="relative z-10 flex items-end justify-between gap-3 will-change-transform pointer-events-none"
        >
          <div>
            <div className="text-[10px] font-mono tracking-[0.22em] text-[#E6C18C]/80 mb-1 uppercase">
              {item.num} · Historic Legacy
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#F5F1E8] font-medium group-hover:text-[#E6C18C] transition-colors duration-300">
              {item.title}
            </h3>
            <p className="text-xs text-[#F5F1E8]/75 mt-0.5 tracking-wide font-sans">
              {item.subtitle}
            </p>
          </div>

          {/* Magnetic Circular WhatsApp Button with Accessible 44px Touch Target */}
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
            aria-label={`Chat on WhatsApp about ${item.title} journey`}
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-white/30 bg-black/40 backdrop-blur-md flex items-center justify-center text-white group-hover:border-[#E6C18C] group-hover:text-[#15191B] group-hover:bg-[#E6C18C] transition-colors duration-300 shrink-0 shadow-lg group-hover:shadow-[0_4px_20px_rgba(230,193,140,0.35)] pointer-events-auto cursor-pointer will-change-transform"
          >
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

export const Section04History: React.FC<Section04HistoryProps> = ({ onSelectPackage }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const headerLabelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);

  const imageMaskRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageParallaxRefs = useRef<(HTMLImageElement | null)[]>([]);
  const cardContentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const jordanPkg = JOURNEY_PACKAGES.find((p) => p.id === 'jordan-land-of-prophets') || JOURNEY_PACKAGES[2];
  const petraPkg = JOURNEY_PACKAGES.find((p) => p.id === 'petra-timeless-wonder') || JOURNEY_PACKAGES[3];
  const alaqsaPanelPkg = JOURNEY_PACKAGES.find((p) => p.id === 'alaqsa-place-of-legacy') || JOURNEY_PACKAGES[4];

  const panels = [
    {
      num: '01',
      title: 'Jordan',
      subtitle: 'Land of the Prophets',
      image: '/src/assets/images/jordan_panel_heritage_1791790231797.jpg',
      pkg: jordanPkg,
    },
    {
      num: '02',
      title: 'Petra',
      subtitle: 'A Timeless Wonder',
      image: '/src/assets/images/petra_panel_landscape_1791790253268.jpg',
      pkg: petraPkg,
    },
    {
      num: '03',
      title: 'Al-Aqsa',
      subtitle: 'A Place of Legacy',
      image: '/src/assets/images/alaqsa_panel_colonnade_1791790319188.jpg',
      pkg: alaqsaPanelPkg,
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const isMobile = window.innerWidth < 768;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      if (bgImageRef.current) gsap.set(bgImageRef.current, { scale: 1.0, y: 0, opacity: 0.75 });
      if (headerLabelRef.current) gsap.set(headerLabelRef.current, { opacity: 1, y: 0 });
      if (headlineRef.current) gsap.set(headlineRef.current, { opacity: 1, y: 0 });
      if (descriptionRef.current) gsap.set(descriptionRef.current, { opacity: 1, y: 0 });
      imageMaskRefs.current.forEach((mask) => {
        if (mask) gsap.set(mask, { clipPath: 'inset(0% 0% 0% 0% round 16px)', opacity: 1 });
      });
      imageParallaxRefs.current.forEach((img) => {
        if (img) gsap.set(img, { scale: 1, y: 0 });
      });
      cardContentRefs.current.forEach((content) => {
        if (content) gsap.set(content, { opacity: 1, y: 0 });
      });
      return;
    }

    const ctx = gsap.context(() => {
      // -----------------------------------------------------------------------
      // 0. RESTFUL CINEMATIC BACKGROUND PARALLAX
      // Scale: 1.05 -> 1.0, Vertical movement: 20-30px, smooth opacity modulation
      // -----------------------------------------------------------------------
      if (bgImageRef.current) {
        gsap.fromTo(
          bgImageRef.current,
          {
            scale: isMobile ? 1.02 : 1.045,
            y: isMobile ? -6 : -20,
            opacity: 0.88,
          },
          {
            scale: 1.0,
            y: isMobile ? 6 : 20,
            opacity: 0.98,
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
          end: 'top 20%',
          scrub: 0.9,
        },
      });

      // Phase 1: Section label & headline fade & rise
      if (headerLabelRef.current) {
        gsap.set(headerLabelRef.current, { opacity: 0, y: 22 });
        entranceTl.to(headerLabelRef.current, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.0);
      }
      if (headlineRef.current) {
        gsap.set(headlineRef.current, { opacity: 0, y: 26 });
        entranceTl.to(headlineRef.current, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }, 0.06);
      }

      // Phase 2: Supporting description
      if (descriptionRef.current) {
        gsap.set(descriptionRef.current, { opacity: 0, y: 18 });
        entranceTl.to(descriptionRef.current, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.2);
      }

      // Phase 3: Three Destination cards reveal through masks with settling scale
      imageMaskRefs.current.forEach((mask, i) => {
        if (!mask) return;
        const img = imageParallaxRefs.current[i];
        const staggerOffset = 0.32 + i * 0.12;

        gsap.set(mask, {
          clipPath: 'inset(14% 0% 0% 0% round 16px)',
          opacity: 0.35,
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

      // Phase 4: Card inner contents settle into position
      cardContentRefs.current.forEach((content, i) => {
        if (!content) return;
        gsap.set(content, { opacity: 0, y: 22 });
        entranceTl.to(
          content,
          {
            opacity: 1,
            y: 0,
            duration: 0.25,
            ease: 'power2.out',
          },
          0.68 + i * 0.09
        );
      });

      // -----------------------------------------------------------------------
      // 2. SUBTLE INTERNAL IMAGE PARALLAX WITHIN CARD OVERSIZED WRAPPERS
      // -----------------------------------------------------------------------
      if (!isMobile) {
        imageParallaxRefs.current.forEach((img) => {
          if (!img) return;
          gsap.fromTo(
            img,
            { y: -12 },
            {
              y: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.5,
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="history-section"
      className="relative w-full pt-14 md:pt-18 pb-22 md:pb-28 px-6 sm:px-8 md:px-12 lg:px-16 bg-[#0a0f19] text-[#F5F1E8] select-none overflow-hidden"
    >
      {/* =========================================================================
          LAYER 0: Panoramic Petra-Jerusalem Conceptual Artwork Background (Z-0)
          Full-width, decorative architectural landscape layer
          ========================================================================= */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
      >
        <div className="absolute -inset-x-4 -top-16 -bottom-16">
          <img
            ref={bgImageRef}
            src="/src/assets/images/petra_jerusalem_panoramic_1791863300751.jpg"
            alt="Cinematic atmospheric artwork depicting historic desert architecture"
            className="w-full h-full object-cover object-[50%_35%] lg:object-[50%_30%] will-change-transform"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Base tone tint: Subtle veil preserving rich sandstone rock textures and distant architecture */}
        <div className="absolute inset-0 bg-[#0a0f19]/15 pointer-events-none" />

        {/* Middle Area: Warm sandstone and amber highlights across the central desert canyon */}
        <div
          className="absolute inset-0 pointer-events-none opacity-55 mix-blend-screen"
          style={{
            background:
              'radial-gradient(ellipse 90% 70% at 50% 40%, rgba(224, 166, 102, 0.35) 0%, rgba(186, 115, 62, 0.16) 45%, transparent 80%)',
          }}
        />

        {/* Architectural and natural rock highlights: Petra on left, Jerusalem on right */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30 mix-blend-soft-light"
          style={{
            background:
              'radial-gradient(circle at 18% 45%, rgba(220, 175, 115, 0.45) 0%, transparent 50%), radial-gradient(circle at 82% 45%, rgba(220, 175, 115, 0.35) 0%, transparent 50%)',
          }}
        />

        {/* Upper Area: Targeted header contrast shield ensuring headline legibility without drowning sandstone scenery */}
        <div className="absolute inset-x-0 top-0 h-44 sm:h-52 bg-gradient-to-b from-[#0a0f19]/85 via-[#0a0f19]/40 to-transparent pointer-events-none" />

        {/* Lower Area: Natural rocky shadows blending into Section 05 */}
        <div className="absolute inset-x-0 bottom-0 h-56 sm:h-64 bg-gradient-to-t from-[#09131C]/92 via-[#0a0f19]/45 to-transparent pointer-events-none" />

        {/* Top atmospheric transition seamlessly blending from Section 03 Sacred Journeys */}
        <div
          className="absolute inset-x-0 top-0 h-28 sm:h-36 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10, 15, 25, 0.95) 0%, rgba(10, 15, 25, 0.45) 50%, transparent 100%)',
          }}
        />

        {/* Bottom atmospheric transition seamlessly blending into Section 05 Final CTA */}
        <div
          className="absolute inset-x-0 bottom-0 h-32 sm:h-40 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(9, 19, 28, 0.95) 0%, rgba(10, 15, 25, 0.5) 50%, transparent 100%)',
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
              <span className="font-semibold">04</span>
              <span className="w-8 h-px bg-[#E6C18C]/60" />
              <span className="uppercase text-[11px] tracking-[0.24em]">A Journey Through History</span>
            </div>

            {/* Headline with fluid typography */}
            <h2
              ref={headlineRef}
              className="font-editorial text-[clamp(2rem,5.5vw,3.75rem)] text-[#F5F1E8] font-light leading-[1.08] tracking-tight will-change-transform"
            >
              From Ancient Lands<br />
              to Timeless{' '}
              <span className="italic font-normal text-[#E6C18C]">
                Faith.
              </span>
            </h2>
          </div>

          {/* Right Supporting Text */}
          <div className="lg:max-w-md">
            <p
              ref={descriptionRef}
              className="text-xs sm:text-sm text-[#F5F1E8]/75 leading-relaxed lg:text-right will-change-transform"
            >
              Follow a path shaped by prophets, rich in history and filled with lessons that still inspire today.
            </p>
          </div>
        </div>

        {/* Three Photographic Destination Panels Side-by-Side */}
        <div
          ref={cardsGridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {panels.map((panel, idx) => (
            <HistoryCard
              key={panel.title}
              item={panel}
              index={idx}
              onSelectPackage={onSelectPackage}
              imageMaskRef={(el) => {
                imageMaskRefs.current[idx] = el;
              }}
              imageParallaxRef={(el) => {
                imageParallaxRefs.current[idx] = el;
              }}
              cardContentRef={(el) => {
                cardContentRefs.current[idx] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

