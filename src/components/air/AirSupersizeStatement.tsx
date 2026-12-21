'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const LINES = ['CODE THAT', 'TRADES. SYSTEMS', 'THAT SCALE.'];

export default function AirSupersizeStatement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const lines = gsap.utils.toArray<HTMLElement>('.statement-line', section);
        lines.forEach((line, i) => {
          const startX = i % 2 === 0 ? -7 : 7;
          gsap.fromTo(
            line,
            { xPercent: startX, opacity: 0.25 },
            {
              xPercent: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 88%',
                end: 'center 48%',
                scrub: 0.85,
              },
            },
          );
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Statement"
      style={{
        position: 'relative',
        padding: '136px 0 144px',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      <div className="air-wide-container">
        <h2
          className="air-compressed"
          style={{
            fontSize: 'clamp(4.2rem, 13.5vw, 13.5rem)',
            color: '#ffffff',
            margin: 0,
            textShadow: '0 20px 56px rgba(6, 18, 42, 0.3)',
          }}
        >
          {LINES.map((line) => (
            <span
              key={line}
              className="statement-line"
              style={{ display: 'block', willChange: 'transform, opacity' }}
            >
              {line}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
