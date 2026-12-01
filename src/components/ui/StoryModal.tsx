import React, { useState, useEffect } from 'react';
import { X, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlanJourney?: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({ isOpen, onClose, onPlanJourney }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  // Gentle calming ambient generative tone for immersive feeling
  useEffect(() => {
    if (!isOpen) {
      if (audioCtx) {
        audioCtx.close().catch(() => {});
        setAudioCtx(null);
      }
      return;
    }

    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      
      // Gentle harmonic warm drone (F root, serene spiritual warmth)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(174, ctx.currentTime); // 174 Hz foundation of healing and calm
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(261.63, ctx.currentTime); // C4 fifth

      gain.gain.setValueAtTime(isMuted ? 0 : 0.05, ctx.currentTime);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();
      setAudioCtx(ctx);

      return () => {
        try {
          osc1.stop();
          osc2.stop();
          ctx.close();
        } catch {}
      };
    } catch {
      // AudioContext may be restricted by browser until user gesture
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-4xl bg-[#060b14] border border-amber-300/30 rounded-3xl overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.9)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Controls */}
        <div className="absolute top-5 right-5 z-20 flex items-center gap-2">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white hover:text-amber-300 hover:border-amber-300 flex items-center justify-center transition-colors"
            title={isMuted ? 'Unmute Atmosphere' : 'Mute Atmosphere'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
          </button>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white hover:text-amber-300 hover:border-amber-300 flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video / Visual Hero Banner */}
        <div className="relative aspect-video w-full bg-black overflow-hidden group">
          <img
            src="/src/assets/images/kaaba_cinematic_hero_1791785940929.jpg"
            alt="Cinematic Kaaba Story"
            className="w-full h-full object-cover scale-105 animate-[pulse_10s_ease-in-out_infinite]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060b14] via-black/30 to-black/40" />

          {/* Story Narrative Overlay */}
          <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase text-amber-300/90 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE ESSENCE OF TRAVELWITHGLAMZ</span>
            </div>
            <h3 className="font-editorial text-3xl md:text-5xl text-white font-light leading-tight max-w-xl">
              "We do not travel to escape life, but for life not to escape us."
            </h3>
            <p className="text-white/70 text-xs md:text-sm mt-3 max-w-lg leading-relaxed">
              From the first glimpse of the Holy Kaaba to the quiet twilight moments in the Prophet's courtyard, every pilgrim arrives with an inner story and leaves with renewed soul.
            </p>
          </div>
        </div>

        {/* Narrative Chapters & Reflections */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#040811] border-t border-white/10 text-left">
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono tracking-widest text-amber-300 uppercase">
              CHAPTER 01
            </span>
            <h5 className="text-white font-medium text-sm">The Call & The Intention</h5>
            <p className="text-white/60 text-xs leading-relaxed">
              Every sacred voyage begins long before boarding — in the quiet intention made within the heart.
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] font-mono tracking-widest text-amber-300 uppercase">
              CHAPTER 02
            </span>
            <h5 className="text-white font-medium text-sm">Concentric Harmony</h5>
            <p className="text-white/60 text-xs leading-relaxed">
              Circumambulating the Kaaba among thousands of souls, united by love, humility, and prayers.
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] font-mono tracking-widest text-amber-300 uppercase">
              CHAPTER 03
            </span>
            <h5 className="text-white font-medium text-sm">Returning Renewed</h5>
            <p className="text-white/60 text-xs leading-relaxed">
              Carry the serenity back to your home, enriched with lasting gratitude and deeper purpose.
            </p>
          </div>
        </div>

        {/* Story Modal Conversion Footer */}
        <div className="p-5 sm:p-6 bg-[#02050c] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/60 text-center sm:text-left">
            Ready to embark on your own sacred pilgrimage?
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
            {onPlanJourney && (
              <button
                onClick={() => {
                  onClose();
                  onPlanJourney();
                }}
                className="px-6 py-2.5 rounded-full bg-[#E6C18C] hover:bg-[#edd8af] text-[#15191B] font-medium text-xs tracking-wider uppercase transition-all shadow-md cursor-pointer"
              >
                Plan Your Journey
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
