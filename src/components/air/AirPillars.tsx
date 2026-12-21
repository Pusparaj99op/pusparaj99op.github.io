'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, Layers, Briefcase, Pause, Play } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PILLARS = [
  {
    id: 'quant',
    index: '01',
    title: 'Quant',
    prompt: 'Reconstruct Nifty 50 implied volatility surface on every tick',
    description:
      'Autonomous options pricing, sub-second Greeks recalculation, and continuous delta-neutral hedging across Indian equity derivatives and crypto markets.',
    icon: Activity,
    image: '/images/projects/volatility-surface.jpg',
    metrics: [
      { label: 'Engine', value: 'Nifty 50 · ETH Options' },
      { label: 'Risk Gate', value: 'Pre-trade hard caps' },
      { label: 'Credentials', value: 'NISM Series 8' },
    ],
  },
  {
    id: 'systems',
    index: '02',
    title: 'Systems',
    prompt: 'Route multi-exchange orders with sub-100ms MT5 execution',
    description:
      'End-to-end engineering from Python execution bridges and PostgreSQL ledgers to responsive Next.js, TypeScript, and WebGL interfaces.',
    icon: Layers,
    image: '/images/projects/execution-pipeline.jpg',
    metrics: [
      { label: 'Bridge', value: 'MT5 · Dhan · Binance' },
      { label: 'Frontend', value: 'Next.js · Three.js · GSAP' },
      { label: 'Open Source', value: '65+ Repositories' },
    ],
  },
  {
    id: 'ventures',
    index: '03',
    title: 'Ventures',
    prompt: 'Scale systematic capital across Zorvain Street & BlackObsidian',
    description:
      'Founder of Zorvain Street (algorithmic trading) and BlackObsidian (AMC), plus international UAE team leadership at Devnovate.',
    icon: Briefcase,
    image: '/images/ventures/global-horizon.jpg',
    metrics: [
      { label: 'Algo Desk', value: 'Zorvain Street' },
      { label: 'Asset Mgmt', value: 'BlackObsidian (AMC)' },
      { label: 'Base', value: 'Nagpur · Dubai' },
    ],
  },
];

export default function AirPillars() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoveredOrFocused, setHoveredOrFocused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from(stage, {
          y: 32,
          autoAlpha: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: stage,
            start: 'top 86%',
            once: true,
          },
        });
      }, stage);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (paused || hoveredOrFocused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLARS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [paused, hoveredOrFocused]);

  useEffect(() => {
    const el = promptRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(el, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' });
  }, [activeIndex]);

  const current = PILLARS[activeIndex];

  const handleBladeKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((idx + 1) % PILLARS.length);
      setPaused(true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((idx - 1 + PILLARS.length) % PILLARS.length);
      setPaused(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="pillars"
      onMouseEnter={() => setHoveredOrFocused(true)}
      onMouseLeave={() => setHoveredOrFocused(false)}
      onFocusCapture={() => setHoveredOrFocused(true)}
      onBlurCapture={() => setHoveredOrFocused(false)}
      style={{
        position: 'relative',
        padding: '104px 0 112px',
      }}
    >
      <div className="air-container">
        <div style={{ textAlign: 'center', maxWidth: 740, margin: '0 auto 36px' }}>
          <h2
            className="air-tnt"
            style={{
              fontSize: 'clamp(2.3rem, 5vw, 3.6rem)',
              color: '#ffffff',
              margin: '0 0 16px',
            }}
          >
            Engineering at the intersection of{' '}
            <span className="air-cursive" style={{ fontSize: '1.12em' }}>
              code &amp; capital
            </span>
          </h2>
          <p
            className="air-body"
            style={{
              fontSize: 17,
              color: 'var(--air-text-dim)',
              margin: '0 auto 28px',
              maxWidth: 540,
            }}
          >
            Built for precision under volatility. Every system combines quantitative discipline with
            clean product craft.
          </p>

          <a
            href="#showcase"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#showcase')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="air-btn-primary"
          >
            Inspect live systems
          </a>
        </div>

        {/* Quiet Telemetry Prompt Strip + Pause Control (WCAG 2.2.2) */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, marginBottom: 40, flexWrap: 'wrap' }}>
          <div
            aria-live="polite"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              minHeight: 44,
              padding: '10px 20px',
              borderRadius: 10,
              background: 'rgba(8, 20, 40, 0.78)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              maxWidth: '100%',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 7,
                height: 7,
                borderRadius: 999,
                background: '#5ba4ff',
                flexShrink: 0,
              }}
            />
            <span
              ref={promptRef}
              style={{
                fontSize: 14.5,
                fontWeight: 500,
                color: '#ffffff',
              }}
            >
              {current.prompt}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume capability rotation' : 'Pause capability rotation'}
            aria-pressed={paused}
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background: 'rgba(8, 20, 40, 0.78)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {paused ? <Play size={15} strokeWidth={1.6} /> : <Pause size={15} strokeWidth={1.6} />}
          </button>
        </div>

        <div ref={stageRef}>
          {/* DESKTOP: Horizontal Expanding Accordion Blades */}
          <div
            role="tablist"
            aria-label="Core capabilities"
            className="hidden md:flex"
            style={{
              gap: 12,
              height: 430,
              alignItems: 'stretch',
            }}
          >
            {PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              const Icon = pillar.icon;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => {
                    setActiveIndex(idx);
                    setPaused(true);
                  }}
                  onKeyDown={(e) => handleBladeKeyDown(e, idx)}
                  className="air-glass-card text-left"
                  style={{
                    flex: isActive ? '2.6 1 0%' : '0.72 1 0%',
                    minWidth: isActive ? 0 : 120,
                    padding: isActive ? 32 : '28px 22px',
                    borderColor: isActive ? 'rgba(255, 255, 255, 0.36)' : 'var(--air-border-subtle)',
                    background: isActive ? 'rgba(7, 19, 39, 0.86)' : 'var(--air-glass)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                    overflow: 'hidden',
                    transition:
                      'flex 0.55s cubic-bezier(0.19, 1, 0.22, 1), background-color 0.3s ease, border-color 0.3s ease',
                  }}
                >
                  {/* Subtle photorealistic plate texture on the expanded active blade */}
                  {isActive && (
                    <>
                      <img
                        src={pillar.image}
                        alt=""
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          opacity: 0.28,
                          pointerEvents: 'none',
                        }}
                      />
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background:
                            'linear-gradient(180deg, rgba(7, 18, 38, 0.72) 0%, rgba(7, 18, 38, 0.58) 45%, rgba(7, 18, 38, 0.92) 100%)',
                          pointerEvents: 'none',
                        }}
                      />
                    </>
                  )}

                  {/* Top Header Row */}
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      width: '100%',
                    }}
                  >
                    <span
                      className="air-mono"
                      style={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: isActive ? '#7cc4fa' : 'rgba(255, 255, 255, 0.65)',
                      }}
                    >
                      {pillar.index}
                    </span>
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.08)',
                        color: isActive ? '#14161a' : 'rgba(255, 255, 255, 0.85)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'background-color 0.25s ease, color 0.25s ease',
                      }}
                    >
                      <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </div>

                  {/* Expanded Content vs. Collapsed Vertical Spine */}
                  {isActive ? (
                    <div
                      style={{
                        position: 'relative',
                        zIndex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 24,
                        width: '100%',
                      }}
                    >
                      <div>
                        <h3
                          className="air-tnt"
                          style={{
                            fontSize: 'clamp(2.1rem, 3vw, 2.75rem)',
                            color: '#ffffff',
                            margin: '0 0 12px',
                          }}
                        >
                          {pillar.title}
                        </h3>
                        <p
                          className="air-body"
                          style={{
                            fontSize: 15.5,
                            color: 'rgba(255, 255, 255, 0.88)',
                            margin: 0,
                            maxWidth: 520,
                          }}
                        >
                          {pillar.description}
                        </p>
                      </div>

                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                          gap: 12,
                          paddingTop: 18,
                          borderTop: '1px solid rgba(255, 255, 255, 0.16)',
                        }}
                      >
                        {pillar.metrics.map((m) => (
                          <div key={m.label}>
                            <div style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.65)', marginBottom: 4 }}>
                              {m.label}
                            </div>
                            <div className="air-mono" style={{ fontSize: 12.5, fontWeight: 600, color: '#ffffff' }}>
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{
                        position: 'relative',
                        zIndex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 6,
                      }}
                    >
                      <h3
                        className="air-tnt"
                        style={{
                          fontSize: '1.5rem',
                          color: 'rgba(255, 255, 255, 0.9)',
                          margin: 0,
                        }}
                      >
                        {pillar.title}
                      </h3>
                      <span style={{ fontSize: 12.5, color: 'rgba(255, 255, 255, 0.6)' }}>
                        Expand ↗
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* MOBILE: Compact Segmented Tab Switcher + Single Active Stage (No 3-stacked card wall) */}
          <div className="md:hidden flex flex-col gap-4">
            <div
              role="tablist"
              aria-label="Core capabilities mobile"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 6,
                padding: 5,
                borderRadius: 12,
                background: 'rgba(8, 20, 40, 0.78)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
              }}
            >
              {PILLARS.map((pillar, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveIndex(idx);
                      setPaused(true);
                    }}
                    style={{
                      minHeight: 40,
                      borderRadius: 8,
                      border: 'none',
                      background: active ? '#ffffff' : 'transparent',
                      color: active ? '#14161a' : 'rgba(255, 255, 255, 0.84)',
                      fontSize: 13.5,
                      fontWeight: 600,
                      transition: 'background-color 0.2s ease, color 0.2s ease',
                    }}
                  >
                    {pillar.index} {pillar.title}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="air-glass-card"
              style={{
                padding: 24,
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
              }}
            >
              <img
                src={current.image}
                alt=""
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.24,
                  pointerEvents: 'none',
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(7, 18, 38, 0.75) 0%, rgba(7, 18, 38, 0.9) 100%)',
                  pointerEvents: 'none',
                }}
              />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <h3 className="air-tnt" style={{ fontSize: '1.85rem', color: '#ffffff', margin: 0 }}>
                    {current.title}
                  </h3>
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      background: '#ffffff',
                      color: '#14161a',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <current.icon size={17} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                </div>
                <p className="air-body" style={{ fontSize: 15, color: 'rgba(255, 255, 255, 0.88)', margin: 0 }}>
                  {current.description}
                </p>
              </div>

              <div
                style={{
                  position: 'relative',
                  zIndex: 1,
                  borderRadius: 8,
                  background: 'rgba(5, 14, 30, 0.76)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  padding: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                {current.metrics.map((m) => (
                  <div
                    key={m.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      fontSize: 13,
                    }}
                  >
                    <span style={{ color: 'rgba(255, 255, 255, 0.68)' }}>{m.label}</span>
                    <span className="air-mono" style={{ color: '#ffffff', fontWeight: 500, textAlign: 'right', fontSize: 12.5 }}>
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
