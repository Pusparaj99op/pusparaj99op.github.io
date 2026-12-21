'use client';

import { ArrowUpRight } from 'lucide-react';

export default function AirVenturesBanner() {
  return (
    <section
      id="ventures"
      style={{
        position: 'relative',
        padding: '28px 0 84px',
      }}
    >
      <div className="air-container">
        <div
          className="air-glass-card"
          style={{
            padding: 'clamp(28px, 4vw, 48px)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Ambient aurora + sky radial glow (signature air.inc #Models orb) */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: '-6%',
              top: '-35%',
              width: 420,
              height: 420,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(229, 170, 216, 0.36) 0%, rgba(16, 149, 237, 0.24) 45%, transparent 72%)',
              filter: 'blur(36px)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 28,
            }}
          >
            <div style={{ maxWidth: 660 }}>
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#e5aad8',
                  marginBottom: 10,
                }}
              >
                Founded Ventures
              </div>
              <h2
                className="air-tnt"
                style={{
                  fontSize: 'clamp(1.9rem, 3.6vw, 2.75rem)',
                  color: '#ffffff',
                  margin: '0 0 12px',
                }}
              >
                Two ventures. One systematic{' '}
                <span className="air-cursive" style={{ fontSize: '1.12em' }}>
                  edge.
                </span>
              </h2>
              <p
                className="air-body"
                style={{
                  fontSize: 16,
                  color: 'rgba(255, 255, 255, 0.78)',
                  margin: 0,
                }}
              >
                <strong style={{ color: '#ffffff', fontWeight: 600 }}>Zorvain Street</strong> builds
                autonomous trading systems for Nifty 50, XAUUSD, and crypto derivatives.{' '}
                <strong style={{ color: '#ffffff', fontWeight: 600 }}>BlackObsidian (AMC)</strong>{' '}
                focuses on systematic portfolio strategies and quantitative asset management.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a
                href="https://zorvainsteet-com.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="air-btn-secondary"
              >
                Visit Zorvain Street <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
