import React, { useRef, useEffect } from 'react';
import { ArrowRight, MessageCircle, MapPin, Mail, Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import officialLogo from '../../assets/images/travelwithglamz_official_logo.png';
import sunsetMountainsImg from '../../assets/images/sunset_mountains_cta_1791790333040.jpg';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Section05FinalCTAProps {
  onOpenEnquiry: () => void;
}

export const Section05FinalCTA: React.FC<Section05FinalCTAProps> = ({ onOpenEnquiry }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const headerBadgeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const ctaButtonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const isMobile = window.innerWidth < 768;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      if (bgImageRef.current) gsap.set(bgImageRef.current, { scale: 1.0, y: 0, opacity: 1 });
      if (headerBadgeRef.current) gsap.set(headerBadgeRef.current, { opacity: 1, y: 0 });
      if (headlineRef.current) gsap.set(headlineRef.current, { opacity: 1, y: 0 });
      if (descriptionRef.current) gsap.set(descriptionRef.current, { opacity: 1, y: 0 });
      if (ctaButtonsRef.current) gsap.set(ctaButtonsRef.current, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      // -----------------------------------------------------------------------
      // 0. SUBTLE MOUNTAIN SCENERY PARALLAX
      // Scale: 1.045 -> 1.0, Vertical translation: 16-20px (restrained, no distortion)
      // -----------------------------------------------------------------------
      if (bgImageRef.current) {
        gsap.fromTo(
          bgImageRef.current,
          {
            scale: isMobile ? 1.02 : 1.045,
            y: isMobile ? -6 : -18,
            opacity: 0.92,
          },
          {
            scale: 1.0,
            y: isMobile ? 6 : 18,
            opacity: 1.0,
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
      // 1. SECTION 05 CINEMATIC ENTRANCE TIMELINE
      // Synchronized scroll-reveal for badge, headline, copy and CTAs
      // -----------------------------------------------------------------------
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'top 22%',
          scrub: 0.85,
        },
      });

      // 1. Badge reveals
      if (headerBadgeRef.current) {
        gsap.set(headerBadgeRef.current, { opacity: 0, y: 22 });
        entranceTl.to(headerBadgeRef.current, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.0);
      }

      // 2. Headline reveals with upward motion
      if (headlineRef.current) {
        gsap.set(headlineRef.current, { opacity: 0, y: 26 });
        entranceTl.to(headlineRef.current, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }, 0.08);
      }

      // 3. Supporting copy fades into position
      if (descriptionRef.current) {
        gsap.set(descriptionRef.current, { opacity: 0, y: 20 });
        entranceTl.to(descriptionRef.current, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.22);
      }

      // 4. CTA buttons reveal with restrained finish
      if (ctaButtonsRef.current) {
        gsap.set(ctaButtonsRef.current, { opacity: 0, y: 18 });
        entranceTl.to(ctaButtonsRef.current, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }, 0.35);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cta-section"
      className="relative w-full overflow-hidden select-none bg-[#09131C] text-[#F5F1E8]"
    >
      {/* 1. Cinematic Panoramic Sunset Landscape */}
      <div className="relative min-h-[85svh] md:min-h-[90svh] flex flex-col justify-end px-6 sm:px-8 md:px-12 lg:px-16 pb-20 md:pb-28 pt-32 sm:pt-36">
        {/* Full-bleed background layer with restrained parallax */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          <div className="absolute -inset-x-2 -top-8 -bottom-8">
            <img
              ref={bgImageRef}
              src={sunsetMountainsImg}
              alt="Layered golden sunset mountain vista"
              className="w-full h-full object-cover object-[center_60%] will-change-transform"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Top Atmospheric Transition: Coordinates with Section 04 warm sandstone/amber lighting */}
          <div
            className="absolute inset-x-0 top-0 h-36 sm:h-44 pointer-events-none"
            style={{
              background:
                'linear-gradient(to bottom, rgba(9, 19, 28, 0.95) 0%, rgba(10, 15, 25, 0.45) 50%, transparent 100%)',
            }}
          />

          {/* Ambient Sunset Light Spill: Connects Section 04 golden atmosphere into Section 05 mountain sky */}
          <div
            className="absolute inset-x-0 top-0 h-48 pointer-events-none opacity-40 mix-blend-screen"
            style={{
              background:
                'radial-gradient(ellipse 75% 55% at 50% 0%, rgba(224, 166, 102, 0.25) 0%, rgba(186, 115, 62, 0.08) 45%, transparent 75%)',
            }}
          />

          {/* Lateral Gradient for Editorial Headline Contrast & Readability */}
          <div className="absolute inset-y-0 left-0 w-full md:w-[70%] lg:w-[60%] bg-gradient-to-r from-[#09131C]/92 via-[#09131C]/75 via-45% to-transparent pointer-events-none" />

          {/* Bottom vignette blending seamlessly into the dark luxury footer */}
          <div
            className="absolute inset-x-0 bottom-0 h-36 sm:h-44 pointer-events-none"
            style={{
              background:
                'linear-gradient(to top, rgba(6, 13, 20, 0.98) 0%, rgba(9, 19, 28, 0.65) 50%, transparent 100%)',
            }}
          />
        </div>

        {/* Content Block Matching Editorial Visual Composition */}
        <div className="relative z-10 max-w-[1440px] mx-auto w-full">
          <div className="max-w-2xl">
            {/* Small Section Label */}
            <div
              ref={headerBadgeRef}
              className="flex items-center gap-3 text-xs md:text-sm font-mono tracking-[0.25em] text-[#E6C18C] mb-4 will-change-transform"
            >
              <span className="font-semibold">05</span>
              <span className="w-8 h-px bg-[#E6C18C]/60" />
              <span className="uppercase text-[11px] tracking-[0.24em]">Begin Your Journey</span>
            </div>

            {/* Headline with fluid typography */}
            <h2
              ref={headlineRef}
              className="font-editorial text-[clamp(2.35rem,6.5vw,5.4rem)] leading-[1.0] text-[#F5F1E8] font-light tracking-tight mb-5 sm:mb-6 will-change-transform"
            >
              Your Next Journey<br />
              <span className="italic font-normal text-[#E6C18C]">
                Starts Here.
              </span>
            </h2>

            {/* Supporting Copy */}
            <p
              ref={descriptionRef}
              className="text-sm md:text-base text-[#F5F1E8]/80 font-normal leading-relaxed max-w-lg mb-8 will-change-transform"
            >
              Let us take care of the details, so you can focus on what truly matters. Enquire now
              to discover our upcoming departures and customised journeys.
            </p>

            {/* CTAs with Refined Hover Micro-Interactions & Focus Styles */}
            <div
              ref={ctaButtonsRef}
              className="flex flex-wrap items-center gap-4 sm:gap-5 will-change-transform"
            >
              {/* 1. Primary CTA: Enquire Now */}
              <button
                onClick={onOpenEnquiry}
                aria-label="Enquire now about bespoke pilgrimage packages"
                className="inline-flex items-center gap-3 px-8 py-3.5 min-h-[46px] rounded-full bg-[#E6C18C] hover:bg-[#edd8af] text-[#15191B] font-medium text-xs tracking-[0.18em] uppercase shadow-[0_4px_28px_rgba(230,193,140,0.32)] hover:shadow-[0_6px_34px_rgba(230,193,140,0.45)] transition-all duration-300 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09131C] cursor-pointer will-change-transform"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>

              {/* 2. Secondary CTA: Chat on WhatsApp */}
              <a
                href="https://wa.me/6592702003?text=Assalamualaikum%2C%20I%27m%20interested%20in%20travelling%20with%20TravelWithGlamz.%20Could%20you%20share%20details%20on%20upcoming%20departure%20dates%2C%20packages%2C%20and%20pricing%3F"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with TravelWithGlamz concierge on WhatsApp"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[46px] rounded-full border border-white/20 hover:border-[#E6C18C]/60 bg-black/40 hover:bg-[#E6C18C]/15 text-[11px] tracking-[0.18em] font-medium text-white/95 hover:text-[#edd8af] uppercase backdrop-blur-sm transition-all duration-300 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09131C] cursor-pointer will-change-transform"
              >
                <MessageCircle className="w-4 h-4 text-[#E6C18C] transition-transform duration-300 group-hover:scale-110" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Cohesive Editorial Luxury Footer with Dedicated Contact Column */}
      <footer className="relative z-10 border-t border-white/10 pt-16 pb-12 px-6 sm:px-8 md:px-12 lg:px-16 bg-[#060d14]">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand column */}
            <div className="space-y-4">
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
                <span className="text-xs tracking-[0.25em] font-medium text-white uppercase">
                  TRAVELWITHGLAMZ
                </span>
              </div>
              <p className="text-xs text-[#F5F1E8]/60 max-w-sm leading-relaxed">
                A sanctuary-focused luxury travel collective dedicated to purposeful pilgrimages
                and sacred cultural discoveries across Makkah, Madinah, Jordan, and Al-Aqsa.
              </p>
              <p className="text-[11px] font-mono text-[#E6C18C]">
                Official domain: travelwithglamz.com
              </p>
            </div>

            {/* Sacred Portals */}
            <div className="space-y-2 text-xs text-[#F5F1E8]/70">
              <p className="text-white font-medium uppercase tracking-wider text-[11px] font-mono mb-3 text-[#E6C18C]">
                Sacred Sanctuaries
              </p>
              <p>Makkah Al-Mukarramah</p>
              <p>Madinah Al-Munawwarah</p>
              <p>Jerusalem — Al-Aqsa Compound</p>
              <p>Jordan — Prophetic Valleys & Petra</p>
            </div>

            {/* Concierge Desks */}
            <div className="space-y-2 text-xs text-[#F5F1E8]/70">
              <p className="text-white font-medium uppercase tracking-wider text-[11px] font-mono mb-3 text-[#E6C18C]">
                Concierge Desks
              </p>
              <p>Southeast Asia Regional Hub</p>
              <p>Ground Teams in KSA & Jordan</p>
              <p>Private VIP Escort & Scholar Guidance</p>
            </div>

            {/* Dedicated Get in Touch Column */}
            <div className="space-y-3.5 text-xs text-[#F5F1E8]/80">
              <p className="text-white font-medium uppercase tracking-wider text-[11px] font-mono mb-3 text-[#E6C18C]">
                Get in Touch
              </p>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E6C18C] shrink-0 mt-0.5" />
                <span className="text-[#F5F1E8]/80">Singapore</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#E6C18C] shrink-0 mt-0.5" />
                <a
                  href="mailto:admin@travelwithglamz.com"
                  className="hover:text-[#E6C18C] transition-colors break-all underline-offset-2 hover:underline"
                >
                  admin@travelwithglamz.com
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#E6C18C] shrink-0 mt-0.5" />
                <a
                  href="tel:+6592702003"
                  className="hover:text-[#E6C18C] transition-colors underline-offset-2 hover:underline"
                >
                  +65 9270 2003
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#E6C18C] shrink-0 mt-0.5" />
                <a
                  href="https://wa.me/6592702003?text=Assalamualaikum%2C%20I%27m%20interested%20in%20travelling%20with%20TravelWithGlamz.%20Could%20you%20share%20details%20on%20upcoming%20departure%20dates%2C%20packages%2C%20and%20pricing%3F"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E6C18C] transition-colors underline-offset-2 hover:underline"
                >
                  WhatsApp: +65 9270 2003
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#F5F1E8]/40 border-t border-white/5 pt-6 gap-3">
            <p>© 2026 TravelWithGlamz. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <span>Privacy Policy</span>
              <span>Terms of Pilgrimage</span>
              <a href="/admin" className="hover:text-[#E6C18C] transition-colors">Staff Portal</a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

