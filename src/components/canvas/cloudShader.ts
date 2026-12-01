import * as THREE from 'three';

// Cinematic Atmospheric Cloud Shader (Phase 5 Production Refinement)
// Highlights:
// 1. Premultiplied alpha handling to eliminate dark fringes & halos
// 2. Dual-axis boundary feathering guaranteeing zero rectangular plane clipping
// 3. Low-frequency density modulation for organic, non-repeating cloud shapes
// 4. Photorealistic directional lighting model matching the Kaaba golden hour
// 5. Extremely lightweight, no raymarching, 100% mobile-safe
export const AtmosphericCloudShader = {
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vWorldPosition;

    void main() {
      vUv = uv;
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      vWorldPosition = worldPos.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `,
  fragmentShader: `
    uniform sampler2D uTexture;
    uniform float uTime;
    uniform float uOpacity;
    uniform vec3 uHighlightColor; // Warm champagne gold (#f7e2b7)
    uniform vec3 uShadowColor;    // Cool charcoal / indigo (#101726)
    uniform vec3 uAmbientColor;   // Deep midnight navy (#060c18)
    uniform vec2 uLightPosition;  // Light direction (upper right sunbeam)
    uniform float uNoiseScale;
    uniform float uAlphaCutoff;
    uniform float uDepthFade;

    varying vec2 vUv;
    varying vec3 vWorldPosition;

    // Fast 2D pseudo-noise for organic billow movement & density variation
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    void main() {
      // 1. Very gentle organic billow drift across texture UVs
      vec2 uvShift = vUv;
      float billowNoise = noise(vUv * uNoiseScale + vec2(uTime * 0.014, uTime * 0.007)) * 0.024;
      uvShift += vec2(billowNoise, -billowNoise * 0.65);

      vec4 tex = texture2D(uTexture, uvShift);

      // Luminance calculation
      float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));

      // 2. Dual-axis boundary feathering to eliminate any rectangular edge artifacts
      vec2 edgeDist = abs(vUv - vec2(0.5)) * 2.0;
      float borderFadeX = 1.0 - smoothstep(0.45, 0.98, edgeDist.x);
      float borderFadeY = 1.0 - smoothstep(0.42, 0.96, edgeDist.y);
      float borderFade = borderFadeX * borderFadeY;

      // Elliptical center falloff
      vec2 centerOffset = (vUv - vec2(0.5)) * vec2(1.0, 1.15);
      float centerMask = smoothstep(0.48, 0.18, length(centerOffset));

      // Low-frequency density modulation to break up repetitive textures
      float densityNoise = mix(0.88, 1.12, noise(vUv * 1.8 + vec2(42.1, 87.4)));

      // 3. Smooth luminance-to-alpha thresholding with feathered edges
      float rawAlpha = smoothstep(uAlphaCutoff, 0.72, lum);
      float alpha = rawAlpha * borderFade * centerMask * densityNoise * uOpacity * uDepthFade;

      if (alpha < 0.003) {
        discard;
      }

      // 4. Directional light model: sunlight originates from the upper-right sunbeam
      vec2 lightVec = normalize(uLightPosition - vWorldPosition.xy);
      float lightFacing = dot(normalize(vUv - vec2(0.5)), lightVec) * 0.5 + 0.5;

      // Color blending: warm golden highlights facing sunlight, cool charcoal shadows away
      vec3 cloudLit = mix(uShadowColor, uHighlightColor, lightFacing);
      vec3 finalColor = mix(uAmbientColor, cloudLit, pow(lum, 1.3));

      // Soft champagne golden rim on the brightest edges
      finalColor += uHighlightColor * pow(lum, 2.0) * 0.40;

      // 5. Premultiplied alpha output to prevent dark halos / black fringe artifacts
      gl_FragColor = vec4(finalColor * alpha, alpha);
    }
  `,
};

// Natural atmospheric haze shader (subtle warm light scattering around the sunbeam)
export const AtmosphericHazeShader = {
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform float uIntensity;
    uniform vec3 uColor;
    varying vec2 vUv;

    void main() {
      // Soft radial falloff with gentle atmospheric shimmer
      float d = length((vUv - vec2(0.5)) * vec2(1.0, 1.3));
      float mask = smoothstep(0.5, 0.05, d);
      float shimmer = sin(uTime * 0.7) * 0.04 + 0.96;
      float alpha = mask * uIntensity * shimmer;

      if (alpha < 0.002) {
        discard;
      }

      // Premultiplied alpha
      gl_FragColor = vec4(uColor * alpha, alpha);
    }
  `,
};
