'use client';

import Link from 'next/link';
import { Mail, ArrowUpRight } from 'lucide-react';
import { Icons } from '@/components/tree/icons';
import { projects } from '@/data/projects';

export default function AirFooter() {
  return (
    <footer style={{ position: 'relative', marginTop: 40 }}>
      {/* Atmospheric Horizon Runway Transition */}
      <div
        aria-hidden="true"
        style={{
          height: 180,
          background:
            'linear-gradient(180deg, transparent 0%, rgba(18, 42, 74, 0.25) 45%, rgba(255, 255, 255, 0.96) 100%)',
        }}
      />

      {/* Crisp Solid White Multi-Column Footer (mirrors air.inc solid #ffffff footer) */}
      <div
        style={{
          background: '#ffffff',
          color: '#1b1b1b',
          padding: '56px 0 88px',
        }}
      >
        <div className="air-container">
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-10"
            style={{ paddingBottom: 48, borderBottom: '1px solid rgba(27, 27, 27, 0.1)' }}
          >
            {/* Column 1: Flagship Work */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'rgba(27,27,27,0.5)', marginBottom: 14 }}>
                Selected Work
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {projects.slice(0, 4).map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/projects/${p.slug}/`}
                      style={{ color: '#1b1b1b', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Ventures */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'rgba(27,27,27,0.5)', marginBottom: 14 }}>
                Ventures
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <li>
                  <a
                    href="https://zorvainsteet-com.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#1b1b1b',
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
                <li style={{ color: '#1b1b1b', fontSize: 14.5, fontWeight: 500 }}>BlackObsidian (AMC)</li>
                <li style={{ color: 'rgba(27,27,27,0.72)', fontSize: 14.5 }}>Devnovate UAE</li>
              </ul>
            </div>

            {/* Column 3: Navigation */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'rgba(27,27,27,0.5)', marginBottom: 14 }}>
                Navigation
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <li>
                  <a href="#work" style={{ color: '#1b1b1b', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}>
                    Work Bento
                  </a>
                </li>
                <li>
                  <a href="#journey" style={{ color: '#1b1b1b', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}>
                    Journey
                  </a>
                </li>
                <li>
                  <Link href="/tree/" style={{ color: '#1b1b1b', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}>
                    Resume (/tree)
                  </Link>
                </li>
                <li>
                  <a href="#contact" style={{ color: '#1b1b1b', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}>
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Connect */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'rgba(27,27,27,0.5)', marginBottom: 14 }}>
                Connect
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <li>
                  <a
                    href="https://github.com/Pusparaj99op"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#1b1b1b', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/pranaygajbhiye/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#1b1b1b', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/pranaygajbhiye"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#1b1b1b', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}
                  >
                    X (Twitter)
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:pranaygajbhiyeofficial@gmail.com"
                    style={{ color: '#1b1b1b', fontSize: 14.5, textDecoration: 'none', fontWeight: 500 }}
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
              <span className="air-cursive" style={{ fontSize: 28, color: '#000000' }}>
                Pranay
              </span>
              <span style={{ fontSize: 13, color: 'rgba(27, 27, 27, 0.56)' }}>
                &copy; {new Date().getFullYear()}&nbsp;Pranay Krupakar Gajbhiye &middot; Nagpur, India &amp; Dubai
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <a
                href="https://github.com/Pusparaj99op"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{ color: '#1b1b1b', display: 'inline-flex', padding: 6 }}
              >
                <Icons.github className="h-[18px] w-[18px]" />
              </a>
              <a
                href="https://www.linkedin.com/in/pranaygajbhiye/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{ color: '#1b1b1b', display: 'inline-flex', padding: 6 }}
              >
                <Icons.linkedin className="h-[18px] w-[18px]" />
              </a>
              <a
                href="mailto:pranaygajbhiyeofficial@gmail.com"
                aria-label="Email"
                style={{ color: '#1b1b1b', display: 'inline-flex', padding: 6 }}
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
