import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle, MapPin, Compass, ShieldCheck, HeartHandshake, Sparkles, ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PackageListingSection } from './PackageListingSection';
import { Section05FinalCTA } from '../ui/Section05FinalCTA';
import { getPublishedPackages } from '../../services/packageService';
import { CONFIRMED_UMRAH_JUNE_2027_PACKAGE } from '../../data/defaultPackages';
import { TravelPackage } from '../../types/package';
import umrahHeroImg from '../../assets/images/umrah_card_makkah_1791790192060.jpg';
import medinaImg from '../../assets/images/destination_medina_1791785974736.jpg';
import kaabaHeroImg from '../../assets/images/kaaba_cinematic_hero_1791785940929.jpg';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface UmrahPageProps {
  onOpenEnquiry: (journeyTitle?: string) => void;
  onNavigate: (route: string) => void;
}

export const UmrahPage: React.FC<UmrahPageProps> = ({ onOpenEnquiry, onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLImageElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const [packages, setPackages] = useState<TravelPackage[]>([CONFIRMED_UMRAH_JUNE_2027_PACKAGE]);

  useEffect(() => {
    let active = true;
    getPublishedPackages('umrah')
      .then((data) => {
        if (active && data.length > 0) {
          setPackages(data);
        }
      })
      .catch((err) => console.warn('Could not load umrah packages:', err));
    return () => {
      active = false;
    };
  }, []);

  const whatsAppUmrahUrl = `https://wa.me/6592702003?text=${encodeURIComponent(
    "Assalamualaikum, I'm interested in your Umrah packages. Could you share the available departure dates, itineraries and prices?"
  )}`;

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Subtle Hero Content Fade & Parallax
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
    const el = document.getElementById('umrah-highlights');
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
            src={umrahHeroImg}
            alt="The Holy Kaaba at Masjid al-Haram, Makkah"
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
            <span>01</span>
            <span className="w-6 h-px bg-[#E6C18C]/60" />
            <span>Sacred Pilgrimage</span>
            <span className="w-6 h-px bg-[#E6C18C]/60" />
            <span>Makkah & Madinah</span>
          </div>

          {/* Elegant Headline */}
          <h1 className="font-editorial text-[clamp(2.5rem,6vw,4.75rem)] text-[#F5F1E8] font-light leading-[1.08] tracking-tight">
            A Journey of Faith.<br />
            <span className="italic font-normal text-[#E6C18C]">
              A Moment of Renewal.
            </span>
          </h1>

          {/* Introductory Editorial Copy */}
          <p className="mt-6 text-sm sm:text-base md:text-lg text-[#F5F1E8]/85 max-w-2xl font-sans leading-relaxed">
            Step away from the demands of everyday life and enter the sacred sanctuaries of Makkah and Madinah. Umrah is an intimate calling of the heart—a pilgrimage of sincere devotion, profound stillness, and spiritual rejuvenation.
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
              href={whatsAppUmrahUrl}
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
            <span>21.4225° N, 39.8262° E</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>MASJID AL-HARAM, MAKKAH</span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. THE SPIRITUAL SIGNIFICANCE OF UMRAH (EDITORIAL STORYTELLING)
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-6 sm:px-8 md:px-12 bg-[#050A14] border-t border-white/5 relative">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-mono tracking-[0.25em] text-[#E6C18C] uppercase">
                The Essence of Pilgrimage
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#F5F1E8] font-light mt-3 leading-[1.15]">
                Entering the State of Stillness
              </h2>
              <div className="w-12 h-px bg-[#E6C18C] mt-6 mb-6" />
              <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                Umrah is a personal invitation to turn inward. In the state of Ihram, worldly status dissolves as pilgrims from every corner of the earth stand together in unity and humble gratitude before their Creator.
              </p>
              <p className="mt-4 text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                With every step around the Holy Kaaba and along the course between Safa and Marwah, the noise of daily obligations softens, creating space for profound repentance, peace, and spiritual reawakening.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-7 rounded-2xl bg-[#09131F]/70 border border-white/10 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-full bg-[#E6C18C]/10 border border-[#E6C18C]/20 flex items-center justify-center text-[#E6C18C] mb-4">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="font-editorial text-xl text-white font-medium mb-2">
                  The Sacred Tawaf
                </h3>
                <p className="text-xs text-slate-300/75 leading-relaxed">
                  Seven circumambulations of devotion around the Kaaba, echoing the timeless tradition of the Prophets and the eternal submission of the soul.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-[#09131F]/70 border border-white/10 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-full bg-[#E6C18C]/10 border border-[#E6C18C]/20 flex items-center justify-center text-[#E6C18C] mb-4">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="font-editorial text-xl text-white font-medium mb-2">
                  The Walk of Sa’i
                </h3>
                <p className="text-xs text-slate-300/75 leading-relaxed">
                  Reflecting the steadfast reliance and motherly devotion of Lady Hajar between Safa and Marwah, honoring enduring perseverance.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-[#09131F]/70 border border-white/10 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-full bg-[#E6C18C]/10 border border-[#E6C18C]/20 flex items-center justify-center text-[#E6C18C] mb-4">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <h3 className="font-editorial text-xl text-white font-medium mb-2">
                  Dawn Devotions
                </h3>
                <p className="text-xs text-slate-300/75 leading-relaxed">
                  Experiencing the tranquil hours of Tahajjud in the courtyards of the Haram, where prayers are whispered under quiet night skies.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-[#09131F]/70 border border-white/10 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-full bg-[#E6C18C]/10 border border-[#E6C18C]/20 flex items-center justify-center text-[#E6C18C] mb-4">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="font-editorial text-xl text-white font-medium mb-2">
                  Personal Renewal
                </h3>
                <p className="text-xs text-slate-300/75 leading-relaxed">
                  Returning home with a lightened spirit, clarity of intention, and renewed energy for family, community, and everyday life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. JOURNEY HIGHLIGHTS: MAKKAH & MADINAH
          ========================================================================= */}
      <section id="umrah-highlights" className="py-24 px-6 sm:px-8 md:px-12 bg-[#040811] border-t border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <div className="max-w-2xl mb-16">
            <div className="flex items-center gap-3 text-xs font-mono tracking-[0.25em] text-[#E6C18C] mb-3">
              <span className="font-semibold">02</span>
              <span className="w-8 h-px bg-[#E6C18C]/60" />
              <span className="uppercase">Journey Highlights</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#F5F1E8] font-light leading-[1.12]">
              The Two Blessed Sanctuaries
            </h2>
            <p className="text-xs sm:text-sm text-slate-300/80 mt-3 leading-relaxed">
              Explore the distinct spiritual atmospheres of Makkah Al-Mukarramah and Madinah Al-Munawwarah. Each holy city holds its own timeless blessings.
            </p>
          </div>

          <div className="space-y-20 lg:space-y-28">
            {/* 3A. MAKKAH AL-MUKARRAMAH */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/10 group shadow-2xl">
                <img
                  src={kaabaHeroImg}
                  alt="Makkah Al-Mukarramah — Masjid al-Haram"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E6C18C] block mb-1">
                    The Focal Point
                  </span>
                  <span className="font-editorial text-2xl text-white">Makkah Al-Mukarramah</span>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center gap-2 text-xs font-mono text-[#E6C18C]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>MAKKAH AL-MUKARRAMAH · SAUDI ARABIA</span>
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl text-[#F5F1E8] font-light leading-snug">
                  The City of Revelation & Divine Majesty
                </h3>

                <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                  Makkah is the spiritual center of the Islamic world and the birthplace of Prophet Muhammad ﷺ. At its heart lies the Kaaba, the House of God rebuilt by Prophet Ibrahim and his son Ismail.
                </p>

                <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                  In Makkah, pilgrims immerse themselves in deep supplication, drink from the historic waters of Zamzam, and stand in awe of the spiritual gravity that has gathered millions of worshipers across centuries.
                </p>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Masjid al-Haram Courtyards
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Tawaf & Sa’i Rites
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Zamzam Wells
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Mount Nur & Cave of Hira
                  </span>
                </div>
              </div>
            </div>

            {/* 3B. MADINAH AL-MUNAWWARAH */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 lg:order-2 relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/10 group shadow-2xl">
                <img
                  src={medinaImg}
                  alt="Madinah Al-Munawwarah — Al-Masjid an-Nabawi"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E6C18C] block mb-1">
                    Sanctuary of Serenity
                  </span>
                  <span className="font-editorial text-2xl text-white">Madinah Al-Munawwarah</span>
                </div>
              </div>

              <div className="lg:col-span-6 lg:order-1 space-y-5">
                <div className="flex items-center gap-2 text-xs font-mono text-[#E6C18C]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>MADINAH AL-MUNAWWARAH · SAUDI ARABIA</span>
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl text-[#F5F1E8] font-light leading-snug">
                  The City of Peace & Prophetic Light
                </h3>

                <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                  In contrast to the intense majesty of Makkah, Madinah welcomes visitors with profound tranquility and gentle grace. As the city that welcomed the Prophet ﷺ and his companions, it remains an oasis of spiritual warmth.
                </p>

                <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                  Pilgrims visit Al-Masjid an-Nabawi to offer salawat at the Prophet’s resting place, seek prayer in Al-Rawdah al-Sharifah—described as a garden from the gardens of Paradise—and reflect at historical milestones such as Masjid Quba and Mount Uhud.
                </p>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Al-Masjid an-Nabawi
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Al-Rawdah al-Sharifah
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Masjid Quba
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6C18C]" />
                    Mount Uhud & Martyrs’ Sanctuary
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
        destinationTitle="Umrah"
        category="umrah"
        packages={packages}
        onOpenEnquiry={onOpenEnquiry}
        whatsAppMessage="Assalamualaikum, I'm interested in your Umrah packages. Could you share the available departure dates, itineraries and prices?"
      />

      {/* =========================================================================
          5. CROSS-DESTINATION DISCOVERY GATEWAY (EXPLORE AL-AQSA)
          ========================================================================= */}
      <section className="py-16 px-6 sm:px-8 md:px-12 bg-[#03060E] border-t border-white/5">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 p-8 rounded-2xl bg-[#091320]/60 border border-white/10">
          <div>
            <span className="text-[11px] font-mono tracking-[0.2em] text-[#E6C18C] uppercase block mb-1">
              Explore Our Other Sacred Journey
            </span>
            <h3 className="font-editorial text-2xl text-white font-medium">
              Al-Aqsa, Jordan & Ancient Petra
            </h3>
            <p className="text-xs text-slate-300/75 mt-1 max-w-xl">
              Walk through centuries of sacred prophetic history across Jerusalem and the timeless sandstone wonders of Jordan.
            </p>
          </div>

          <button
            onClick={() => onNavigate('alaqsa')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-[#E6C18C] text-xs font-medium tracking-wider uppercase text-white hover:text-[#E6C18C] transition-colors shrink-0 cursor-pointer"
          >
            <span>Discover Al-Aqsa</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E6C18C]" />
          </button>
        </div>
      </section>

      {/* =========================================================================
          6. SHARED SECTION 05 FOOTER & FINAL CTA
          ========================================================================= */}
      <Section05FinalCTA onOpenEnquiry={() => onOpenEnquiry('Umrah — A Journey to the Holy Cities')} />
    </div>
  );
};
