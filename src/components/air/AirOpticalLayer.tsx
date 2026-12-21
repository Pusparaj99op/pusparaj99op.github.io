'use client';

import type { SkyMode } from './types';

interface AirOpticalLayerProps {
  skyMode: SkyMode;
}

const RAY_CONFIG: Record<
  SkyMode,
  { rayGradient: string; rayOpacity: number; vignette: string }
> = {
  night: {
    rayGradient:
      'conic-gradient(from 195deg at 78% -10%, transparent 0deg, rgba(140, 188, 255, 0.14) 14deg, transparent 28deg, rgba(168, 206, 255, 0.09) 42deg, transparent 58deg)',
    rayOpacity: 0.72,
    vignette: 'radial-gradient(ellipse 82% 76% at 50% 45%, transparent 48%, rgba(2, 6, 16, 0.42) 100%)',
  },
  sunrise: {
    rayGradient:
      'conic-gradient(from 155deg at 22% -8%, transparent 0deg, rgba(255, 204, 152, 0.26) 16deg, transparent 32deg, rgba(244, 174, 186, 0.16) 46deg, transparent 62deg)',
    rayOpacity: 0.85,
    vignette: 'radial-gradient(ellipse 82% 76% at 50% 45%, transparent 52%, rgba(16, 14, 30, 0.34) 100%)',
  },
  day: {
    rayGradient:
      'conic-gradient(from 185deg at 72% -12%, transparent 0deg, rgba(255, 250, 232, 0.26) 15deg, transparent 30deg, rgba(196, 232, 255, 0.16) 44deg, transparent 60deg)',
    rayOpacity: 0.82,
    vignette: 'radial-gradient(ellipse 84% 78% at 50% 45%, transparent 56%, rgba(4, 20, 48, 0.28) 100%)',
  },
  sunset: {
    rayGradient:
      'conic-gradient(from 165deg at 80% -6%, transparent 0deg, rgba(255, 166, 112, 0.28) 16deg, transparent 32deg, rgba(229, 142, 186, 0.16) 48deg, transparent 64deg)',
    rayOpacity: 0.88,
    vignette: 'radial-gradient(ellipse 82% 76% at 50% 45%, transparent 50%, rgba(14, 8, 26, 0.4) 100%)',
  },
};

/**
 * Global cinematic post-processing layer:
 * - Sky-matched volumetric light shafts / god-rays
 * - Soft anamorphic optical vignette
 * - Subtle 35mm photographic luminance grain unifying all composited layers
 */
export default function AirOpticalLayer({ skyMode }: AirOpticalLayerProps) {
  const cfg = RAY_CONFIG[skyMode];

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 40,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Volumetric atmospheric light shafts */}
      <div
        style={{
          position: 'absolute',
          inset: '-10%',
          background: cfg.rayGradient,
          opacity: cfg.rayOpacity,
          mixBlendMode: 'screen',
          filter: 'blur(22px)',
          transition: 'opacity 0.9s ease, background 0.9s ease',
        }}
      />

      {/* Optical lens vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: cfg.vignette,
          transition: 'background 0.9s ease',
        }}
      />

      {/* Subtle 35mm photographic film grain */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.036,
          mixBlendMode: 'overlay',
        }}
      >
        <filter id="air-cinema-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#air-cinema-grain)" />
      </svg>
    </div>
  );
}
