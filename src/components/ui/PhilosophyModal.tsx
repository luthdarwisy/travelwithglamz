import React from 'react';
import { X, Sparkles, Compass, ShieldCheck, Heart } from 'lucide-react';

interface PhilosophyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlanJourney: () => void;
}

export const PhilosophyModal: React.FC<PhilosophyModalProps> = ({
  isOpen,
  onClose,
  onPlanJourney,
}) => {
  if (!isOpen) return null;

  const pillars = [
    {
      icon: <Sparkles className="w-5 h-5 text-[#E6C18C]" />,
      title: 'Spiritual Sincerity (Niyyah)',
      description:
        'A sacred journey is not a sightseeing holiday — it is an interior return to peace, repentance, and renewal. We protect your contemplation by removing all friction from logistics.',
    },
    {
      icon: <Compass className="w-5 h-5 text-[#E6C18C]" />,
      title: 'Living History & Scholarship',
      description:
        'Our pilgrimages are accompanied by distinguished spiritual teachers and historians who illuminate the Seerah, prophetic traditions, and sacred milestones in Makkah, Madinah, Jordan, and Al-Aqsa.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#E6C18C]" />,
      title: 'Dignified Hospitality',
      description:
        'Sanctuary suites facing the Holy Haram, private first-class rail transits, VIP border coordination, and dedicated 24/7 ground concierges in Saudi Arabia and Jordan.',
    },
    {
      icon: <Heart className="w-5 h-5 text-[#E6C18C]" />,
      title: 'A Deeper Connection Within',
      description:
        'Every detail is tailored to facilitate presence of heart, creating memories of devotion that remain long after returning home.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-[#09131C] border border-[#E6C18C]/30 rounded-3xl p-6 sm:p-8 md:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-[#E6C18C] hover:border-[#E6C18C]/40 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#E6C18C] mb-2">
              <span className="font-semibold">02</span>
              <span>·</span>
              <span>Our Guiding Philosophy</span>
            </div>
            <h3 className="font-editorial text-3xl sm:text-4xl text-[#F5F1E8] font-light leading-tight">
              Every Journey Begins With{' '}
              <span className="italic font-normal text-[#E6C18C]">
                Purpose.
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-[#F5F1E8]/75 mt-3 leading-relaxed">
              We believe a pilgrimage is one of the most consequential chapters in a believer’s life.
              Our mission is to craft journeys worthy of that sanctity.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-black/30 border border-white/10 space-y-2 hover:border-[#E6C18C]/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#E6C18C]/10 flex items-center justify-center">
                    {pillar.icon}
                  </div>
                  <h4 className="text-sm font-medium text-[#F5F1E8]">
                    {pillar.title}
                  </h4>
                </div>
                <p className="text-xs text-[#F5F1E8]/65 leading-relaxed pl-11">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <button
              onClick={onClose}
              className="text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onPlanJourney();
              }}
              className="px-6 py-3 rounded-full bg-[#E6C18C] hover:bg-[#edd8af] text-[#15191B] font-medium text-xs tracking-wider uppercase transition-all shadow-md cursor-pointer"
            >
              Plan Your Journey
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
