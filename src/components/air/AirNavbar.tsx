'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Stack', href: '#stack' },
  { label: 'Journey', href: '#journey' },
  { label: 'Resume /tree', href: '/tree/' },
];

export default function AirNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 140);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 'var(--air-header-height)',
        zIndex: 70,
        background: scrolled ? 'rgba(9, 25, 52, 0.56)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid transparent',
        transition: 'background-color 0.3s ease, border-color 0.3s ease',
      }}
    >
      <div
        className="air-wide-container"
        style={{
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
          gap: 16,
        }}
      >
        {/* Left Navigation Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) =>
            item.href.startsWith('#') ? (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleAnchor(e, item.href)}
                style={{
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: 15,
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'opacity 0.2s ease',
                }}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                style={{
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: 15,
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'opacity 0.2s ease',
                }}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: 8,
              color: '#ffffff',
              width: 38,
              height: 38,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Center Script Wordmark (fades in on scroll like air.inc) */}
        <a
          href="#hero"
          onClick={(e) => handleAnchor(e, '#hero')}
          className="air-cursive"
          style={{
            fontSize: 28,
            color: '#ffffff',
            textDecoration: 'none',
            letterSpacing: '-0.02em',
            opacity: scrolled ? 1 : 0.85,
            transform: scrolled ? 'translateY(0)' : 'translateY(-2px)',
            transition: 'opacity 0.3s ease, transform 0.3s ease',
          }}
        >
          Pranay
        </a>

        {/* Right Actions */}
        <div className="flex items-center justify-end gap-3">
          <a
            href="https://github.com/Pusparaj99op"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex"
            style={{
              color: 'rgba(255, 255, 255, 0.88)',
              fontSize: 15,
              fontWeight: 500,
              textDecoration: 'none',
              padding: '0 8px',
            }}
          >
            GitHub
          </a>
          <Link href="/tree/" className="air-btn-secondary hidden lg:inline-flex" style={{ height: 38 }}>
            View /tree
          </Link>
          <a
            href="#contact"
            onClick={(e) => handleAnchor(e, '#contact')}
            className="air-btn-primary"
            style={{ height: 36, padding: '0 14px', fontSize: 14 }}
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className="md:hidden"
          style={{
            background: 'rgba(9, 25, 52, 0.96)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
            padding: '20px 24px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {NAV_LINKS.map((item) =>
            item.href.startsWith('#') ? (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleAnchor(e, item.href)}
                style={{ color: '#ffffff', fontSize: 18, fontWeight: 500, textDecoration: 'none' }}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{ color: '#ffffff', fontSize: 18, fontWeight: 500, textDecoration: 'none' }}
              >
                {item.label}
              </Link>
            ),
          )}
          <a
            href="https://github.com/Pusparaj99op"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(255,255,255,0.75)', fontSize: 16, textDecoration: 'none' }}
          >
            GitHub ↗
          </a>
        </div>
      )}
    </header>
  );
}
