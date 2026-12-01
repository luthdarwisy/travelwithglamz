import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRouter } from './utils/router';
import { HeaderNav } from './components/ui/HeaderNav';
import { HeroSection } from './components/ui/HeroSection';
import { Section02Purpose } from './components/ui/Section02Purpose';
import { Section03SacredJourneys } from './components/ui/Section03SacredJourneys';
import { SectionFeaturedDeparture } from './components/ui/SectionFeaturedDeparture';
import { Section04History } from './components/ui/Section04History';
import { Section05FinalCTA } from './components/ui/Section05FinalCTA';
import { UmrahPage } from './components/destination/UmrahPage';
import { AlAqsaPage } from './components/destination/AlAqsaPage';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ItineraryModal } from './components/ui/ItineraryModal';
import { EnquiryModal } from './components/ui/EnquiryModal';
import { StoryModal } from './components/ui/StoryModal';
import { MenuModal } from './components/ui/MenuModal';
import { PreviewModal } from './components/ui/PreviewModal';
import { PhilosophyModal } from './components/ui/PhilosophyModal';
import { JourneyPackage } from './types/travel';

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const { route, navigate } = useRouter();

  // Pinned hero scroll progress (0 to 1) for homepage
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('sacred');
  const [activeNavSection, setActiveNavSection] = useState('home');

  // Modals state
  const [selectedPackage, setSelectedPackage] = useState<JourneyPackage | null>(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [enquiryJourneyTitle, setEnquiryJourneyTitle] = useState<string | undefined>(undefined);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isPhilosophyOpen, setIsPhilosophyOpen] = useState(false);

  // Hero pin trigger and spacer references (homepage only)
  const heroPinSpacerRef = useRef<HTMLDivElement>(null);
  const heroWrapperRef = useRef<HTMLDivElement>(null);

  // Sync active nav section with current route
  useEffect(() => {
    if (route === 'umrah') {
      setActiveNavSection('umrah');
    } else if (route === 'alaqsa') {
      setActiveNavSection('aqsa');
    } else {
      setActiveNavSection('home');
    }
  }, [route]);

  // Window scroll listener for header backdrop on destination pages
  useEffect(() => {
    if (route === 'home') return;

    const handleScroll = () => {
      setIsHeaderScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [route]);

  // Mouse move listener for subtle parallax (desktop only, homepage)
  useEffect(() => {
    if (route !== 'home') return;
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x: nx, y: ny });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [route]);

  // =========================================================================
  // GSAP SCROLLTRIGGER PINNED CINEMATIC SEQUENCE (HOMEPAGE)
  // Preserves existing Kaaba hero shaders, cloud passage & transitions
  // =========================================================================
  useEffect(() => {
    if (route !== 'home') {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.pin) {
          st.kill(true);
        }
      });
      return;
    }

    const element = heroWrapperRef.current;
    if (!element) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setScrollProgress(0);
      return;
    }

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      // Coordinated pinned hero scroll timeline with explicit pinSpacer to prevent DOM reparenting conflicts
      ScrollTrigger.create({
        trigger: element,
        start: 'top top',
        end: isMobile ? '+=120%' : '+=200%',
        pin: true,
        pinSpacer: heroPinSpacerRef.current || undefined,
        scrub: 1.2,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          setIsHeaderScrolled(self.progress > 0.4 || window.scrollY > 200);
        },
      });

      // Global scroll indicator for header background
      ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        onToggle: (self) => {
          if (self.isActive) setIsHeaderScrolled(true);
        },
      });

      // Dynamic Section Active Tracking for Header & Navigation
      const sections = [
        { id: 'purpose-section', key: 'about' },
        { id: 'sacred-journeys-section', key: 'umrah' },
        { id: 'history-section', key: 'aqsa' },
        { id: 'cta-section', key: 'contact' },
      ];

      sections.forEach(({ id, key }) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          onEnter: () => setActiveNavSection(key),
          onEnterBack: () => setActiveNavSection(key),
        });
      });

      ScrollTrigger.create({
        start: 'top top',
        end: '250px top',
        onEnterBack: () => setActiveNavSection('home'),
      });
    }, element);

    // Refresh layout measurements
    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [route]);

  // Unified navigation handler
  const handleNavigate = useCallback(
    (target: string) => {
      // Synchronously revert any active ScrollTrigger pins before navigating
      ScrollTrigger.getAll().forEach((st) => {
        if (st.pin) {
          st.kill(true);
        }
      });

      if (target === 'home') {
        if (route !== 'home') {
          navigate('/');
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (target === 'umrah') {
        if (route !== 'umrah') {
          navigate('/umrah');
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (target === 'aqsa' || target === 'alaqsa') {
        if (route !== 'alaqsa') {
          navigate('/al-aqsa');
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (target === 'about') {
        if (route !== 'home') {
          navigate('/');
          setTimeout(() => {
            const el = document.getElementById('purpose-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 120);
        } else {
          const el = document.getElementById('purpose-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (target === 'contact') {
        const el = document.getElementById('cta-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (target === 'admin' || target === 'staff') {
        navigate('/admin');
      }
    },
    [route, navigate]
  );

  const handleOpenEnquiry = useCallback((prefilledTitle?: string) => {
    setEnquiryJourneyTitle(prefilledTitle);
    setIsEnquiryOpen(true);
  }, []);

  if (route === 'admin') {
    return <AdminDashboard onNavigateHome={() => handleNavigate('home')} />;
  }

  return (
    <div className="relative min-h-screen bg-[#040811] text-slate-100 selection:bg-[#E6C18C]/30 selection:text-[#E6C18C] overflow-x-hidden">
      {/* 1. Header Navigation (Shared across all pages) */}
      <HeaderNav
        activeSection={activeNavSection}
        onNavigate={handleNavigate}
        onOpenEnquiry={() => handleOpenEnquiry()}
        onOpenMenu={() => setIsMenuOpen(true)}
        isScrolled={isHeaderScrolled}
      />

      {/* 2. Route View Rendering */}
      <main className="w-full">
        {/* HOMEPAGE VIEW (Preserved exactly as approved, kept mounted to prevent DOM recreation conflicts) */}
        <div className={route === 'home' ? 'block' : 'hidden'} aria-hidden={route !== 'home'}>
          {/* 2A. Pinned Cinematic Hero Section with Three.js shaders & clouds */}
          <div ref={heroPinSpacerRef} className="relative w-full">
            <div ref={heroWrapperRef} className="relative w-full h-[100svh] overflow-hidden">
              <HeroSection
                scrollProgress={scrollProgress}
                mousePos={mousePos}
                onExploreJourneys={() => handleNavigate('umrah')}
                onWatchStory={() => setIsStoryOpen(true)}
                onSelectCategory={setActiveCategory}
                activeCategory={activeCategory}
                onOpenPreview={() => setIsPreviewOpen(true)}
              />
            </div>
          </div>

          {/* 2B. Section 02: Every Journey Begins With Purpose (Jordan Desert Landscape) */}
          <Section02Purpose onOpenPhilosophy={() => setIsPhilosophyOpen(true)} />

          {/* 2C. Section 03: Two Sacred Journeys (Umrah & Al-Aqsa Destination Cards) */}
          <Section03SacredJourneys
            onSelectPackage={(pkg) => setSelectedPackage(pkg)}
            onNavigateDestination={(dest) => handleNavigate(dest)}
          />

          {/* 2C-bis. Featured Confirmed Departure (12D Umrah 3–14 Jun 2027) */}
          <SectionFeaturedDeparture onNavigateUmrah={() => handleNavigate('umrah')} />

          {/* 2D. Section 04: From Ancient Lands to Timeless Faith (Jordan, Petra, Al-Aqsa Panels) */}
          <Section04History onSelectPackage={(pkg) => setSelectedPackage(pkg)} />

          {/* 2E. Section 05: Your Next Journey Starts Here (Sunset Mountains CTA & Footer) */}
          <Section05FinalCTA onOpenEnquiry={() => handleOpenEnquiry()} />
        </div>

        {/* 2F. DEDICATED DESTINATION PAGES */}
        {route === 'umrah' && (
          <UmrahPage
            onOpenEnquiry={(title) => handleOpenEnquiry(title || 'Umrah — A Journey to the Holy Cities')}
            onNavigate={(dest) => handleNavigate(dest)}
          />
        )}

        {route === 'alaqsa' && (
          <AlAqsaPage
            onOpenEnquiry={(title) => handleOpenEnquiry(title || 'Al-Aqsa — A Journey Through History')}
            onNavigate={(dest) => handleNavigate(dest)}
          />
        )}
      </main>

      {/* 3. Interactive Modals (Shared across all pages) */}
      <ItineraryModal
        packageData={selectedPackage}
        onClose={() => setSelectedPackage(null)}
        onEnquire={(title) => handleOpenEnquiry(title)}
        onNavigateToDestination={(dest) => handleNavigate(dest)}
      />

      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        initialJourneyTitle={enquiryJourneyTitle}
      />

      <PhilosophyModal
        isOpen={isPhilosophyOpen}
        onClose={() => setIsPhilosophyOpen(false)}
        onPlanJourney={() => handleOpenEnquiry('Umrah — A Journey to the Holy Cities')}
      />

      <StoryModal
        isOpen={isStoryOpen}
        onClose={() => setIsStoryOpen(false)}
        onPlanJourney={() => handleOpenEnquiry('Umrah — A Journey to the Holy Cities')}
      />

      <MenuModal
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleNavigate}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      <PreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onPlanJourney={() => handleOpenEnquiry('Umrah — A Journey to the Holy Cities')}
      />
    </div>
  );
}
