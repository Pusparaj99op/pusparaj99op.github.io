'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Activity, Layers, Briefcase } from 'lucide-react';

const PILLARS = [
  {
    id: 'quant',
    title: 'Quant',
    prompt: 'Reconstruct Nifty 50 implied volatility surface on every tick',
    description:
      'Autonomous options pricing, sub-second Greeks recalculation, and continuous delta-neutral hedging across Indian equity derivatives and crypto markets.',
    icon: Activity,
    metrics: [
      { label: 'Engine', value: 'Nifty 50 · ETH Options' },
      { label: 'Risk Gate', value: 'Pre-trade hard caps' },
      { label: 'Credentials', value: 'NISM Series 8' },
    ],
  },
  {
    id: 'systems',
    title: 'Systems',
    prompt: 'Route multi-exchange orders with sub-100ms MT5 execution',
    description:
      'End-to-end engineering from Python execution bridges and PostgreSQL ledgers to responsive Next.js, TypeScript, and WebGL interfaces.',
    icon: Layers,
    metrics: [
      { label: 'Bridge', value: 'MT5 · Dhan · Binance' },
      { label: 'Frontend', value: 'Next.js · Three.js · GSAP' },
      { label: 'Open Source', value: '65+ Repositories' },
    ],
  },
  {
    id: 'ventures',
    title: 'Ventures',
    prompt: 'Scale systematic capital across Zorvain Street & BlackObsidian',
    description:
      'Founder of Zorvain Street (algorithmic trading) and BlackObsidian (AMC), plus international UAE team leadership at Devnovate.',
    icon: Briefcase,
    metrics: [
      { label: 'Algo Desk', value: 'Zorvain Street' },
      { label: 'Asset Mgmt', value: 'BlackObsidian (AMC)' },
      { label: 'Base', value: 'Nagpur · Dubai' },
    ],
  },
];

export default function AirPillars() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLARS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = PILLARS[activeIndex];

  return (
    <section
      id="pillars"
      style={{
        position: 'relative',
        padding: '100px 0 110px',
      }}
    >
      <div className="air-container">
        {/* Centered Header */}
        <div style={{ textAlign: 'center', maxWidth: 740, margin: '0 auto 36px' }}>
          <h2
            className="air-tnt"
            style={{
              fontSize: 'clamp(2.3rem, 5vw, 3.6rem)',
              color: '#ffffff',
              margin: '0 0 14px',
            }}
          >
            Engineering at the intersection of{' '}
            <span className="air-cursive" style={{ fontSize: '1.12em' }}>
              code &amp; capital.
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
            Built for precision under volatility. Every system combines quantitative rigor with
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

        {/* Floating Glass Prompt Pill (signature air.inc motif) */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              minHeight: 48,
              padding: '10px 22px',
              borderRadius: 999,
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.24)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
              boxShadow: '0 10px 36px rgba(5, 19, 44, 0.28)',
              maxWidth: '100%',
            }}
          >
            <Sparkles size={16} color="#4c96f7" style={{ flexShrink: 0 }} />
            <motion.span
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              style={{
                fontSize: 15,
                fontWeight: 500,
                color: '#ffffff',
              }}
            >
              {current.prompt}
            </motion.span>
          </div>
        </div>

        {/* 3-Column Interactive Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PILLARS.map((pillar, idx) => {
            const isActive = idx === activeIndex;
            const Icon = pillar.icon;

            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="air-glass-card text-left"
                style={{
                  padding: 28,
                  borderColor: isActive ? 'rgba(255, 255, 255, 0.36)' : 'rgba(255, 255, 255, 0.1)',
                  background: isActive ? 'rgba(255, 255, 255, 0.09)' : 'rgba(255, 255, 255, 0.03)',
                  opacity: isActive ? 1 : 0.72,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 24,
                  minHeight: 320,
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 18,
                    }}
                  >
                    <h3
                      className="air-tnt"
                      style={{
                        fontSize: 'clamp(1.85rem, 2.6vw, 2.35rem)',
                        color: '#ffffff',
                        margin: 0,
                      }}
                    >
                      {pillar.title}
                    </h3>
                    <span
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        background: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.08)',
                        color: isActive ? '#1b1b1b' : '#ffffff',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background-color 0.25s ease, color 0.25s ease',
                      }}
                    >
                      <Icon size={18} />
                    </span>
                  </div>

                  <p
                    className="air-body"
                    style={{
                      fontSize: 15,
                      color: isActive ? 'rgba(255, 255, 255, 0.86)' : 'rgba(255, 255, 255, 0.62)',
                      margin: 0,
                    }}
                  >
                    {pillar.description}
                  </p>
                </div>

                {/* Inner telemetry preview panel */}
                <div
                  style={{
                    borderRadius: 10,
                    background: 'rgba(8, 22, 46, 0.42)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    padding: 14,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  {pillar.metrics.map((m) => (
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
                      <span style={{ color: 'rgba(255, 255, 255, 0.56)' }}>{m.label}</span>
                      <span style={{ color: '#ffffff', fontWeight: 500, textAlign: 'right' }}>
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
