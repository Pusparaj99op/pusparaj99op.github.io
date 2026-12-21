'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Pause, Play } from 'lucide-react';
import { projects, getProjectCover } from '@/data/projects';

const FEATURED_SLUGS = [
  'nifty-option-trading-system',
  'binance-ethereum-option-algo',
  'tradeform',
];

const FEATURED_PROJECTS = FEATURED_SLUGS.map(
  (slug) => projects.find((p) => p.slug === slug)!,
).filter(Boolean);

const CYCLE_MS = 6000;

export default function AirShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoveredOrFocused, setHoveredOrFocused] = useState(false);

  const isRunning = !paused && !hoveredOrFocused;

  useEffect(() => {
    if (!isRunning) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURED_PROJECTS.length);
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, [isRunning]);

  const current = FEATURED_PROJECTS[activeIndex];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((idx + 1) % FEATURED_PROJECTS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((idx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length);
    }
  };

  return (
    <section
      id="showcase"
      onMouseEnter={() => setHoveredOrFocused(true)}
      onMouseLeave={() => setHoveredOrFocused(false)}
      onFocusCapture={() => setHoveredOrFocused(true)}
      onBlurCapture={() => setHoveredOrFocused(false)}
      style={{
        position: 'relative',
        padding: '48px 0 96px',
      }}
    >
      <div className="air-container">
        {/* High-Contrast Floating Product Showcase Island */}
        <div
          id={`showcase-panel-${current.slug}`}
          role="tabpanel"
          aria-labelledby={`showcase-tab-${current.slug}`}
          className="air-light-surface"
          style={{
            borderRadius: 14,
            background: '#ffffff',
            color: '#14161a',
            padding: 'clamp(22px, 3.2vw, 40px)',
            boxShadow: '0 28px 80px rgba(6, 18, 42, 0.34)',
            overflow: 'hidden',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left: System Visual Preview */}
              <div className="lg:col-span-7">
                <div
                  style={{
                    borderRadius: 10,
                    overflow: 'hidden',
                    background: '#0d1524',
                    border: '1px solid rgba(20, 22, 26, 0.1)',
                    aspectRatio: '16 / 10',
                    position: 'relative',
                  }}
                >
                  <img
                    src={getProjectCover(current)}
                    alt={`${current.title} architecture preview`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                </div>
              </div>

              {/* Right: Architecture & Highlights */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: '#0a4ca8',
                      background: 'rgba(10, 76, 168, 0.1)',
                      padding: '5px 10px',
                      borderRadius: 6,
                    }}
                  >
                    {current.category} · {current.year}
                  </span>
                  <span style={{ fontSize: 13, color: '#4a505c' }}>
                    {current.role}
                  </span>
                </div>

                <div>
                  <h3
                    className="air-tnt"
                    style={{
                      fontSize: 'clamp(1.65rem, 2.5vw, 2.2rem)',
                      color: '#14161a',
                      margin: '0 0 10px',
                    }}
                  >
                    {current.title}
                  </h3>
                  <p
                    className="air-body"
                    style={{
                      fontSize: 15,
                      color: '#3a404d',
                      margin: 0,
                    }}
                  >
                    {current.description}
                  </p>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {current.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 8,
                        fontSize: 14,
                        color: '#22262e',
                      }}
                    >
                      <CheckCircle2
                        size={16}
                        color="#0a4ca8"
                        style={{ flexShrink: 0, marginTop: 2 }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 4 }}>
                  <Link
                    href={`/projects/${current.slug}/`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      minHeight: 44,
                      padding: '0 18px',
                      borderRadius: 8,
                      background: '#14161a',
                      color: '#ffffff',
                      fontSize: 14.5,
                      fontWeight: 500,
                      textDecoration: 'none',
                    }}
                  >
                    Read case study <ArrowUpRight size={15} />
                  </Link>
                  <a
                    href={current.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      minHeight: 44,
                      padding: '0 16px',
                      borderRadius: 8,
                      background: '#eef1f6',
                      color: '#14161a',
                      fontSize: 14.5,
                      fontWeight: 500,
                      textDecoration: 'none',
                    }}
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3-Tab Pill Switcher + Pause Button */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 10,
            marginTop: 24,
            flexWrap: 'wrap',
          }}
        >
          <div
            role="tablist"
            aria-label="Featured systems"
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 6,
              padding: 6,
              borderRadius: 12,
              background: 'rgba(7, 20, 42, 0.62)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
          >
            {FEATURED_PROJECTS.map((project, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={project.slug}
                  id={`showcase-tab-${project.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`showcase-panel-${project.slug}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => {
                    setActiveIndex(idx);
                    setPaused(true);
                  }}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    minHeight: 42,
                    padding: '10px 18px',
                    borderRadius: 8,
                    border: 'none',
                    background: active ? '#ffffff' : 'transparent',
                    color: active ? '#14161a' : 'rgba(255, 255, 255, 0.9)',
                    fontSize: 14,
                    fontWeight: 500,
                    transition: 'background-color 0.25s ease, color 0.25s ease',
                  }}
                >
                  <span>{project.title}</span>
                  {active && isRunning && (
                    <motion.span
                      key={`bar-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: CYCLE_MS / 1000, ease: 'linear' }}
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: 3,
                        background: '#0a4ca8',
                        transformOrigin: 'left center',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume showcase rotation' : 'Pause showcase rotation'}
            aria-pressed={paused}
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background: 'rgba(7, 20, 42, 0.62)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
            }}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </div>
    </section>
  );
}
