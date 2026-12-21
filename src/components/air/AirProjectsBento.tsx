'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Icons } from '@/components/tree/icons';
import { projects, getProjectCover, type Project } from '@/data/projects';

function ProjectBentoCard({
  project,
  spanClass,
  compact = false,
}: {
  project: Project;
  spanClass: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}/`}
      className={`air-glass-card group ${spanClass}`}
      style={{
        padding: compact ? 24 : 30,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 20,
        textDecoration: 'none',
        color: '#ffffff',
        minHeight: compact ? 240 : 390,
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.72)',
              padding: '4px 10px',
              borderRadius: 999,
              border: '1px solid rgba(255, 255, 255, 0.16)',
            }}
          >
            {project.id} · {project.category}
          </span>
          <ArrowUpRight
            size={18}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            style={{ color: 'rgba(255, 255, 255, 0.75)' }}
          />
        </div>

        <h3
          className="air-tnt"
          style={{
            fontSize: compact ? '1.4rem' : '1.75rem',
            color: '#ffffff',
            margin: '0 0 8px',
          }}
        >
          {project.title}
        </h3>

        <p
          className="air-body"
          style={{
            fontSize: 14.5,
            color: 'rgba(255, 255, 255, 0.7)',
            margin: 0,
            maxWidth: 480,
          }}
        >
          {project.description}
        </p>
      </div>

      {!compact && (
        <div
          style={{
            borderRadius: 10,
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            background: 'rgba(7, 20, 42, 0.55)',
            aspectRatio: '16 / 9',
          }}
        >
          <img
            src={getProjectCover(project)}
            alt={project.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {project.stack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            style={{
              fontSize: 12,
              color: 'rgba(255, 255, 255, 0.75)',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '4px 10px',
              borderRadius: 6,
            }}
          >
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}

export default function AirProjectsBento() {
  const [p1, p2, p3, p4, p5, p6] = projects;

  return (
    <section
      id="work"
      style={{
        position: 'relative',
        padding: '84px 0 96px',
      }}
    >
      <div className="air-container">
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 56px' }}>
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
              at scale.
            </span>
          </h2>
          <p className="air-body" style={{ fontSize: 16.5, color: 'var(--air-text-dim)', margin: 0 }}>
            Six flagship quantitative engines, research systems, and full-stack interfaces — click
            any card to inspect the full case study.
          </p>
        </div>

        {/* Row 1: 60 / 40 asymmetric split (12-col grid -> 7 / 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
          {p1 && <ProjectBentoCard project={p1} spanClass="lg:col-span-7" />}
          {p2 && <ProjectBentoCard project={p2} spanClass="lg:col-span-5" />}
        </div>

        {/* Row 2: 40 / 60 asymmetric split (12-col grid -> 5 / 7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
          {p4 && <ProjectBentoCard project={p4} spanClass="lg:col-span-5" />}
          {p3 && <ProjectBentoCard project={p3} spanClass="lg:col-span-7" />}
        </div>

        {/* Row 3: 3 equal compact cards (CRYPTO, Open Terminal, 65+ Open-Source Repos) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {p5 && <ProjectBentoCard project={p5} spanClass="" compact />}
          {p6 && <ProjectBentoCard project={p6} spanClass="" compact />}

          <a
            href="https://github.com/Pusparaj99op"
            target="_blank"
            rel="noopener noreferrer"
            className="air-glass-card group"
            style={{
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 20,
              textDecoration: 'none',
              color: '#ffffff',
              minHeight: 240,
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: 'rgba(255, 255, 255, 0.1)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icons.github className="h-[18px] w-[18px]" />
                </span>
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: 'rgba(255, 255, 255, 0.75)' }}
                />
              </div>

              <h3 className="air-tnt" style={{ fontSize: '1.4rem', margin: '0 0 8px' }}>
                65+ Open-Source Repos
              </h3>
              <p className="air-body" style={{ fontSize: 14.5, color: 'rgba(255, 255, 255, 0.7)', margin: 0 }}>
                Trading prototypes, options calculators, quantitative notebooks, and web
                experiments published on GitHub.
              </p>
            </div>

            <span style={{ fontSize: 14, fontWeight: 500, color: '#ffffff' }}>
              Explore @Pusparaj99op ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
