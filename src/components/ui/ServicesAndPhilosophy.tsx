import React from 'react';
import { ShieldCheck, Sparkles, Compass, Clock, Plane, HeartHandshake, ArrowRight } from 'lucide-react';
import officialLogo from '../../assets/images/travelwithglamz_official_logo.png';

interface ServicesAndPhilosophyProps {
  onOpenEnquiry: () => void;
}

export const ServicesAndPhilosophy: React.FC<ServicesAndPhilosophyProps> = ({ onOpenEnquiry }) => {
  const pillars = [
    {
      icon: <Sparkles className="w-5 h-5 text-amber-300" />,
      title: 'Spiritual Mentorship',
      desc: 'Accompanied by revered Islamic teachers who illuminate the historical and spiritual essence of every sacred site.',
    },
    {
      icon: <Plane className="w-5 h-5 text-amber-300" />,
      title: 'Seamless First-Class Logistics',
      desc: 'Direct Haramain high-speed rail, private chauffeur transfers, and fast-track terminal assistance at King Abdulaziz airport.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-amber-300" />,
      title: 'Haram Facing Sanctuaries',
      desc: 'Guaranteed unobstructed views of the Holy Kaaba and Prophet’s courtyard from the world’s most prestigious luxury suites.',
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-amber-300" />,
      title: '24/7 Dedicated Concierge',
      desc: 'Round-the-clock multilingual assistance in Makkah, Madinah, and Riyadh to attend to any personal requirement.',
    },
  ];

  return (
    <section id="services-section" className="relative z-20 bg-[#02050c] text-white py-24 md:py-36 px-6 md:px-12 lg:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-28">
        {/* Services Pillars */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono tracking-[0.25em] text-amber-300 uppercase">
              DISTINCTIVE STANDARDS
            </span>
            <h2 className="font-editorial text-4xl md:text-5xl text-white font-light mt-3">
              Crafted for Devotion and Comfort
            </h2>
            <p className="text-white/60 text-sm md:text-base mt-4 leading-relaxed">
              We curate every journey so you can detach from earthly friction and immerse in spiritual stillness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, i) => (
              <div
                key={i}
                className="p-7 rounded-2xl bg-[#070e1b]/60 border border-white/10 hover:border-amber-300/30 transition-all duration-300 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-300/20 flex items-center justify-center">
                  {pillar.icon}
                </div>
                <h3 className="text-base font-medium text-white pt-2">
                  {pillar.title}
                </h3>
                <p className="text-xs text-white/65 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Big Editorial Quote */}
        <div className="text-center max-w-3xl mx-auto py-12 px-6 rounded-3xl bg-radial from-amber-500/10 via-transparent to-transparent">
          <p className="font-editorial text-3xl sm:text-4xl md:text-5xl text-amber-100 font-light italic leading-snug">
            "To stand before the House of God is to experience the stillness at the center of the universe."
          </p>
          <div className="w-12 h-px bg-amber-300/40 mx-auto my-6" />
          <p className="text-xs tracking-[0.25em] text-white/50 uppercase font-mono">
            TravelWithGlamz Pilgrimage Reflections
          </p>
        </div>

        {/* CTA Banner */}
        <div className="relative rounded-3xl bg-[#081020] border border-amber-300/30 p-8 md:p-14 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <span className="text-xs font-mono tracking-widest text-amber-300 uppercase">
              BEGIN YOUR PILGRIMAGE
            </span>
            <h3 className="font-editorial text-3xl md:text-4xl text-white font-medium">
              Ready to embark on a journey of a lifetime?
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Speak with our senior journey consultants. We tailor bespoke itineraries for families, couples, and discerning private groups.
            </p>
          </div>

          <button
            onClick={onOpenEnquiry}
            className="shrink-0 px-8 py-4 rounded-full bg-[#ebd5ad] hover:bg-[#f3e3c2] text-[#16120b] font-medium text-xs tracking-widest uppercase transition-all shadow-[0_4px_30px_rgba(235,213,173,0.3)] flex items-center gap-2 group"
          >
            <span>Plan Your Journey</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Editorial Footer */}
        <footer className="pt-12 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="space-y-4 md:col-span-2">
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
              <p className="text-xs text-white/60 max-w-sm leading-relaxed">
                A sanctuary-focused luxury travel collective dedicated to purposeful pilgrimages and sacred cultural discoveries.
              </p>
              <p className="text-[11px] font-mono text-amber-300/80">
                Official domain: travelwithglamz.com
              </p>
            </div>

            <div className="space-y-2 text-xs text-white/70">
              <p className="text-white font-medium uppercase tracking-wider text-[11px] font-mono mb-2">
                Sanctuary Portals
              </p>
              <p>Makkah Al-Mukarramah</p>
              <p>Madinah Al-Munawwarah</p>
              <p>Hegra & Al-Ula Oasis</p>
              <p>Historic Cairo & Istanbul</p>
            </div>

            <div className="space-y-2 text-xs text-white/70">
              <p className="text-white font-medium uppercase tracking-wider text-[11px] font-mono mb-2">
                Concierge Contact
              </p>
              <p>Singapore Headquarters</p>
              <p>
                <a
                  href="mailto:admin@travelwithglamz.com"
                  className="hover:text-amber-200 transition-colors"
                >
                  admin@travelwithglamz.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+6592702003"
                  className="hover:text-amber-200 transition-colors"
                >
                  +65 9270 2003
                </a>
              </p>
              <p className="text-white/40 pt-1">Ground Teams in KSA & Jordan</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 border-t border-white/5 pt-6 gap-3">
            <p>© 2026 TravelWithGlamz. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <span>Privacy Policy</span>
              <span>Terms of Pilgrimage</span>
              <span>Accreditation Details</span>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};
