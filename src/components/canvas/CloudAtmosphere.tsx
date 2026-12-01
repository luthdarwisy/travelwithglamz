import React, { useRef, useMemo, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useFrame, useLoader } from '@react-three/fiber';
import { AtmosphericCloudShader, AtmosphericHazeShader } from './cloudShader';
import cloudPackImg from '../../assets/images/atmospheric_clouds_pack_1791785952628.jpg';
import foregroundCloudImg from '../../assets/images/foreground_golden_cloud_1791785963164.jpg';

export interface CloudAtmosphereProps {
  scrollProgress?: number;
  cloudPositionOffsets?: { x: number; y: number };
  cloudDepth?: number;
  cloudOpacity?: number;
  cloudScale?: number;
  parallaxIntensity?: number;
  mousePos?: { x: number; y: number };
  prefersReducedMotion?: boolean;
}

export const CloudAtmosphere: React.FC<CloudAtmosphereProps> = ({
  scrollProgress = 0,
  cloudPositionOffsets = { x: 0, y: 0 },
  cloudDepth = 1.0,
  cloudOpacity = 1.0,
  cloudScale = 1.0,
  parallaxIntensity = 1.0,
  mousePos = { x: 0, y: 0 },
  prefersReducedMotion = false,
}) => {
  // Viewport breakpoint state for responsive tiering
  const [deviceTier, setDeviceTier] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) setDeviceTier('mobile');
      else if (width < 1024) setDeviceTier('tablet');
      else setDeviceTier('desktop');
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Load high-resolution cloud textures once
  const [cloudPackTexture, foregroundCloudTexture] = useLoader(
    THREE.TextureLoader,
    [cloudPackImg, foregroundCloudImg]
  );

  // Reusable shared PlaneGeometry instances (prevents redundant buffer allocations)
  const sharedPlaneGeo = useMemo(() => new THREE.PlaneGeometry(1, 1, 12, 12), []);
  const sharedForegroundGeo = useMemo(() => new THREE.PlaneGeometry(1, 1, 16, 16), []);

  // Group references for independent layer control
  const layerAGroupRef = useRef<THREE.Group>(null);
  const layerBGroupRef = useRef<THREE.Group>(null);
  const layerCGroupRef = useRef<THREE.Group>(null);

  // Individual foreground cloud mesh references for outward passage
  const meshForegroundLeftRef = useRef<THREE.Mesh>(null);
  const meshForegroundRightRef = useRef<THREE.Mesh>(null);
  const meshForegroundBottomRef = useRef<THREE.Mesh>(null);
  const hazeMeshRef = useRef<THREE.Mesh>(null);

  // Damped mouse position state
  const dampedMouse = useRef({ x: 0, y: 0 });

  // Autonomous drift accumulators (independent of scroll)
  const driftRef = useRef({
    layerA: 0,
    layerB: 0,
    layerCLeft: 0,
    layerCRight: 0,
  });

  // Base shader colors matching unified color grading
  const highlightColor = useMemo(() => new THREE.Color('#f7e2b7'), []); // Warm champagne gold
  const shadowColor = useMemo(() => new THREE.Color('#101726'), []);    // Cool charcoal / indigo
  const ambientColor = useMemo(() => new THREE.Color('#060c18'), []);   // Deep midnight navy
  const lightPosition = useMemo(() => new THREE.Vector2(3.5, 4.0), []); // Upper right sunbeam coordinates

  // 1. Layer A (Distant) Shader Material Uniforms
  const layerAUniforms = useMemo(
    () => ({
      uTexture: { value: cloudPackTexture },
      uTime: { value: 0 },
      uOpacity: { value: 0.35 * cloudOpacity },
      uHighlightColor: { value: highlightColor },
      uShadowColor: { value: shadowColor },
      uAmbientColor: { value: ambientColor },
      uLightPosition: { value: lightPosition },
      uNoiseScale: { value: 2.2 },
      uAlphaCutoff: { value: 0.14 },
      uDepthFade: { value: 0.75 },
    }),
    [cloudPackTexture, cloudOpacity, highlightColor, shadowColor, ambientColor, lightPosition]
  );

  // 2. Layer B (Midground) Shader Material Uniforms
  const layerBUniforms = useMemo(
    () => ({
      uTexture: { value: foregroundCloudTexture },
      uTime: { value: 0 },
      uOpacity: { value: 0.48 * cloudOpacity },
      uHighlightColor: { value: highlightColor },
      uShadowColor: { value: shadowColor },
      uAmbientColor: { value: ambientColor },
      uLightPosition: { value: lightPosition },
      uNoiseScale: { value: 2.6 },
      uAlphaCutoff: { value: 0.11 },
      uDepthFade: { value: 0.88 },
    }),
    [foregroundCloudTexture, cloudOpacity, highlightColor, shadowColor, ambientColor, lightPosition]
  );

  // 3. Layer C (Foreground) Shader Material Uniforms
  const layerCUniforms = useMemo(
    () => ({
      uTexture: { value: foregroundCloudTexture },
      uTime: { value: 0 },
      uOpacity: { value: 0.65 * cloudOpacity },
      uHighlightColor: { value: new THREE.Color('#fedd92') },
      uShadowColor: { value: shadowColor },
      uAmbientColor: { value: ambientColor },
      uLightPosition: { value: lightPosition },
      uNoiseScale: { value: 3.0 },
      uAlphaCutoff: { value: 0.08 },
      uDepthFade: { value: 1.0 },
    }),
    [foregroundCloudTexture, cloudOpacity, shadowColor, ambientColor, lightPosition]
  );

  // 4. Subtle Atmospheric Haze Uniforms around the golden sunbeam
  const hazeUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 0.16 },
      uColor: { value: new THREE.Color('#fbe2aa') },
    }),
    []
  );

  // Update dynamic uniform opacities if prop changes
  useEffect(() => {
    layerAUniforms.uOpacity.value = 0.35 * cloudOpacity;
    layerBUniforms.uOpacity.value = 0.48 * cloudOpacity;
    layerCUniforms.uOpacity.value = 0.65 * cloudOpacity;
  }, [cloudOpacity, layerAUniforms, layerBUniforms, layerCUniforms]);

  // Clean up GPU geometries on unmount
  useEffect(() => {
    return () => {
      sharedPlaneGeo.dispose();
      sharedForegroundGeo.dispose();
    };
  }, [sharedPlaneGeo, sharedForegroundGeo]);

  // Main animation frame loop
  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const sp = prefersReducedMotion ? 0 : scrollProgress;

    // 1. Mouse Parallax Integration:
    // Retain subtle parallax, but damp it as scroll advances so forward flight takes precedence
    const scrollParallaxDamping = Math.max(0.15, 1.0 - sp * 0.85);
    const targetMouseX = prefersReducedMotion || deviceTier === 'mobile'
      ? 0
      : mousePos.x * parallaxIntensity * scrollParallaxDamping;
    const targetMouseY = prefersReducedMotion || deviceTier === 'mobile'
      ? 0
      : mousePos.y * parallaxIntensity * scrollParallaxDamping;

    dampedMouse.current.x = THREE.MathUtils.lerp(dampedMouse.current.x, targetMouseX, 0.045);
    dampedMouse.current.y = THREE.MathUtils.lerp(dampedMouse.current.y, targetMouseY, 0.045);

    const mx = dampedMouse.current.x;
    const my = dampedMouse.current.y;

    // 2. Continuous autonomous cloud drifting (separate from scroll)
    const driftSpeed = prefersReducedMotion ? 0 : 1;
    driftRef.current.layerA += delta * 0.010 * driftSpeed;
    driftRef.current.layerB += delta * 0.018 * driftSpeed;
    driftRef.current.layerCLeft += delta * 0.024 * driftSpeed;
    driftRef.current.layerCRight += delta * 0.022 * driftSpeed;

    // Update shader times for organic billow movement
    if (!prefersReducedMotion) {
      layerAUniforms.uTime.value = time;
      layerBUniforms.uTime.value = time;
      layerCUniforms.uTime.value = time;
      hazeUniforms.uTime.value = time;
    }

    // =========================================================================
    // PHASE 4 & 5 STAGE KINEMATICS:
    // =========================================================================

    // 3. Layer A (Distant Clouds):
    if (layerAGroupRef.current && deviceTier !== 'mobile') {
      const autoDriftX = Math.sin(driftRef.current.layerA * 0.5) * 0.10;
      layerAGroupRef.current.position.x = cloudPositionOffsets.x + autoDriftX + mx * 0.05;
      layerAGroupRef.current.position.y = cloudPositionOffsets.y + my * 0.03;
      layerAGroupRef.current.position.z = (-1.8 + sp * 0.40) * cloudDepth;
      layerAGroupRef.current.scale.setScalar(cloudScale * (1.0 + sp * 0.05));
    }

    // 4. Layer B (Midground Clouds):
    if (layerBGroupRef.current && deviceTier !== 'mobile') {
      const autoDriftX = Math.cos(driftRef.current.layerB * 0.6) * 0.18;
      const autoDriftY = Math.sin(driftRef.current.layerB * 0.3) * 0.05;
      layerBGroupRef.current.position.x = cloudPositionOffsets.x + autoDriftX + mx * 0.12;
      layerBGroupRef.current.position.y = cloudPositionOffsets.y + autoDriftY - sp * 0.30 + my * 0.08;
      layerBGroupRef.current.position.z = (-0.6 + sp * 0.75) * cloudDepth;
      layerBGroupRef.current.scale.setScalar(cloudScale * (1.0 + sp * 0.14));
    }

    // 5. Layer C (Foreground Volumetric Clouds):
    if (layerCGroupRef.current) {
      const autoDriftY = Math.cos(driftRef.current.layerCRight * 0.3) * 0.08;
      layerCGroupRef.current.position.z = (0.4 + sp * 1.0) * cloudDepth;
      const fgScale = 1.0 + sp * 0.35;
      layerCGroupRef.current.scale.setScalar(fgScale * cloudScale);

      // Lower-Left cluster moves outward left and down past viewport edge
      if (meshForegroundLeftRef.current) {
        const leftSpreadX = -sp * 3.5;
        const leftSpreadY = -sp * 2.3;
        meshForegroundLeftRef.current.position.x = -3.9 + leftSpreadX + mx * 0.24;
        meshForegroundLeftRef.current.position.y = -2.1 + leftSpreadY + autoDriftY + my * 0.18;
      }

      // Lower-Right cluster moves outward right and down past viewport edge
      if (meshForegroundRightRef.current) {
        const rightSpreadX = sp * 3.6;
        const rightSpreadY = -sp * 2.4;
        meshForegroundRightRef.current.position.x = 4.1 + rightSpreadX + mx * 0.24;
        meshForegroundRightRef.current.position.y = -2.3 + rightSpreadY + autoDriftY + my * 0.18;
      }

      // Center bottom cloud bridge drops down completely out of frame
      if (meshForegroundBottomRef.current) {
        meshForegroundBottomRef.current.position.y = -2.8 - sp * 3.0;
      }
    }

    // Dynamic Opacity: smooth fade without sudden popping
    const fgOpacity = Math.max(0.04, 0.65 * (1.0 - sp * 0.88)) * cloudOpacity;
    layerCUniforms.uOpacity.value = fgOpacity;

    // Atmospheric Haze Dynamics
    if (hazeMeshRef.current) {
      let currentHaze = 0.16;
      if (sp <= 0.35) {
        currentHaze = 0.16 + (sp / 0.35) * 0.07;
      } else {
        currentHaze = 0.23 - ((sp - 0.35) / 0.65) * 0.11;
      }
      hazeUniforms.uIntensity.value = currentHaze;
      hazeMeshRef.current.position.x = 1.8 + mx * 0.06;
    }
  });

  return (
    <group>
      {/* =========================================================================
          LAYER A — Distant Atmospheric Clouds (Z ≈ -1.8)
          Rendered on desktop and tablet; omitted on mobile to eliminate overdraw.
          ========================================================================= */}
      {deviceTier !== 'mobile' && (
        <group ref={layerAGroupRef} position={[0, 0, -1.8]}>
          <mesh
            geometry={sharedPlaneGeo}
            position={[-4.2, 1.4, 0]}
            scale={[7.2, 3.8, 1]}
          >
            <shaderMaterial
              vertexShader={AtmosphericCloudShader.vertexShader}
              fragmentShader={AtmosphericCloudShader.fragmentShader}
              uniforms={layerAUniforms}
              transparent={true}
              premultipliedAlpha={true}
              depthWrite={false}
              depthTest={false}
            />
          </mesh>

          <mesh
            geometry={sharedPlaneGeo}
            position={[3.8, 1.8, 0]}
            scale={[6.8, 3.6, 1]}
          >
            <shaderMaterial
              vertexShader={AtmosphericCloudShader.vertexShader}
              fragmentShader={AtmosphericCloudShader.fragmentShader}
              uniforms={layerAUniforms}
              transparent={true}
              premultipliedAlpha={true}
              depthWrite={false}
              depthTest={false}
            />
          </mesh>
        </group>
      )}

      {/* =========================================================================
          ATMOSPHERIC HAZE — Centered around the golden sunbeam (Z ≈ -1.2)
          Natural warm light scattering without harsh artificial glare.
          ========================================================================= */}
      <mesh
        ref={hazeMeshRef}
        geometry={sharedPlaneGeo}
        position={[1.8, 2.2, -1.2]}
        scale={[5.2, 5.2, 1]}
      >
        <shaderMaterial
          vertexShader={AtmosphericHazeShader.vertexShader}
          fragmentShader={AtmosphericHazeShader.fragmentShader}
          uniforms={hazeUniforms}
          transparent={true}
          premultipliedAlpha={true}
          depthWrite={false}
          depthTest={false}
        />
      </mesh>

      {/* =========================================================================
          LAYER B — Midground Clouds (Z ≈ -0.6)
          Rendered on desktop and tablet; omitted on mobile.
          ========================================================================= */}
      {deviceTier !== 'mobile' && (
        <group ref={layerBGroupRef} position={[0, 0, -0.6]}>
          <mesh
            geometry={sharedPlaneGeo}
            position={[-3.2, -0.6, 0]}
            scale={[7.8, 4.2, 1]}
          >
            <shaderMaterial
              vertexShader={AtmosphericCloudShader.vertexShader}
              fragmentShader={AtmosphericCloudShader.fragmentShader}
              uniforms={layerBUniforms}
              transparent={true}
              premultipliedAlpha={true}
              depthWrite={false}
              depthTest={false}
            />
          </mesh>

          <mesh
            geometry={sharedPlaneGeo}
            position={[3.4, -0.4, 0]}
            scale={[8.2, 4.4, 1]}
          >
            <shaderMaterial
              vertexShader={AtmosphericCloudShader.vertexShader}
              fragmentShader={AtmosphericCloudShader.fragmentShader}
              uniforms={layerBUniforms}
              transparent={true}
              premultipliedAlpha={true}
              depthWrite={false}
              depthTest={false}
            />
          </mesh>
        </group>
      )}

      {/* =========================================================================
          LAYER C — Foreground Volumetric Clouds (Z ≈ 0.4 to 1.4)
          Large, realistic soft-edged cloud formations framing the bottom & sides.
          Rendered on all tiers with premultiplied alpha for edge perfection.
          ========================================================================= */}
      <group ref={layerCGroupRef} position={[0, 0, 0.4]}>
        {/* Lower-Left Cluster */}
        <mesh
          ref={meshForegroundLeftRef}
          geometry={sharedForegroundGeo}
          position={[-3.9, -2.1, 0]}
          scale={[8.8, 4.8, 1]}
        >
          <shaderMaterial
            vertexShader={AtmosphericCloudShader.vertexShader}
            fragmentShader={AtmosphericCloudShader.fragmentShader}
            uniforms={layerCUniforms}
            transparent={true}
            premultipliedAlpha={true}
            depthWrite={false}
            depthTest={false}
          />
        </mesh>

        {/* Lower-Right Cluster */}
        <mesh
          ref={meshForegroundRightRef}
          geometry={sharedForegroundGeo}
          position={[4.1, -2.3, 0]}
          scale={[9.2, 5.0, 1]}
        >
          <shaderMaterial
            vertexShader={AtmosphericCloudShader.vertexShader}
            fragmentShader={AtmosphericCloudShader.fragmentShader}
            uniforms={layerCUniforms}
            transparent={true}
            premultipliedAlpha={true}
            depthWrite={false}
            depthTest={false}
          />
        </mesh>

        {/* Center Bottom Bridge (Desktop only) */}
        {deviceTier === 'desktop' && (
          <mesh
            ref={meshForegroundBottomRef}
            geometry={sharedPlaneGeo}
            position={[0.2, -2.8, 0.1]}
            scale={[7.5, 3.4, 1]}
          >
            <shaderMaterial
              vertexShader={AtmosphericCloudShader.vertexShader}
              fragmentShader={AtmosphericCloudShader.fragmentShader}
              uniforms={layerCUniforms}
              transparent={true}
              premultipliedAlpha={true}
              depthWrite={false}
              depthTest={false}
            />
          </mesh>
        )}
      </group>
    </group>
  );
};
