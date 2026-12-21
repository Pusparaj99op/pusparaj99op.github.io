'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { SkyMode } from './types';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AirHorizonTransitionProps {
  skyMode: SkyMode;
}

const RIM_GLOW: Record<SkyMode, string> = {
  day: 'rgba(205, 236, 255, 0.4)',
  sunrise: 'rgba(255, 200, 152, 0.45)',
  sunset: 'rgba(240, 146, 108, 0.42)',
  night: 'rgba(92, 150, 224, 0.22)',
};

/**
 * Hyper-realistic photorealistic alpine meadow & mountain horizon
 * feathered seamlessly into the live sky above and into the macro dark-soil footer below.
 */
export default function AirHorizonTransition({ skyMode }: AirHorizonTransitionProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const photo = photoRef.current;
    if (!wrap || !photo) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          photo,
          { yPercent: -8, scale: 1.1 },
          {
            yPercent: 4,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 1.0,
            },
          },
        );
      }, wrap);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(300px, 36vw, 520px)',
        overflow: 'hidden',
        lineHeight: 0,
        marginBottom: -2,
      }}
    >
      {/* Atmospheric horizon glow harmonizing sky into mountain haze */}
      <div
        style={{
          position: 'absolute',
          inset: '8% -10% 35% -10%',
          background: `radial-gradient(ellipse 72% 48% at 50% 48%, ${RIM_GLOW[skyMode]}, transparent 75%)`,
          filter: 'blur(32px)',
          pointerEvents: 'none',
          zIndex: 1,
          transition: 'background 0.9s ease',
        }}
      />

      {/* Real hyper-realistic alpine meadow landscape plate */}
      <img
        ref={photoRef}
        src="/images/photo/earth-meadow-horizon.webp"
        alt=""
        loading="lazy"
        decoding="async"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 72%',
          display: 'block',
          filter: 'var(--lut-landscape)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 16%, black 34%, black 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 16%, black 34%, black 100%)',
          transition: 'filter 0.9s ease',
          willChange: 'transform',
        }}
      />

      {/* Organic grass-roots-to-damp-topsoil vignette bridging seamlessly into the macro soil footer */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '30%',
          zIndex: 3,
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(30, 22, 16, 0.58) 54%, #1e1611 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
