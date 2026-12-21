'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Briefcase, Code2, FileText } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const AUDIENCE_PATHS = [
  {
    label: 'For Clients & Founders',
    detail: 'Algo engines & full-stack builds',
    href: '#work',
    icon: Code2,
  },
  {
    label: 'For Investors & Partners',
    detail: 'Zorvain Street & BlackObsidian AMC',
    href: '/ventures/',
    icon: Briefcase,
  },
  {
    label: 'For Recruiters',
    detail: 'Scannable resume & credentials',
    href: '/tree/',
    icon: FileText,
  },
];

export default function AirHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        tl.from('.hero-kicker', { y: 16, autoAlpha: 0, duration: 0.65 })
          .from('.hero-title-inner', { yPercent: 108, duration: 0.95 }, '-=0.45')
          .from('.hero-copy', { y: 20, autoAlpha: 0, duration: 0.7 }, '-=0.55')
          .from('.hero-cta', { y: 16, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, '-=0.5')
          .from('.hero-path-card', { y: 22, autoAlpha: 0, stagger: 0.08, duration: 0.65 }, '-=0.45')
          .from('.hero-scroll-btn', { y: 12, autoAlpha: 0, duration: 0.5 }, '-=0.3');

        gsap.to(content, {
          y: -48,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '124px clamp(20px, 4vw, 48px) 108px',
        textAlign: 'center',
      }}
    >
      <div
        ref={contentRef}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          maxWidth: 1100,
          width: '100%',
          willChange: 'transform, opacity',
        }}
      >
        <div
          className="hero-kicker air-mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 14px',
            borderRadius: 8,
            background: 'rgba(8, 20, 40, 0.68)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.02em',
            color: 'rgba(255, 255, 255, 0.92)',
          }}
        >
          Quantitative Trader · Full-Stack Systems Engineer · Founder
        </div>

        <h1
          className="air-compressed"
          style={{
            fontSize: 'clamp(5.2rem, 17.5vw, 15rem)',
            color: '#ffffff',
            margin: 0,
            overflow: 'hidden',
            padding: '0 4px',
            textShadow: '0 20px 48px rgba(5, 16, 36, 0.36)',
          }}
        >
          <span className="hero-title-inner" style={{ display: 'inline-block', willChange: 'transform' }}>
            PRANAY
          </span>
        </h1>

        <p
          className="hero-copy air-body"
          style={{
            fontSize: 'clamp(16px, 1.5vw, 19px)',
            color: 'rgba(255, 255, 255, 0.92)',
            maxWidth: 620,
            margin: 0,
            textShadow: '0 2px 16px rgba(5, 16, 36, 0.32)',
          }}
        >
          Pranay Krupakar Gajbhiye — building autonomous derivatives engines at Zorvain Street,
          systematic strategies at BlackObsidian (AMC), and production full-stack software.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            marginTop: 4,
          }}
        >
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hero-cta air-btn-primary"
          >
            Inspect flagship work
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hero-cta air-btn-secondary"
          >
            Scope a build
          </a>
        </div>

        {/* Audience-Segmented Quick Router */}
        <nav
          aria-label="Choose your path"
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full"
          style={{ maxWidth: 820, marginTop: 16 }}
        >
          {AUDIENCE_PATHS.map((path) => {
            const Icon = path.icon;
            const isAnchor = path.href.startsWith('#');
            const content = (
              <>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, color: '#ffffff' }}>
                    <Icon size={15} strokeWidth={1.6} aria-hidden="true" />
                    {path.label}
                  </span>
                  <ArrowUpRight size={14} strokeWidth={1.6} style={{ color: 'rgba(255, 255, 255, 0.78)' }} />
                </div>
                <span style={{ fontSize: 12.5, color: 'rgba(255, 255, 255, 0.78)', textAlign: 'left' }}>
                  {path.detail}
                </span>
              </>
            );

            const cardStyle: React.CSSProperties = {
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              textDecoration: 'none',
              textAlign: 'left',
            };

            return isAnchor ? (
              <a
                key={path.label}
                href={path.href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(path.href)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hero-path-card air-glass-card"
                style={cardStyle}
              >
                {content}
              </a>
            ) : (
              <Link
                key={path.label}
                href={path.href}
                prefetch={false}
                className="hero-path-card air-glass-card"
                style={cardStyle}
              >
                {content}
              </Link>
            );
          })}
        </nav>
      </div>

      <button
        type="button"
        aria-label="Scroll to capabilities overview"
        className="hero-scroll-btn"
        onClick={() => document.querySelector('#pillars')?.scrollIntoView({ behavior: 'smooth' })}
        style={{
          position: 'absolute',
          bottom: 64,
          background: 'rgba(8, 20, 40, 0.68)',
          border: '1px solid rgba(255, 255, 255, 0.22)',
          borderRadius: 999,
          width: 44,
          height: 44,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
        }}
      >
        <ArrowDown size={16} strokeWidth={1.6} />
      </button>
    </section>
  );
}
