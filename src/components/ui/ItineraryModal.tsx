import React from 'react';
import { JourneyPackage } from '../../types/travel';
import { X, Calendar, MapPin, CheckCircle2, ArrowRight, MessageCircle } from 'lucide-react';

interface ItineraryModalProps {
  packageData: JourneyPackage | null;
  onClose: () => void;
  onEnquire: (title: string) => void;
  onNavigateToDestination?: (route: string) => void;
}

export const ItineraryModal: React.FC<ItineraryModalProps> = ({
  packageData,
  onClose,
  onEnquire,
  onNavigateToDestination,
}) => {
  if (!packageData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#070d18] border border-amber-300/30 rounded-3xl overflow-hidden flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-64 md:h-72 w-full overflow-hidden shrink-0">
          <img
            src={packageData.image}
            alt={packageData.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070d18] via-[#070d18]/40 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white hover:text-amber-300 hover:border-amber-300 flex items-center justify-center transition-colors focus:outline-none"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6">
            <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30 text-[10px] tracking-widest uppercase font-mono">
              {packageData.tier} Edition
            </span>
            <h2 className="font-editorial text-3xl md:text-4xl text-white font-medium mt-2">
              {packageData.title}
            </h2>
            <div className="flex items-center gap-3 text-xs text-white/70 mt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                {packageData.location}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-amber-300" />
                {packageData.duration}
              </span>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-amber-300 font-mono mb-2">
              Journey Overview
            </h4>
            <p className="text-white/80 text-sm md:text-base leading-relaxed">
              {packageData.description}
            </p>
          </div>

          {/* Day-by-day Itinerary */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-amber-300 font-mono mb-4">
              Curated Daily Flow
            </h4>
            <div className="space-y-4 relative border-l border-amber-300/20 ml-3 pl-5">
              {packageData.itinerary.map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-amber-400/30 border border-amber-300 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-amber-300" />
                  </div>
                  <span className="text-[11px] font-mono tracking-wider text-amber-200/90 uppercase">
                    {item.day}
                  </span>
                  <h5 className="text-white font-medium text-sm mt-0.5">
                    {item.title}
                  </h5>
                  <p className="text-white/70 text-xs mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions */}
          <div className="bg-black/30 border border-white/10 rounded-2xl p-5">
            <h4 className="text-xs uppercase tracking-[0.2em] text-amber-300 font-mono mb-3">
              Included In This Journey
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {packageData.included.map((inc, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-white/85">
                  <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-5 sm:p-6 bg-[#040811] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 order-2 sm:order-1">
            <button
              onClick={onClose}
              className="text-xs tracking-widest text-white/60 hover:text-white uppercase transition-colors cursor-pointer"
            >
              Close
            </button>
            {onNavigateToDestination && (
              <button
                onClick={() => {
                  onClose();
                  onNavigateToDestination(packageData.category === 'umrah' ? 'umrah' : 'alaqsa');
                }}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#E6C18C] hover:text-[#F5F1E8] tracking-wider uppercase transition-colors cursor-pointer"
              >
                <span>View {packageData.title} Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 w-full sm:w-auto order-1 sm:order-2">
            <a
              href={`https://wa.me/6592702003?text=${encodeURIComponent(
                packageData.category === 'umrah'
                  ? "Assalamualaikum, I'm interested in travelling with TravelWithGlamz for Umrah. Could you share details on departure dates, itinerary, and pricing for Makkah & Madinah?"
                  : "Assalamualaikum, I'm interested in travelling with TravelWithGlamz for the Al-Aqsa journey, including Jordan and Petra. Could you share details on departure dates, itinerary, and pricing?"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${packageData.title} on WhatsApp`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/20 hover:border-[#E6C18C] bg-white/5 hover:bg-[#E6C18C]/15 text-white/90 hover:text-[#E6C18C] text-xs tracking-wider uppercase font-medium transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#E6C18C]" />
              <span>WhatsApp Concierge</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onEnquire(`${packageData.title} — ${packageData.subtitle}`);
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#E6C18C] hover:bg-[#edd8af] text-[#15191B] text-xs tracking-wider uppercase font-medium transition-all shadow-md cursor-pointer"
            >
              <span>Plan This Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
