'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Globe, Lock } from 'lucide-react';
import { getProjectCover, type Project, type ProjectFeatureTag } from '@/data/projects';
import { AirPageShell } from '@/components/air/SkyContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const FILTERS: ('All' | ProjectFeatureTag)[] = ['All', 'Architecture', 'Automation', 'Interface', 'Data'];

export default function CaseStudy({ project, related }: { project: Project; related: Project[] }) {
  const [filter, setFilter] = useState<'All' | ProjectFeatureTag>('All');
  const rootRef = useRef<HTMLDivElement>(null);
  const visibleGallery = filter === 'All' ? project.gallery : project.gallery.filter(g => g.tag === filter);
  const availableFilters = FILTERS.filter(f => f === 'All' || project.gallery.some(g => g.tag === f));

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.case-hero-el', {
          y: 22,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        });

        const cover = root.querySelector<HTMLElement>('.case-hero-img');
        if (cover) {
          gsap.fromTo(
            cover,
            { yPercent: -5, scale: 1.07 },
            {
              yPercent: 5,
              scale: 1.07,
              ease: 'none',
              scrollTrigger: {
                trigger: cover.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [project.slug]);

  return (
    <AirPageShell>
      <div ref={rootRef}>
      {/* Top breadcrumb + GitHub CTA */}
      <div
        className="air-container"
        style={{
          paddingTop: 'clamp(112px, 13vw, 148px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <Link
          href="/#work"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: 'rgba(255, 255, 255, 0.88)',
            fontSize: 14.5,
            fontWeight: 500,
            textDecoration: 'none',
          }}
        >
          <ArrowLeft size={16} strokeWidth={1.75} />
          All Selected Work
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="air-btn-primary"
              style={{ minHeight: 40, padding: '0 16px', fontSize: 14 }}
            >
              <Globe size={15} aria-hidden="true" /> Visit Live App <ArrowUpRight size={15} />
            </a>
          )}
          {project.visibility === 'private' ? (
            <span
              className="air-mono"
              title={project.repoName ? `Private repository: ${project.repoName}` : 'Private repository'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                minHeight: 40,
                padding: '0 16px',
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 500,
                color: 'rgba(255, 255, 255, 0.92)',
                background: 'rgba(7, 20, 42, 0.56)',
                border: '1px solid rgba(255, 255, 255, 0.24)',
              }}
            >
              <Lock size={14} aria-hidden="true" />
              Private Repository
            </span>
          ) : (
            project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="air-btn-secondary"
                style={{ minHeight: 40, padding: '0 16px', fontSize: 14 }}
              >
                View on GitHub <ArrowUpRight size={15} />
              </a>
            )
          )}
        </div>
      </div>

      {/* Hero */}
      <section
        className="air-container"
        style={{ paddingTop: 'clamp(28px, 4vw, 48px)' }}
      >
        <div
          className="case-hero-el air-mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12,
            color: '#7cc4fa',
            marginBottom: 14,
          }}
        >
          {project.id} · {project.category} · {project.year}
        </div>

        <h1
          className="case-hero-el air-tnt"
          style={{
            fontWeight: 600,
            fontSize: 'clamp(2.4rem, 5.5vw, 4.4rem)',
            lineHeight: 1.04,
            color: '#ffffff',
            maxWidth: 920,
            margin: '0 0 18px',
          }}
        >
          {project.title}
        </h1>

        <p
          className="case-hero-el air-body"
          style={{
            fontSize: 'clamp(16px, 1.45vw, 19px)',
            color: 'rgba(255, 255, 255, 0.86)',
            maxWidth: 720,
            margin: '0 0 36px',
          }}
        >
          {project.description}
        </p>

        <div
          className="case-hero-el air-glass-card"
          style={{
            position: 'relative',
            aspectRatio: '16 / 9',
            borderRadius: 14,
            overflow: 'hidden',
            background: '#091529',
          }}
        >
          <img
            src={getProjectCover(project)}
            alt={`${project.title} primary architecture visual`}
            className="case-hero-img"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', willChange: 'transform' }}
          />
        </div>
      </section>

      {/* Metadata strip */}
      <section className="air-container" style={{ paddingTop: 32, paddingBottom: 32 }}>
        <div
          className="air-glass-card"
          style={{
            padding: '24px 28px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 20,
          }}
        >
          {[
            { label: 'Role', value: project.role },
            { label: 'Year', value: project.year },
            { label: 'Category', value: project.category },
            {
              label: 'Repository',
              value: project.visibility === 'private' ? 'Private (Walkthrough on request)' : 'Public on GitHub',
            },
            { label: 'Core Stack', value: project.stack.slice(0, 3).join(', ') },
          ].map(item => (
            <div key={item.label}>
              <div
                className="air-mono"
                style={{
                  fontSize: 11,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'rgba(255, 255, 255, 0.72)',
                  marginBottom: 6,
                }}
              >
                {item.label}
              </div>
              <div style={{ fontSize: 15, fontWeight: 500, color: '#ffffff' }}>{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Overview & Highlights */}
      <section className="air-container" style={{ paddingTop: 36, paddingBottom: 64 }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2
              className="air-mono"
              style={{
                fontSize: 12,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#7cc4fa',
                marginBottom: 18,
              }}
            >
              System Overview
            </h2>
            {project.overview.map((para, i) => (
              <p
                key={i}
                className="air-body"
                style={{
                  fontSize: 17,
                  color: 'rgba(255, 255, 255, 0.9)',
                  lineHeight: 1.78,
                  marginBottom: i === project.overview.length - 1 ? 0 : 22,
                }}
              >
                {para}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="air-glass-card" style={{ padding: 28 }}>
              <h2
                className="air-mono"
                style={{
                  fontSize: 12,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#f2c6e8',
                  marginBottom: 18,
                }}
              >
                Key Engineering Highlights
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    style={{
                      display: 'flex',
                      gap: 12,
                      alignItems: 'flex-start',
                      fontSize: 15,
                      color: 'rgba(255, 255, 255, 0.9)',
                      lineHeight: 1.55,
                    }}
                  >
                    <CheckCircle2
                      size={17}
                      color="#5ba4ff"
                      style={{ flexShrink: 0, marginTop: 3 }}
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Gallery with Accessible Category Filters */}
      <section className="air-container" style={{ paddingTop: 24, paddingBottom: 80 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 32,
          }}
        >
          <h2
            className="air-tnt"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
              color: '#ffffff',
              margin: 0,
            }}
          >
            Architecture &amp; visual breakdown
          </h2>

          <div role="group" aria-label="Filter gallery by category" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {availableFilters.map(f => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f)}
                  style={{
                    minHeight: 38,
                    padding: '6px 16px',
                    borderRadius: 999,
                    fontSize: 13,
                    fontWeight: 600,
                    border: `1px solid ${active ? '#ffffff' : 'rgba(255, 255, 255, 0.24)'}`,
                    background: active ? '#ffffff' : 'rgba(7, 20, 42, 0.5)',
                    color: active ? '#14161a' : '#ffffff',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {visibleGallery.map((img, i) => (
              <motion.figure
                layout
                key={`${img.src}-${img.caption}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className={`air-glass-card ${i === 0 && visibleGallery.length > 1 ? 'md:col-span-2' : ''}`}
                style={{ margin: 0, overflow: 'hidden', borderRadius: 12 }}
              >
                <div
                  style={{
                    aspectRatio: i === 0 && visibleGallery.length > 1 ? '16 / 8' : '16 / 10',
                    background: '#091529',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <figcaption
                  style={{
                    padding: '14px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    fontSize: 14,
                    color: 'rgba(255, 255, 255, 0.9)',
                  }}
                >
                  <span>{img.caption}</span>
                  <span
                    className="air-mono"
                    style={{
                      fontSize: 11,
                      padding: '3px 9px',
                      borderRadius: 6,
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'rgba(255, 255, 255, 0.85)',
                    }}
                  >
                    {img.tag}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Stack + Scoped CTA */}
      <section className="air-container" style={{ paddingBottom: 80 }}>
        <div
          className="air-glass-card"
          style={{
            padding: 'clamp(24px, 4vw, 36px)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div>
            <div
              className="air-mono"
              style={{
                fontSize: 11.5,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'rgba(255, 255, 255, 0.72)',
                marginBottom: 14,
              }}
            >
              Built With
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {project.stack.map(tech => (
                <span
                  key={tech}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 8,
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                    fontSize: 13.5,
                    fontWeight: 500,
                    color: '#ffffff',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <Link href="/#contact" className="air-btn-primary">
            Need a similar system? Scope a build <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* Related projects */}
      {related.length > 0 && (
        <section className="air-container" style={{ paddingBottom: 88 }}>
          <h2
            className="air-tnt"
            style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', color: '#ffffff', marginBottom: 28 }}
          >
            More selected work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map(r => (
              <Link
                key={r.slug}
                href={`/projects/${r.slug}/`}
                className="air-glass-card group"
                style={{
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                <div style={{ aspectRatio: '16 / 10', background: '#091529', overflow: 'hidden' }}>
                  <img
                    src={getProjectCover(r)}
                    alt={`${r.title} cover`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ padding: 20 }}>
                  <span
                    className="air-mono"
                    style={{
                      display: 'block',
                      fontSize: 11,
                      color: 'rgba(255, 255, 255, 0.72)',
                      marginBottom: 6,
                    }}
                  >
                    {r.id} · {r.category}
                  </span>
                  <div
                    className="air-tnt"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      fontSize: 17,
                      color: '#ffffff',
                    }}
                  >
                    <span>{r.title}</span>
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
      </div>
    </AirPageShell>
  );
}
