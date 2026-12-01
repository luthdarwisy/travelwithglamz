import React, { useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Sparkles, Building2 } from 'lucide-react';
import exhibitionBgImg from '../../assets/images/exhibition_hall_bg_1791773993747.jpg';

interface ShowreelModalProps {
  onClose: () => void;
}

export const ShowreelModal: React.FC<ShowreelModalProps> = ({ onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md select-none modal-content">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-slate-950/60">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
            <span className="font-editorial text-lg font-bold text-white tracking-wide">
              MegaXpress 30th Anniversary Showreel
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video Canvas / Simulator */}
        <div className="relative aspect-video bg-black overflow-hidden group">
          <img
            src={exhibitionBgImg}
            alt="MegaXpress Exhibition Showreel"
            className={`w-full h-full object-cover transition-transform duration-1000 ${
              isPlaying ? 'scale-105 filter brightness-105' : 'scale-100 filter brightness-75'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40" />

          {/* Central Overlay HUD */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="w-16 h-16 rounded-full bg-amber-400/90 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-400/30 cursor-pointer hover:scale-110 transition-transform mb-3"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1 fill-slate-950" />}
            </div>
            <span className="font-editorial text-2xl md:text-3xl font-bold text-white drop-shadow">
              30 Years of Uniting Communities
            </span>
            <p className="text-xs text-amber-300/90 mt-1 max-w-md font-light">
              Over 500 marquee exhibitions hosted at Singapore EXPO, Suntec Convention, and regional arenas.
            </p>
          </div>

          {/* Player Controls Bar */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-300 bg-slate-950/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
            <div className="flex items-center gap-3">
              <button onClick={() => setIsPlaying(!isPlaying)} className="hover:text-white cursor-pointer">
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button onClick={() => setIsMuted(!isMuted)} className="hover:text-white cursor-pointer">
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <span className="text-[11px] font-mono text-slate-400">01:45 / 03:20</span>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>4K Ultra HD Showreel</span>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="p-4 bg-slate-950 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-amber-400" />
            <span>Official Venue Partner: Singapore EXPO & MAX Atria</span>
          </div>
          <button
            onClick={onClose}
            className="text-amber-400 hover:text-amber-300 font-medium cursor-pointer"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};
