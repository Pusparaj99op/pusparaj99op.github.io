'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Globe, Lock } from 'lucide-react';
import { Icons } from '@/components/tree/icons';
import { projects, getProjectCover, type Project } from '@/data/projects';
import { SOCIAL_LINKS } from '@/data/social';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type FilterKey = 'All' | 'Quant & Trading' | 'Full Stack' | 'AI & CV' | 'FinTech';

const CATEGORY_FILTERS: FilterKey[] = [
  'All',
  'Quant & Trading',
  'Full Stack',
  'AI & CV',
  'FinTech',
];

function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === 'All') return true;
  if (filter === 'Quant & Trading') {
    return project.category === 'Algo Trading' || project.category === 'Quant Finance';
  }
  return project.category === filter;
}

export default function AirProjectsBento() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('All');
  const [activeSlug, setActiveSlug] = useState(projects[0].slug);
  const sectionRef = useRef<HTMLElement>(null);
  const previewCardRef = useRef<HTMLDivElement>(null);

  const visibleProjects = useMemo(
    () => projects.filter((p) => matchesFilter(p, activeFilter)),
    [activeFilter],
  );

  const activeProject = useMemo(
    () => visibleProjects.find((p) => p.slug === activeSlug) ?? visibleProjects[0] ?? projects[0],
    [visibleProjects, activeSlug],
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const rows = gsap.utils.toArray<HTMLElement>('.work-index-row', section);
        gsap.set(rows, { y: 24, autoAlpha: 0 });

        ScrollTrigger.batch(rows, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              stagger: 0.05,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            }),
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const card = previewCardRef.current;
    if (!card) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      card,
      { opacity: 0.45, y: 8 },
      { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform' },
    );
  }, [activeProject.slug]);

  return (
    <section
      ref={sectionRef}
      id="work"
      style={{
        position: 'relative',
        padding: '88px 0 104px',
      }}
    >
      <div className="air-container">
        {/* Section Heading + Category Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 24,
            marginBottom: 44,
          }}
        >
          <div style={{ maxWidth: 660 }}>
            <div
              className="air-mono"
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: '#7cc4fa',
                marginBottom: 12,
              }}
            >
              01–{String(projects.length).padStart(2, '0')} · Selected Systems (Public &amp; Private)
            </div>
            <h2
              className="air-tnt"
              style={{
                fontSize: 'clamp(2.2rem, 4.6vw, 3.4rem)',
                color: '#ffffff',
                margin: '0 0 14px',
              }}
            >
              Selected work engineered{' '}
              <span className="air-cursive" style={{ fontSize: '1.14em' }}>
                at scale
              </span>
            </h2>
            <p className="air-body" style={{ fontSize: 16.5, color: 'var(--air-text-dim)', margin: 0 }}>
              Hover or focus any system to preview its architecture, or open the full technical case
              study. Commercial and proprietary systems are marked as private repositories.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter selected work by domain"
            style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
          >
            {CATEGORY_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setActiveFilter(filter);
                    const nextList = projects.filter((p) => matchesFilter(p, filter));
                    if (nextList[0]) setActiveSlug(nextList[0].slug);
                  }}
                  style={{
                    minHeight: 38,
                    padding: '6px 14px',
                    borderRadius: 999,
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: `1px solid ${isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.24)'}`,
                    background: isSelected ? '#ffffff' : 'rgba(7, 20, 42, 0.52)',
                    color: isSelected ? '#14161a' : '#ffffff',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Index + Sticky Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Numbered Index List */}
          <div className="lg:col-span-6 flex flex-col" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.14)' }}>
            {visibleProjects.map((project) => {
              const isActive = project.slug === activeProject.slug;
              const isPrivate = project.visibility === 'private';
              return (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}/`}
                  prefetch={false}
                  onMouseEnter={() => setActiveSlug(project.slug)}
                  onFocus={() => setActiveSlug(project.slug)}
                  className="work-index-row group"
                  style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    padding: '18px 16px',
                    textDecoration: 'none',
                    color: '#ffffff',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
                    background: isActive ? 'rgba(8, 20, 40, 0.72)' : 'transparent',
                    transition: 'background-color 0.22s ease',
                  }}
                >
                  {/* Active left hairline indicator */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 14,
                      bottom: 14,
                      width: 2,
                      borderRadius: 2,
                      background: isActive ? '#5ba4ff' : 'transparent',
                      transition: 'background-color 0.22s ease',
                    }}
                  />

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, minWidth: 0 }}>
                      <span
                        className="air-mono"
                        style={{
                          fontSize: 12.5,
                          fontWeight: 600,
                          color: isActive ? '#7cc4fa' : 'rgba(255, 255, 255, 0.56)',
                          flexShrink: 0,
                        }}
                      >
                        {project.id}
                      </span>
                      <h3
                        className="air-tnt"
                        style={{
                          fontSize: 'clamp(1.15rem, 1.8vw, 1.42rem)',
                          color: '#ffffff',
                          margin: 0,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {project.title}
                      </h3>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                      {isPrivate && (
                        <span
                          className="air-mono"
                          title="Private GitHub repository"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            fontSize: 10.5,
                            padding: '2px 7px',
                            borderRadius: 999,
                            background: 'rgba(255, 255, 255, 0.08)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            color: 'rgba(255, 255, 255, 0.84)',
                          }}
                        >
                          <Lock size={10} aria-hidden="true" />
                          Private
                        </span>
                      )}
                      <span
                        className="air-mono hidden sm:inline"
                        style={{
                          fontSize: 11.5,
                          color: 'rgba(255, 255, 255, 0.68)',
                        }}
                      >
                        {project.category}
                      </span>
                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.7}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.62)' }}
                      />
                    </div>
                  </div>

                  {/* Mobile inline cover preview */}
                  <div className="lg:hidden" style={{ marginTop: 4 }}>
                    <div
                      style={{
                        borderRadius: 8,
                        overflow: 'hidden',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        aspectRatio: '16 / 9',
                        marginBottom: 10,
                      }}
                    >
                      <img
                        src={getProjectCover(project)}
                        alt={project.title}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </div>
                    <p className="air-body" style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>
                      {project.description}
                    </p>
                  </div>
                </Link>
              );
            })}

            {/* GitHub Archive Row */}
            <a
              href={`${SOCIAL_LINKS.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="work-index-row group"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
                padding: '20px 16px',
                textDecoration: 'none',
                color: '#ffffff',
                borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 6,
                    background: 'rgba(255, 255, 255, 0.1)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icons.github className="h-[15px] w-[15px]" />
                </span>
                <div>
                  <div className="air-tnt" style={{ fontSize: '1.15rem', color: '#ffffff' }}>
                    100+ Repositories (Public &amp; Private)
                  </div>
                  <div style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.72)' }}>
                    Public repos on GitHub · Private commercial &amp; quant repos available for walkthroughs
                  </div>
                </div>
              </div>
              <ArrowUpRight
                size={17}
                strokeWidth={1.7}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: 'rgba(255, 255, 255, 0.75)', flexShrink: 0 }}
              />
            </a>
          </div>

          {/* Right Column: Sticky Hyper-Realistic 16:9 Showcase Panel (Desktop) */}
          <div className="hidden lg:block lg:col-span-6" style={{ position: 'sticky', top: 104 }}>
            <div
              ref={previewCardRef}
              className="air-glass-card"
              style={{
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
              }}
            >
              <Link
                href={`/projects/${activeProject.slug}/`}
                prefetch={false}
                style={{
                  display: 'block',
                  borderRadius: 10,
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  background: '#07142a',
                  aspectRatio: '16 / 9',
                }}
              >
                <img
                  src={getProjectCover(activeProject)}
                  alt={`${activeProject.title} showcase artwork`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </Link>

              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 10,
                    marginBottom: 10,
                  }}
                >
                  <span className="air-mono" style={{ fontSize: 12, color: '#7cc4fa', fontWeight: 600 }}>
                    {activeProject.id} · {activeProject.category} · {activeProject.year}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {activeProject.visibility === 'private' && (
                      <span
                        className="air-mono"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          fontSize: 11,
                          padding: '3px 9px',
                          borderRadius: 999,
                          background: 'rgba(255, 255, 255, 0.1)',
                          border: '1px solid rgba(255, 255, 255, 0.22)',
                          color: '#ffffff',
                        }}
                      >
                        <Lock size={11} aria-hidden="true" />
                        Private Repo
                      </span>
                    )}
                    <span style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.72)' }}>
                      {activeProject.role}
                    </span>
                  </div>
                </div>

                <h3 className="air-tnt" style={{ fontSize: '1.75rem', color: '#ffffff', margin: '0 0 8px' }}>
                  {activeProject.title}
                </h3>

                <p className="air-body" style={{ fontSize: 15, color: 'rgba(255, 255, 255, 0.84)', margin: '0 0 18px' }}>
                  {activeProject.description}
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    paddingTop: 16,
                    borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {activeProject.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="air-mono"
                        style={{
                          fontSize: 11.5,
                          color: 'rgba(255, 255, 255, 0.86)',
                          background: 'rgba(255, 255, 255, 0.08)',
                          border: '1px solid rgba(255, 255, 255, 0.12)',
                          padding: '4px 9px',
                          borderRadius: 6,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {activeProject.live && (
                      <a
                        href={activeProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="air-btn-secondary"
                        style={{ minHeight: 38, padding: '0 14px', fontSize: 13.5 }}
                      >
                        <Globe size={14} aria-hidden="true" /> Live
                      </a>
                    )}
                    <Link
                      href={`/projects/${activeProject.slug}/`}
                      prefetch={false}
                      className="air-btn-primary"
                      style={{ minHeight: 38, padding: '0 16px', fontSize: 13.5 }}
                    >
                      Read case study <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
