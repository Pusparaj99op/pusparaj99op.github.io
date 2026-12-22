'use client';

import Link from 'next/link';
import { Mail, ArrowUpRight } from 'lucide-react';
import { Icons } from '@/components/tree/icons';
import { projects } from '@/data/projects';
import { SOCIAL_LINKS } from '@/data/social';
import type { SkyMode } from './types';
import AirHorizonTransition from './AirHorizonTransition';

interface AirFooterProps {
  skyMode: SkyMode;
}

export default function AirFooter({ skyMode }: AirFooterProps) {
  return (
    <footer style={{ position: 'relative', marginTop: 24 }}>
      <AirHorizonTransition skyMode={skyMode} />

      <div
        className="air-soil-surface"
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#1a120d',
          color: '#f3ede2',
          padding: '56px 0 96px',
        }}
      >
        {/* Real hyper-realistic macro dark-soil, dangling roots & river pebbles photograph */}
        <img
          src="/images/photo/soil-cutaway-texture.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            opacity: 0.78,
            pointerEvents: 'none',
          }}
        />

        {/* Graduated earth readability scrim: exposes crisp dangling roots along the top lip while guaranteeing AAA text contrast */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(24, 17, 12, 0.44) 0%, rgba(18, 12, 9, 0.78) 28%, rgba(12, 8, 6, 0.9) 100%)',
            pointerEvents: 'none',
          }}
        />

        <div className="air-container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '32px 40px',
              paddingBottom: 44,
              borderBottom: '1px solid rgba(243, 237, 226, 0.16)',
            }}
          >
            {/* Column 1: Flagship Work */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: '#c4b39d', marginBottom: 14 }}>
                Selected Work
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {projects.slice(0, 4).map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/projects/${p.slug}/`}
                      prefetch={false}
                      style={{ color: '#f3ede2', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Ventures */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: '#c4b39d', marginBottom: 14 }}>
                Ventures
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <li>
                  <Link
                    href="/ventures/"
                    prefetch={false}
                    style={{ color: '#f3ede2', fontSize: 14.5, textDecoration: 'none', fontWeight: 600 }}
                  >
                    Ventures &amp; AMC Thesis
                  </Link>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.zorvainStreet}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#f3ede2',
                      fontSize: 14.5,
                      textDecoration: 'none',
                      fontWeight: 500,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    Zorvain Street <ArrowUpRight size={14} />
                  </a>
                </li>
                <li style={{ color: '#dfd3c3', fontSize: 14.5, fontWeight: 500 }}>BlackObsidian (AMC)</li>
                <li style={{ color: '#c4b39d', fontSize: 14.5 }}>Devnovate UAE</li>
              </ul>
            </div>

            {/* Column 3: Audience Paths */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: '#c4b39d', marginBottom: 14 }}>
                Audience Paths
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <li>
                  <Link href="/#work" prefetch={false} style={{ color: '#f3ede2', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}>
                    Clients &amp; Builders (/)
                  </Link>
                </li>
                <li>
                  <Link href="/ventures/" prefetch={false} style={{ color: '#f3ede2', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}>
                    Investors &amp; Partners
                  </Link>
                </li>
                <li>
                  <Link href="/tree/" prefetch={false} style={{ color: '#f3ede2', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}>
                    Resumes — All Tracks (/tree)
                  </Link>
                </li>
                <li>
                  <Link href="/tree/quant/" prefetch={false} style={{ color: '#dfd3c3', fontSize: 14, textDecoration: 'none', fontWeight: 400 }}>
                    Quant &amp; AI/ML Resumes
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" prefetch={false} style={{ color: '#f3ede2', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}>
                    Start a Project
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Connect */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: '#c4b39d', marginBottom: 14 }}>
                Connect
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <li>
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#f3ede2', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#f3ede2', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#f3ede2', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}
                  >
                    X (Twitter)
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.email}
                    style={{ color: '#f3ede2', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Utility Row */}
          <div
            style={{
              paddingTop: 28,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
              <span className="air-cursive" style={{ fontSize: 28, color: '#f3ede2' }}>
                Pranay
              </span>
              <span style={{ fontSize: 13.5, color: '#d0c2b0' }}>
                &copy; {new Date().getFullYear()}&nbsp;Pranay Krupakar Gajbhiye &middot; Nagpur, India &amp; Dubai
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{ color: '#f3ede2', display: 'inline-flex', padding: 10 }}
              >
                <Icons.github className="h-[18px] w-[18px]" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{ color: '#f3ede2', display: 'inline-flex', padding: 10 }}
              >
                <Icons.linkedin className="h-[18px] w-[18px]" />
              </a>
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                style={{ color: '#f3ede2', display: 'inline-flex', padding: 10 }}
              >
                <Icons.x className="h-[18px] w-[18px]" />
              </a>
              <a
                href={SOCIAL_LINKS.email}
                aria-label="Email"
                style={{ color: '#f3ede2', display: 'inline-flex', padding: 10 }}
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
