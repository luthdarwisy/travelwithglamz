import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { CloudAtmosphere, CloudAtmosphereProps } from './CloudAtmosphere';

interface HeroCanvasProps extends Partial<CloudAtmosphereProps> {
  scrollProgress?: number;
  mousePos?: { x: number; y: number };
}

export const HeroCanvas: React.FC<HeroCanvasProps> = ({
  scrollProgress = 0,
  mousePos = { x: 0, y: 0 },
  cloudPositionOffsets,
  cloudDepth,
  cloudOpacity,
  cloudScale,
  parallaxIntensity,
}) => {
  const [hasWebGL, setHasWebGL] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // 1. Basic WebGL capability check
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch {
      setHasWebGL(false);
    }

    // 2. Reduced motion media query
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);
    const motionHandler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener('change', motionHandler);

    // 3. Touch device detection (disable mouse parallax on touch)
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(isTouch);

    // 4. Page visibility check (pause rendering when tab hidden)
    const handleVisibilityChange = () => {
      setIsVisible(document.visibilityState !== 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      motionQuery.removeEventListener('change', motionHandler);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  if (!hasWebGL || !isVisible) {
    return null;
  }

  // If touch device or reduced motion, pass zeroed mouse position
  const activeMousePos = isTouchDevice || prefersReducedMotion ? { x: 0, y: 0 } : mousePos;

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden">
      <Canvas
        dpr={[1, Math.min(window.devicePixelRatio || 1, isTouchDevice ? 1.5 : 2)]}
        camera={{ position: [0, 0, 7], fov: 48, near: 0.1, far: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: false,
        }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          <CloudAtmosphere
            scrollProgress={scrollProgress}
            mousePos={activeMousePos}
            prefersReducedMotion={prefersReducedMotion}
            cloudPositionOffsets={cloudPositionOffsets}
            cloudDepth={cloudDepth}
            cloudOpacity={cloudOpacity}
            cloudScale={cloudScale}
            parallaxIntensity={parallaxIntensity}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
