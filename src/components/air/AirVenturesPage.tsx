'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowUpRight, ShieldCheck, Globe2, Activity, Layers } from 'lucide-react';
import { AirPageShell } from './SkyContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const VENTURES = [
  {
    index: '01',
    name: 'Zorvain Street',
    role: 'Founder & Chief Architect',
    status: 'Active · Algorithmic Derivatives Desk',
    location: 'Nagpur & Dubai',
    summary:
      'Autonomous derivatives trading infrastructure operating across Nifty 50 index options, XAUUSD, and crypto options. Engineered around deterministic execution bridges, live implied-volatility reconstruction, and strict pre-trade risk gates.',
    focus: [
      'Tick-level option-chain ingestion & Greeks attribution',
      'Automated expiry-day volatility circuit breakers',
      'Unified Python + MT5 + exchange API execution routing',
    ],
    href: 'https://zorvainsteet-com.vercel.app/',
    cta: 'Visit Zorvain Street',
  },
  {
    index: '02',
    name: 'BlackObsidian (AMC)',
    role: 'Founder',
    status: 'Active · Systematic Asset Management',
    location: 'India & UAE',
    summary:
      'Quantitative portfolio management vehicle focused on rule-based capital allocation, tail-risk hedging, and uncorrelated systematic strategies — removing discretionary emotion from drawdown management.',
    focus: [
      'Delta-neutral & volatility-targeted portfolio construction',
      'Independent supervisor process for cross-venue exposure caps',
      'NISM Series 8 certified equity derivatives discipline',
    ],
    href: '/#contact',
    cta: 'Request AMC brief',
  },
  {
    index: '03',
    name: 'Devnovate UAE',
    role: 'International Team Lead (UAE)',
    status: 'Cross-Border Innovation & Ecosystem',
    location: 'Meydan Freezone, Dubai',
    summary:
      'Leading international engineering and community operations in the UAE, connecting builders, technical founders, and hackathon ecosystems across India and the Middle East.',
    focus: [
      'Cross-border technical community & partner coordination',
      'Builder ecosystems bridging Nagpur and Dubai',
      'Zero-to-one product sprints and developer advocacy',
    ],
    href: '/#contact',
    cta: 'Discuss partnership',
  },
];

const RISK_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Pre-Trade Hard Caps',
    body: 'Every strategy routes through an isolated risk supervisor that enforces max drawdown, position size, and expiry square-off rules before an order touches an exchange.',
  },
  {
    icon: Activity,
    title: 'Shared Backtest & Live Code',
    body: 'Simulation and live execution share the exact same strategy contract, eliminating the implementation drift that breaks paper-tested alpha in production.',
  },
  {
    icon: Layers,
    title: 'Multi-Venue Resilience',
    body: 'Order splitting, retry logic, and unified PostgreSQL ledgers across Dhan, Binance, and MetaTrader 5 keep exposure visible under fast volatility.',
  },
  {
    icon: Globe2,
    title: 'Nagpur ↔ Dubai Operating Base',
    body: 'Built across Indian derivatives markets and Dubai’s international financial corridor with direct founder accountability.',
  },
];

export default function AirVenturesPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.ventures-hero-el', {
          y: 24,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        });

        const heroImg = root.querySelector<HTMLElement>('.ventures-horizon-img');
        if (heroImg) {
          gsap.fromTo(
            heroImg,
            { yPercent: -6, scale: 1.08 },
            {
              yPercent: 6,
              scale: 1.08,
              ease: 'none',
              scrollTrigger: {
                trigger: heroImg.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }

        const cards = gsap.utils.toArray<HTMLElement>('.ventures-reveal-card', root);
        gsap.set(cards, { y: 32, autoAlpha: 0 });
        ScrollTrigger.batch(cards, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            }),
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <AirPageShell>
      <div ref={rootRef}>
      {/* Hero */}
      <section style={{ padding: 'clamp(118px, 14vw, 160px) 0 64px' }}>
        <div className="air-container">
          <Link
            href="/"
            prefetch={false}
            className="ventures-hero-el"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              color: 'rgba(255, 255, 255, 0.86)',
              fontSize: 14,
              fontWeight: 500,
              textDecoration: 'none',
              marginBottom: 28,
            }}
          >
            <ArrowLeft size={15} /> Back to main portfolio
          </Link>

          <div style={{ maxWidth: 880 }}>
            <div
              className="ventures-hero-el air-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                borderRadius: 8,
                background: 'rgba(8, 20, 40, 0.72)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                fontSize: 12,
                fontWeight: 500,
                color: '#7cc4fa',
                marginBottom: 18,
              }}
            >
              For Investors &amp; Venture Partners
            </div>

            <h1
              className="ventures-hero-el air-compressed"
              style={{
                fontSize: 'clamp(3.6rem, 9.5vw, 7.6rem)',
                color: '#ffffff',
                margin: '0 0 20px',
                lineHeight: 0.9,
              }}
            >
              SYSTEMATIC VENTURES.{' '}
              <br />
              DISCIPLINED RISK.
            </h1>

            <p
              className="ventures-hero-el air-body"
              style={{
                fontSize: 'clamp(16.5px, 1.5vw, 19px)',
                color: 'rgba(255, 255, 255, 0.88)',
                maxWidth: 680,
                margin: 0,
              }}
            >
              An overview of the ventures founded and operated by Pranay Krupakar Gajbhiye —
              spanning autonomous derivatives trading, systematic asset management, and cross-border
              engineering leadership between Nagpur and Dubai.
            </p>
          </div>

          {/* Editorial Horizon Visual with GSAP scrubbed parallax */}
          <div
            className="ventures-hero-el air-glass-card"
            style={{
              marginTop: 42,
              borderRadius: 14,
              overflow: 'hidden',
              aspectRatio: '21 / 9',
            }}
          >
            <img
              src="/images/ventures/global-horizon.jpg"
              alt="Twilight architectural skyline reflected in calm water symbolizing cross-border systematic operations between Nagpur and Dubai"
              className="ventures-horizon-img"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', willChange: 'transform' }}
            />
          </div>
        </div>
      </section>

      {/* Venture Deep-Dive Cards */}
      <section style={{ padding: '40px 0 72px' }}>
        <div className="air-container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {VENTURES.map((v) => {
            const isExternal = v.href.startsWith('http');
            return (
              <article
                key={v.name}
                className="ventures-reveal-card air-glass-card"
                style={{ padding: 'clamp(24px, 4vw, 40px)' }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5">
                    <div
                      className="air-mono"
                      style={{ fontSize: 12, color: '#f2c6e8', marginBottom: 10 }}
                    >
                      {v.index} · {v.status}
                    </div>
                    <h2
                      className="air-tnt"
                      style={{
                        fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
                        color: '#ffffff',
                        margin: '0 0 8px',
                      }}
                    >
                      {v.name}
                    </h2>
                    <p style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.78)', margin: '0 0 20px' }}>
                      {v.role} · {v.location}
                    </p>

                    {isExternal ? (
                      <a
                        href={v.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="air-btn-primary"
                      >
                        {v.cta} <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      <Link href={v.href} className="air-btn-secondary">
                        {v.cta} <ArrowUpRight size={15} />
                      </Link>
                    )}
                  </div>

                  <div className="lg:col-span-7 flex flex-col gap-5">
                    <p
                      className="air-body"
                      style={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.9)', margin: 0 }}
                    >
                      {v.summary}
                    </p>

                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                        borderTop: '1px solid rgba(255, 255, 255, 0.14)',
                        paddingTop: 18,
                      }}
                    >
                      {v.focus.map((item) => (
                        <li
                          key={item}
                          style={{
                            fontSize: 14.5,
                            color: 'rgba(255, 255, 255, 0.84)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                          }}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: 999,
                              background: '#5ba4ff',
                              flexShrink: 0,
                            }}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Risk & Execution Philosophy */}
      <section style={{ padding: '48px 0 88px' }}>
        <div className="air-container">
          <div style={{ maxWidth: 680, marginBottom: 36 }}>
            <h2
              className="air-tnt"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                color: '#ffffff',
                margin: '0 0 12px',
              }}
            >
              Operating principles built for{' '}
              <span className="air-cursive" style={{ fontSize: '1.12em' }}>
                longevity.
              </span>
            </h2>
            <p className="air-body" style={{ fontSize: 16, color: 'var(--air-text-dim)', margin: 0 }}>
              How risk, execution, and accountability are structured across every desk and build.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {RISK_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="ventures-reveal-card air-glass-card"
                  style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <span
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      background: 'rgba(255, 255, 255, 0.12)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                    }}
                  >
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <h3 className="air-tnt" style={{ fontSize: '1.35rem', color: '#ffffff', margin: 0 }}>
                    {pillar.title}
                  </h3>
                  <p className="air-body" style={{ fontSize: 15, color: 'rgba(255, 255, 255, 0.84)', margin: 0 }}>
                    {pillar.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner CTA */}
      <section style={{ padding: '20px 0 96px' }}>
        <div className="air-container">
          <div
            className="air-light-surface"
            style={{
              borderRadius: 14,
              background: '#ffffff',
              color: '#14161a',
              padding: 'clamp(28px, 5vw, 48px)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
              boxShadow: '0 28px 80px rgba(6, 18, 42, 0.3)',
            }}
          >
            <div style={{ maxWidth: 600 }}>
              <h2
                className="air-tnt"
                style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', color: '#14161a', margin: '0 0 10px' }}
              >
                Exploring a partnership, advisory mandate, or systematic build?
              </h2>
              <p className="air-body" style={{ fontSize: 15.5, color: '#4a505c', margin: 0 }}>
                Reach out directly for strategy discussions, AMC inquiries, or technical collaborations.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link
                href="/#contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  minHeight: 44,
                  padding: '0 20px',
                  borderRadius: 8,
                  background: '#14161a',
                  color: '#ffffff',
                  fontSize: 15,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                Start a conversation <ArrowUpRight size={15} />
              </Link>
              <Link
                href="/tree/"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  minHeight: 44,
                  padding: '0 18px',
                  borderRadius: 8,
                  background: '#eef1f6',
                  color: '#14161a',
                  fontSize: 15,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                View credentials (/tree)
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>
    </AirPageShell>
  );
}
