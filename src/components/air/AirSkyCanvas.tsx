'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKY_PALETTES, type SkyMode } from './types';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AirSkyCanvasProps {
  skyMode: SkyMode;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  age: number;
  life: number;
}

const STAR_COLORS = ['#ffffff', '#ffffff', '#dbeafe', '#e0f2fe', '#fef3c7'];

interface CloudLayerSpec {
  id: string;
  src: string;
  topPercent: number;
  side: 'left' | 'right';
  offsetX: string;
  width: string;
  depth: 'far' | 'mid' | 'near';
  flipX?: boolean;
  driftX: number;
  driftDuration: number;
  parallaxY: number;
}

const CLOUD_LAYERS: CloudLayerSpec[] = [
  {
    id: 'hero-left',
    src: '/images/clouds/cloud-cluster.webp',
    topPercent: 4,
    side: 'left',
    offsetX: '-12%',
    width: 'clamp(360px, 44vw, 720px)',
    depth: 'far',
    driftX: 22,
    driftDuration: 28,
    parallaxY: -12,
  },
  {
    id: 'hero-right',
    src: '/images/clouds/cloud-cutout.webp',
    topPercent: 8,
    side: 'right',
    offsetX: '-10%',
    width: 'clamp(380px, 46vw, 740px)',
    depth: 'mid',
    flipX: true,
    driftX: -26,
    driftDuration: 32,
    parallaxY: -22,
  },
  {
    id: 'mid-left-1',
    src: '/images/clouds/cloud-fluffy.webp',
    topPercent: 24,
    side: 'left',
    offsetX: '-8%',
    width: 'clamp(380px, 46vw, 760px)',
    depth: 'near',
    driftX: 30,
    driftDuration: 26,
    parallaxY: -34,
  },
  {
    id: 'mid-right-1',
    src: '/images/clouds/cloud-cluster.webp',
    topPercent: 39,
    side: 'right',
    offsetX: '-11%',
    width: 'clamp(360px, 44vw, 700px)',
    depth: 'far',
    flipX: true,
    driftX: -20,
    driftDuration: 34,
    parallaxY: -16,
  },
  {
    id: 'mid-left-2',
    src: '/images/clouds/cloud-cutout.webp',
    topPercent: 54,
    side: 'left',
    offsetX: '-10%',
    width: 'clamp(400px, 48vw, 780px)',
    depth: 'mid',
    driftX: 24,
    driftDuration: 30,
    parallaxY: -24,
  },
  {
    id: 'low-right-1',
    src: '/images/clouds/cloud-fluffy.webp',
    topPercent: 69,
    side: 'right',
    offsetX: '-9%',
    width: 'clamp(380px, 48vw, 800px)',
    depth: 'near',
    flipX: true,
    driftX: -28,
    driftDuration: 25,
    parallaxY: -36,
  },
  {
    id: 'low-left-1',
    src: '/images/clouds/cloud-cluster.webp',
    topPercent: 83,
    side: 'left',
    offsetX: '-10%',
    width: 'clamp(360px, 45vw, 740px)',
    depth: 'mid',
    driftX: 20,
    driftDuration: 31,
    parallaxY: -22,
  },
];

const SKY_CLOUD_STYLE: Record<SkyMode, { filter: string; opacityMultiplier: number }> = {
  night: {
    filter: 'brightness(0.46) contrast(1.08) saturate(0.75)',
    opacityMultiplier: 0.65,
  },
  sunrise: {
    filter: 'brightness(0.86) sepia(0.24) hue-rotate(-14deg) saturate(1.18)',
    opacityMultiplier: 0.82,
  },
  day: {
    filter: 'brightness(1.03) contrast(1.05) saturate(0.95)',
    opacityMultiplier: 0.9,
  },
  sunset: {
    filter: 'brightness(0.68) sepia(0.32) hue-rotate(-22deg) saturate(1.24)',
    opacityMultiplier: 0.78,
  },
};

const DEPTH_BASE_OPACITY: Record<CloudLayerSpec['depth'], number> = {
  far: 0.48,
  mid: 0.72,
  near: 0.88,
};

export default function AirSkyCanvas({ skyMode }: AirSkyCanvasProps) {
  const palette = SKY_PALETTES[skyMode];
  const cloudStyle = SKY_CLOUD_STYLE[skyMode];
  const spaceWrapRef = useRef<HTMLDivElement>(null);
  const cloudWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cloudWrap = cloudWrapRef.current;
    if (!cloudWrap) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const layers = gsap.utils.toArray<HTMLElement>('.air-photo-cloud', cloudWrap);

      layers.forEach((el, idx) => {
        const spec = CLOUD_LAYERS[idx];
        if (!spec) return;

        gsap.to(el, {
          yPercent: spec.parallaxY,
          x: spec.driftX * 0.6,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.25,
          },
        });

        const inner = el.querySelector<HTMLElement>('.air-photo-cloud-drift');
        if (inner) {
          gsap.to(inner, {
            x: spec.driftX,
            y: idx % 2 === 0 ? -8 : 8,
            duration: spec.driftDuration,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }
      });
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = spaceWrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = wrap.clientWidth || window.innerWidth;
    let height = wrap.clientHeight || Math.round(window.innerHeight * 1.4);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: Star[] = [];
    const shootingStars: ShootingStar[] = [];

    const buildStars = () => {
      const count = Math.min(280, Math.max(160, Math.floor((width * height) / 6800)));
      stars = Array.from({ length: count }, () => {
        const yNorm = Math.pow(Math.random(), 2.3);
        const y = yNorm * height * 0.85;
        const topBoost = 1 - yNorm * 0.6;
        return {
          x: Math.random() * width,
          y,
          radius: (0.45 + Math.random() * 1.3) * (0.8 + topBoost * 0.3),
          baseAlpha: (0.28 + Math.random() * 0.68) * topBoost,
          twinkleSpeed: 0.7 + Math.random() * 2.1,
          twinklePhase: Math.random() * Math.PI * 2,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        };
      });
    };

    const resize = () => {
      width = wrap.clientWidth || window.innerWidth;
      height = wrap.clientHeight || Math.round(window.innerHeight * 1.4);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    const spawnShootingStar = () => {
      const fromRight = Math.random() > 0.35;
      const startX = fromRight
        ? width * (0.35 + Math.random() * 0.65)
        : width * (Math.random() * 0.55);
      const startY = height * (0.02 + Math.random() * 0.24);
      const speed = 520 + Math.random() * 400;
      const angle = fromRight
        ? Math.PI * (0.68 + Math.random() * 0.14)
        : Math.PI * (0.16 + Math.random() * 0.14);

      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 85 + Math.random() * 90,
        age: 0,
        life: 0.65 + Math.random() * 0.45,
      });
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const drawStaticStars = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReducedMotion
          ? 1
          : 0.62 + 0.38 * Math.sin(timeSec * s.twinkleSpeed + s.twinklePhase);
        ctx.globalAlpha = Math.max(0.05, Math.min(1, s.baseAlpha * twinkle));
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    if (prefersReducedMotion) {
      drawStaticStars(0);
      return () => window.removeEventListener('resize', resize);
    }

    let rafId = 0;
    let lastTime = performance.now();
    let nextShootIn = 2.0 + Math.random() * 2.5;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;
      const timeSec = now * 0.001;

      drawStaticStars(timeSec);

      nextShootIn -= dt;
      if (nextShootIn <= 0 && shootingStars.length < 2) {
        spawnShootingStar();
        nextShootIn = 3.4 + Math.random() * 4.8;
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.age += dt;
        if (st.age >= st.life) {
          shootingStars.splice(i, 1);
          continue;
        }

        st.x += st.vx * dt;
        st.y += st.vy * dt;

        const progress = st.age / st.life;
        const alpha = progress < 0.18 ? progress / 0.18 : 1 - (progress - 0.18) / 0.82;
        const speed = Math.hypot(st.vx, st.vy) || 1;
        const tailX = st.x - (st.vx / speed) * st.length;
        const tailY = st.y - (st.vy / speed) * st.length;

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.95 * alpha})`);
        grad.addColorStop(0.35, `rgba(186, 224, 255, ${0.42 * alpha})`);
        grad.addColorStop(1, 'rgba(186, 224, 255, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      {/* Fixed atmospheric sky base */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
          background: palette.gradient,
          transition: 'background 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      {/* Document-anchored photorealistic stratosphere cosmos + live starfield */}
      <div
        ref={spaceWrapRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '135vh',
          zIndex: 1,
          pointerEvents: 'none',
          overflow: 'hidden',
          opacity: palette.starOpacity,
          transition: 'opacity 0.9s ease',
        }}
      >
        {/* Real high-altitude stratosphere astrophotography plate */}
        <img
          src="/images/photo/cosmos-stratosphere.webp"
          alt=""
          loading="eager"
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.72,
            mixBlendMode: 'screen',
            WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 52%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, black 0%, black 52%, transparent 100%)',
          }}
        />
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            inset: 0,
            WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Multi-plane photorealistic cumulus clouds driven by GSAP ScrollTrigger */}
      <div
        ref={cloudWrapRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50vh',
          bottom: 360,
          left: 0,
          right: 0,
          zIndex: 2,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {CLOUD_LAYERS.map((cloud, idx) => {
          const finalOpacity = Number(
            (DEPTH_BASE_OPACITY[cloud.depth] * cloudStyle.opacityMultiplier).toFixed(2),
          );

          return (
            <div
              key={cloud.id}
              className="air-photo-cloud"
              style={{
                position: 'absolute',
                top: `${cloud.topPercent}%`,
                [cloud.side]: cloud.offsetX,
                width: cloud.width,
                willChange: 'transform',
              }}
            >
              <div className="air-photo-cloud-drift" style={{ willChange: 'transform' }}>
                <img
                  src={cloud.src}
                  alt=""
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    opacity: finalOpacity,
                    filter:
                      cloud.depth === 'far'
                        ? `${cloudStyle.filter} blur(2px)`
                        : cloudStyle.filter,
                    transform: cloud.flipX ? 'scaleX(-1)' : undefined,
                    transition: 'filter 0.9s ease, opacity 0.9s ease',
                    userSelect: 'none',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
