import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle, MapPin, Compass, Landmark, Scroll, ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PackageListingSection } from './PackageListingSection';
import { Section05FinalCTA } from '../ui/Section05FinalCTA';
import { getPublishedPackages } from '../../services/packageService';
import { TravelPackage } from '../../types/package';
import alaqsaHeroImg from '../../assets/images/alaqsa_card_jerusalem_1791790217271.jpg';
import petraImg from '../../assets/images/petra_panel_landscape_1791790253268.jpg';
import jordanImg from '../../assets/images/jordan_panel_heritage_1791790231797.jpg';
import colonnadeImg from '../../assets/images/alaqsa_panel_colonnade_1791790319188.jpg';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AlAqsaPageProps {
  onOpenEnquiry: (journeyTitle?: string) => void;
  onNavigate: (route: string) => void;
}

export const AlAqsaPage: React.FC<AlAqsaPageProps> = ({ onOpenEnquiry, onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLImageElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const [packages, setPackages] = useState<TravelPackage[]>([]);

  useEffect(() => {
    getPublishedPackages('alaqsa')
      .then((data) => setPackages(data))
      .catch((err) => console.warn('Could not load alaqsa packages:', err));
  }, []);

  const whatsAppAqsaUrl = `https://wa.me/6592702003?text=${encodeURIComponent(
    "Assalamualaikum, I'm interested in your Al-Aqsa journey, including Jordan and Petra. Could you share the available packages and itineraries?"
  )}`;

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (heroContentRef.current) {
        gsap.fromTo(
          heroContentRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out', delay: 0.1 }
        );
      }

      if (heroImageRef.current && heroRef.current) {
        gsap.fromTo(
          heroImageRef.current,
          { scale: 1.05, y: -15 },
          {
            scale: 1.0,
            y: 25,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const scrollToHighlights = () => {
    const el = document.getElementById('aqsa-highlights');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={pageRef} className="relative min-h-screen bg-[#040811] text-slate-100 selection:bg-[#E6C18C]/30 selection:text-[#E6C18C]">
      {/* =========================================================================
          1. CINEMATIC HERO SECTION
          ========================================================================= */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 px-6 sm:px-8 md:px-12 overflow-hidden"
      >
        {/* Full-width Photography Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            ref={heroImageRef}
            src={alaqsaHeroImg}
            alt="The Sacred Al-Aqsa Sanctuary and Old City of Jerusalem"
            className="w-full h-full object-cover object-center will-change-transform"
            loading="eager"
            fetchPriority="high"
          />
          {/* Subtle Atmospheric Dark Vignette Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#040811] via-[#040811]/65 to-[#040811]/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040811]/80 via-transparent to-[#040811]/80" />
        </div>

        {/* Hero Content Container */}
        <div
          ref={heroContentRef}
          className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center"
        >
          {/* Editorial Section Kicker */}
          <div className="inline-flex items-center gap-2.5 text-xs font-mono tracking-[0.28em] text-[#E6C18C] uppercase mb-5">
            <span>02</span>
            <span className="w-6 h-px bg-[#E6C18C]/60" />
            <span>Sacred History</span>
            <span className="w-6 h-px bg-[#E6C18C]/60" />
            <span>Jerusalem, Jordan & Petra</span>
          </div>

          {/* Elegant Headline */}
          <h1 className="font-editorial text-[clamp(2.5rem,6vw,4.75rem)] text-[#F5F1E8] font-light leading-[1.08] tracking-tight">
            Where Sacred History Lives.<br />
            <span className="italic font-normal text-[#E6C18C]">
              A Journey of Faith & Discovery.
            </span>
          </h1>

          {/* Introductory Editorial Copy */}
          <p className="mt-6 text-sm sm:text-base md:text-lg text-[#F5F1E8]/85 max-w-2xl font-sans leading-relaxed">
            Follow in the footsteps of the Prophets across Jerusalem, Jordan, and the ancient desert wonder of Petra. Al-Aqsa is the third holiest sanctuary in Islam—a sacred beacon of faith, patience, and profound heritage.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              onClick={scrollToHighlights}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#E6C18C] text-[#0A1220] hover:bg-[#F2D7B3] font-medium text-xs tracking-[0.16em] uppercase transition-all duration-300 shadow-[0_4px_25px_rgba(230,193,140,0.3)] cursor-pointer"
            >
              <span>Explore Journey</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            <a
              href={whatsAppAqsaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-white/20 hover:border-[#E6C18C]/60 bg-black/40 hover:bg-black/60 text-white hover:text-[#E6C18C] backdrop-blur-md font-medium text-xs tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#E6C18C]" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>

          {/* Geographical Coordinates Badge */}
          <div className="mt-12 flex items-center gap-3 text-[11px] font-mono text-slate-400/80">
            <Compass className="w-3.5 h-3.5 text-[#E6C18C]" />
            <span>31.7761° N, 35.2358° E</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>AL-AQSA SANCTUARY, JERUSALEM</span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. THE SACRED STATUS OF AL-AQSA (EDITORIAL STORYTELLING)
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-6 sm:px-8 md:px-12 bg-[#050A14] border-t border-white/5 relative">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-mono tracking-[0.25em] text-[#E6C18C] uppercase">
                Sanctuary of the Prophets
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#F5F1E8] font-light mt-3 leading-[1.15]">
                The Blessed Land of Isra & Mi’raj
              </h2>
              <div className="w-12 h-px bg-[#E6C18C] mt-6 mb-6" />
              <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                Al-Aqsa holds a sacred position in the hearts of Muslims across the globe. It was the first Qibla towards which the Prophet Muhammad ﷺ and the early believers turned in prayer, and the third sanctuary to which sacred journeys are undertaken.
              </p>
              <p className="mt-4 text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                On the blessed night of Isra and Mi’raj, Prophet Muhammad ﷺ was transported from the Sacred Mosque in Makkah to Al-Aqsa, leading all the Prophets in collective prayer before his heavenly ascension.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-7 rounded-2xl bg-[#09131F]/70 border border-white/10 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-full bg-[#E6C18C]/10 border border-[#E6C18C]/20 flex items-center justify-center text-[#E6C18C] mb-4">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="font-editorial text-xl text-white font-medium mb-2">
                  The First Qibla
                </h3>
                <p className="text-xs text-slate-300/75 leading-relaxed">
                  For approximately sixteen to seventeen months after the Hijrah, Muslims prayed facing this noble sanctuary before the divine directive to face the Kaaba.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-[#09131F]/70 border border-white/10 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-full bg-[#E6C18C]/10 border border-[#E6C18C]/20 flex items-center justify-center text-[#E6C18C] mb-4">
                  <Landmark className="w-4 h-4" />
                </div>
                <h3 className="font-editorial text-xl text-white font-medium mb-2">
                  Al-Haram al-Sharif
                </h3>
                <p className="text-xs text-slate-300/75 leading-relaxed">
                  The entire 144,000-square-meter compound—comprising the Qibli Mosque, the Dome of the Rock, prayer halls, and open courtyards—is blessed ground.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-[#09131F]/70 border border-white/10 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-full bg-[#E6C18C]/10 border border-[#E6C18C]/20 flex items-center justify-center text-[#E6C18C] mb-4">
                  <Scroll className="w-4 h-4" />
                </div>
                <h3 className="font-editorial text-xl text-white font-medium mb-2">
                  Prophetic Heritage
                </h3>
                <p className="text-xs text-slate-300/75 leading-relaxed">
                  Walk where Prophets Ibrahim, Dawood, Sulaiman, and Isa (peace be upon them) lived, prayed, and taught, experiencing a living tapestry of faith.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-[#09131F]/70 border border-white/10 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-full bg-[#E6C18C]/10 border border-[#E6C18C]/20 flex items-center justify-center text-[#E6C18C] mb-4">
                  <MapPin className="w-4 h-4" />
                </div>
                <h3 className="font-editorial text-xl text-white font-medium mb-2">
                  Jordan & Petra
                </h3>
                <p className="text-xs text-slate-300/75 leading-relaxed">
                  Connecting the historical lands of Jordan, Mount Nebo, and the ancient rose-red Nabataean marvel of Petra into a unified journey of discovery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. JOURNEY HIGHLIGHTS: JERUSALEM, JORDAN & PETRA
          ========================================================================= */}
      <section id="aqsa-highlights" className="py-24 px-6 sm:px-8 md:px-12 bg-[#040811] border-t border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <div className="max-w-2xl mb-16">
            <div className="flex items-center gap-3 text-xs font-mono tracking-[0.25em] text-[#E6C18C] mb-3">
              <span className="font-semibold">02</span>
              <span className="w-8 h-px bg-[#E6C18C]/60" />
              <span className="uppercase">Journey Highlights</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#F5F1E8] font-light leading-[1.12]">
              Jerusalem, Jordan & Ancient Petra
            </h2>
            <p className="text-xs sm:text-sm text-slate-300/80 mt-3 leading-relaxed">
              Experience the convergence of sacred Islamic history, biblical prophetic legacy, and ancient archaeological wonders across Jordan and Palestine.
            </p>
          </div>

          <div className="space-y-20 lg:space-y-28">
            {/* 3A. AL-AQSA SANCTUARY & JERUSALEM */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/10 group shadow-2xl">
                <img
                  src={colonnadeImg}
                  alt="Al-Aqsa Colonnade & Courtyard in Jerusalem"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E6C18C] block mb-1">
                    The Noble Sanctuary
                  </span>
                  <span className="font-editorial text-2xl text-white">Al-Aqsa & Jerusalem Old City</span>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center gap-2 text-xs font-mono text-[#E6C18C]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>JERUSALEM (AL-QUDS) · PALESTINE</span>
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl text-[#F5F1E8] font-light leading-snug">
                  The Noble Sanctuary of Al-Aqsa
                </h3>

                <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                  Stepping through the gates of Jerusalem’s Old City is a passage through thousands of years of human faith. Inside the sanctuary of Al-Aqsa, prayers resonate across ancient stone pavements lined with olive trees and historic colonnades.
                </p>

                <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                  Worshipers offer prayers in both the lead-domed Al-Qibli Mosque and the iconic golden Dome of the Rock. Exploring the quarters of the Old City reveals an unparalleled concentration of sacred sites and vibrant Palestinian heritage.
                </p>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Al-Qibli Mosque
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Dome of the Rock
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Historic Old City Gates
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Mount of Olives Panorama
                  </span>
                </div>
              </div>
            </div>

            {/* 3B. JORDAN & ANCIENT PETRA */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 lg:order-2 relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/10 group shadow-2xl">
                <img
                  src={petraImg}
                  alt="The Ancient Sandstone City of Petra in Jordan"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E6C18C] block mb-1">
                    UNESCO World Heritage
                  </span>
                  <span className="font-editorial text-2xl text-white">Petra & Jordan Valley</span>
                </div>
              </div>

              <div className="lg:col-span-6 lg:order-1 space-y-5">
                <div className="flex items-center gap-2 text-xs font-mono text-[#E6C18C]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>JORDAN VALLEY & PETRA · HASHEMITE KINGDOM</span>
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl text-[#F5F1E8] font-light leading-snug">
                  The Prophetic Lands of Jordan & Rose-Red Petra
                </h3>

                <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                  Jordan is a land steeped in prophetic history, home to the resting places of numerous companions and the viewpoint of Mount Nebo overlooking the Jordan Valley and Dead Sea.
                </p>

                <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                  Further south, travelers journey into the rose-red desert wonderland of Petra—the monumental capital carved into sandstone canyons by the Nabataeans over two millennia ago. Walking through the narrow, towering Siq canyon to behold the Treasury is an unforgettable highlight.
                </p>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    The Siq & Petra Treasury
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Mount Nebo Historical Site
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Jordan Valley & Dead Sea
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Sahabah Memorials & Heritage
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. REUSABLE AVAILABLE PACKAGES AREA (POLISHED EMPTY STATE)
          ========================================================================= */}
      <PackageListingSection
        destinationTitle="Al-Aqsa & Jordan"
        category="alaqsa"
        packages={packages}
        onOpenEnquiry={onOpenEnquiry}
        whatsAppMessage="Assalamualaikum, I'm interested in your Al-Aqsa journey, including Jordan and Petra. Could you share the available packages and itineraries?"
      />

      {/* =========================================================================
          5. CROSS-DESTINATION DISCOVERY GATEWAY (EXPLORE UMRAH)
          ========================================================================= */}
      <section className="py-16 px-6 sm:px-8 md:px-12 bg-[#03060E] border-t border-white/5">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 p-8 rounded-2xl bg-[#091320]/60 border border-white/10">
          <div>
            <span className="text-[11px] font-mono tracking-[0.2em] text-[#E6C18C] uppercase block mb-1">
              Explore Our Other Sacred Journey
            </span>
            <h3 className="font-editorial text-2xl text-white font-medium">
              Umrah — Makkah & Madinah
            </h3>
            <p className="text-xs text-slate-300/75 mt-1 max-w-xl">
              Experience the profound spiritual stillness of Tawaf and the gentle serenity of the Prophet’s Sanctuary in Madinah.
            </p>
          </div>

          <button
            onClick={() => onNavigate('umrah')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-[#E6C18C] text-xs font-medium tracking-wider uppercase text-white hover:text-[#E6C18C] transition-colors shrink-0 cursor-pointer"
          >
            <span>Discover Umrah</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E6C18C]" />
          </button>
        </div>
      </section>

      {/* =========================================================================
          6. SHARED SECTION 05 FOOTER & FINAL CTA
          ========================================================================= */}
      <Section05FinalCTA onOpenEnquiry={() => onOpenEnquiry('Al-Aqsa — A Journey Through History')} />
    </div>
  );
};
