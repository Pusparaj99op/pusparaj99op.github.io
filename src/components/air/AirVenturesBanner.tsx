'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AirVenturesBanner() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });

        tl.fromTo(
          '.ventures-rule',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, ease: 'power3.inOut' },
        ).from(
          '.ventures-item',
          { y: 20, autoAlpha: 0, stagger: 0.08, duration: 0.65, ease: 'power3.out' },
          '-=0.45',
        );
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ventures"
      style={{
        position: 'relative',
        padding: '28px 0 88px',
      }}
    >
      <div className="air-container">
        <div
          className="air-glass-card"
          style={{
            padding: 'clamp(28px, 4vw, 48px)',
            position: 'relative',
          }}
        >
          {/* Quiet architectural hairline accent */}
          <div
            aria-hidden="true"
            className="ventures-rule"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background: 'linear-gradient(90deg, #5ba4ff 0%, rgba(255, 255, 255, 0.2) 60%, transparent 100%)',
              transformOrigin: 'left center',
            }}
          />

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 28,
            }}
          >
            <div style={{ maxWidth: 660 }}>
              <div
                className="ventures-item air-mono"
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: '#7cc4fa',
                  marginBottom: 10,
                }}
              >
                For Investors &amp; Venture Partners
              </div>
              <h2
                className="ventures-item air-tnt"
                style={{
                  fontSize: 'clamp(1.9rem, 3.6vw, 2.75rem)',
                  color: '#ffffff',
                  margin: '0 0 12px',
                }}
              >
                Two ventures. One systematic{' '}
                <span className="air-cursive" style={{ fontSize: '1.12em' }}>
                  edge
                </span>
              </h2>
              <p
                className="ventures-item air-body"
                style={{
                  fontSize: 16,
                  color: 'rgba(255, 255, 255, 0.86)',
                  margin: 0,
                }}
              >
                <strong style={{ color: '#ffffff', fontWeight: 600 }}>Zorvain Street</strong> builds
                autonomous trading systems for Nifty 50, XAUUSD, and crypto derivatives.{' '}
                <strong style={{ color: '#ffffff', fontWeight: 600 }}>BlackObsidian (AMC)</strong>{' '}
                focuses on systematic portfolio strategies and disciplined risk management.
              </p>
            </div>

            <div className="ventures-item" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link href="/ventures/" prefetch={false} className="air-btn-primary">
                Explore Ventures &amp; Thesis <ArrowRight size={15} strokeWidth={1.7} />
              </Link>
              <a
                href="https://zorvainsteet-com.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="air-btn-secondary"
              >
                Zorvain Street <ArrowUpRight size={15} strokeWidth={1.7} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
