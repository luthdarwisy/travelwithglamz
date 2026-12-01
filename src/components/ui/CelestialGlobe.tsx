import React, { useState } from 'react';
import { SACRED_BEACONS } from '../../data/journeys';

interface CelestialGlobeProps {
  onSelectBeacon?: (name: string) => void;
}

export const CelestialGlobe: React.FC<CelestialGlobeProps> = ({ onSelectBeacon }) => {
  const [activeBeaconIndex, setActiveBeaconIndex] = useState(0);
  const activeBeacon = SACRED_BEACONS[activeBeaconIndex];

  return (
    <div className="flex items-center gap-4 text-xs select-none">
      {/* Interactive Wireframe Globe */}
      <div
        className="relative w-16 h-16 rounded-full border border-amber-300/30 bg-black/30 backdrop-blur-sm flex items-center justify-center cursor-pointer group hover:border-amber-300/60 transition-colors"
        onClick={() => {
          const next = (activeBeaconIndex + 1) % SACRED_BEACONS.length;
          setActiveBeaconIndex(next);
          onSelectBeacon?.(SACRED_BEACONS[next].name);
        }}
        title="Click to cycle sacred coordinates"
      >
        {/* Subtle latitude / longitude rings */}
        <div className="absolute inset-1 rounded-full border border-amber-200/15" />
        <div className="absolute inset-2.5 rounded-full border border-amber-200/10" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-amber-200/20 -translate-y-1/2" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-amber-200/20 -translate-x-1/2" />
        
        {/* Orbit ellipse */}
        <div className="absolute inset-1 rounded-full border border-dashed border-amber-300/20 rotate-45 animate-[spin_24s_linear_infinite]" />

        {/* Pulsing coordinate beacon (Mecca focal point) */}
        <div className="absolute top-[42%] left-[54%] -translate-x-1/2 -translate-y-1/2">
          <div className="relative flex items-center justify-center">
            <span className="absolute w-3.5 h-3.5 rounded-full bg-amber-400/30 animate-ping" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_#ffd176]" />
          </div>
        </div>

        {/* Minimal compass ticks */}
        <span className="absolute top-0.5 text-[8px] text-amber-200/40 font-mono">N</span>
      </div>

      {/* Coordinate details */}
      <div className="space-y-0.5">
        <div className="flex items-center gap-1.5 text-[10px] tracking-widest text-amber-300/80 uppercase font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span>{activeBeacon.coordinates}</span>
        </div>
        <p className="text-[11px] text-white/90 font-medium tracking-wide">
          {activeBeacon.name}
        </p>
      </div>
    </div>
  );
};
