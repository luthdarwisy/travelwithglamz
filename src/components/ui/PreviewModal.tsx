import React from 'react';
import { X, MapPin, Compass, ArrowRight } from 'lucide-react';
import kaabaHeroImg from '../../assets/images/kaaba_cinematic_hero_1791785940929.jpg';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlanJourney: () => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({
  isOpen,
  onClose,
  onPlanJourney,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-[#070d18] border border-amber-300/30 rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 border border-white/20 text-white hover:text-amber-300 hover:border-amber-300 flex items-center justify-center transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative h-60 w-full overflow-hidden">
          <img
            src={kaabaHeroImg}
            alt="Makkah Sanctuary"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070d18] via-transparent to-black/30" />
          <div className="absolute bottom-4 left-6">
            <span className="text-[10px] font-mono tracking-widest text-amber-300 uppercase">
              THE MOTHER OF CITIES
            </span>
            <h3 className="font-editorial text-3xl text-white font-medium">
              Makkah Al-Mukarramah
            </h3>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-amber-200/80">
            <span className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-amber-300" />
              21.4225° N, 39.8262° E
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-300" />
              Kingdom of Saudi Arabia
            </span>
          </div>

          <p className="text-white/80 text-sm leading-relaxed">
            The Holy Kaaba stands at the epicenter of spiritual yearning for over two billion souls. TravelWithGlamz facilitates your pilgrimage with quiet elegance, booking the most prestigious panoramic suites facing the Courtyard of the Haram, private scholar companionship, and seamless transit.
          </p>

          <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-black/30 border border-white/10 text-xs">
            <div>
              <p className="text-white/40 uppercase font-mono tracking-wider text-[10px]">
                Recommended Seasons
              </p>
              <p className="text-white/90 font-medium mt-0.5">
                October through April & Ramadan
              </p>
            </div>
            <div>
              <p className="text-white/40 uppercase font-mono tracking-wider text-[10px]">
                Sanctuary Guidance
              </p>
              <p className="text-white/90 font-medium mt-0.5">
                Private Scholar & 24/7 Logistics
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={onClose}
              className="text-xs uppercase tracking-widest text-white/50 hover:text-white"
            >
              Back
            </button>
            <button
              onClick={() => {
                onClose();
                onPlanJourney();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-200 hover:bg-amber-300 text-black text-xs uppercase tracking-wider font-medium"
            >
              <span>Explore Makkah Packages</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
