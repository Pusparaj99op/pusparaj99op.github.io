'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { projects, getProjectCover } from '@/data/projects';

const FEATURED_SLUGS = [
  'nifty-option-trading-system',
  'binance-ethereum-option-algo',
  'tradeform',
];

const FEATURED_PROJECTS = FEATURED_SLUGS.map(
  (slug) => projects.find((p) => p.slug === slug)!,
).filter(Boolean);

const CYCLE_MS = 5500;

export default function AirShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURED_PROJECTS.length);
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, []);

  const current = FEATURED_PROJECTS[activeIndex];

  return (
    <section
      id="showcase"
      style={{
        position: 'relative',
        padding: '48px 0 96px',
      }}
    >
      <div className="air-container">
        {/* Crisp Floating Product Showcase Island */}
        <div
          style={{
            borderRadius: 14,
            background: '#ffffff',
            color: '#1b1b1b',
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
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left: System Visual Preview */}
              <div className="lg:col-span-7">
                <div
                  style={{
                    borderRadius: 10,
                    overflow: 'hidden',
                    background: '#0d1524',
                    border: '1px solid rgba(27, 27, 27, 0.08)',
                    aspectRatio: '16 / 10',
                    position: 'relative',
                  }}
                >
                  <img
                    src={getProjectCover(current)}
                    alt={`${current.title} preview`}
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
                      color: '#0563e9',
                      background: 'rgba(16, 149, 237, 0.1)',
                      padding: '5px 10px',
                      borderRadius: 6,
                    }}
                  >
                    {current.category} · {current.year}
                  </span>
                  <span style={{ fontSize: 13, color: 'rgba(27, 27, 27, 0.55)' }}>
                    {current.role}
                  </span>
                </div>

                <div>
                  <h3
                    className="air-tnt"
                    style={{
                      fontSize: 'clamp(1.65rem, 2.5vw, 2.2rem)',
                      color: '#1b1b1b',
                      margin: '0 0 10px',
                    }}
                  >
                    {current.title}
                  </h3>
                  <p
                    className="air-body"
                    style={{
                      fontSize: 15,
                      color: 'rgba(27, 27, 27, 0.72)',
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
                        color: 'rgba(27, 27, 27, 0.85)',
                      }}
                    >
                      <CheckCircle2
                        size={16}
                        color="#1095ed"
                        style={{ flexShrink: 0, marginTop: 2 }}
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
                      height: 40,
                      padding: '0 18px',
                      borderRadius: 8,
                      background: '#1b1b1b',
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
                      height: 40,
                      padding: '0 16px',
                      borderRadius: 8,
                      background: '#f5f5f5',
                      color: '#1b1b1b',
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

        {/* 3-Tab Pill Switcher with Blue Auto-Progress Bar (signature air.inc motif) */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: 24,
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
              background: 'rgba(9, 25, 52, 0.45)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
          >
            {FEATURED_PROJECTS.map((project, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    padding: '10px 18px',
                    borderRadius: 8,
                    border: 'none',
                    background: active ? '#ffffff' : 'transparent',
                    color: active ? '#1b1b1b' : 'rgba(255, 255, 255, 0.8)',
                    fontSize: 14,
                    fontWeight: 500,
                    transition: 'background-color 0.25s ease, color 0.25s ease',
                  }}
                >
                  <span>{project.title}</span>
                  {active && (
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
                        background: '#1095ed',
                        transformOrigin: 'left center',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
