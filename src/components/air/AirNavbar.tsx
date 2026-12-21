'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import GlassSurface from './GlassSurface';

const NAV_LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Ventures', href: '/ventures/' },
  { label: 'Stack', href: '/#stack' },
  { label: 'Resume', href: '/tree/' },
];

export default function AirNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/' || pathname === '';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    if (isHome && href.startsWith('/#')) {
      const hash = href.slice(1);
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 70,
        padding: '12px clamp(16px, 3vw, 32px) 0',
        pointerEvents: 'none',
      }}
    >
      <div
        className="air-wide-container"
        style={{
          paddingLeft: 0,
          paddingRight: 0,
          pointerEvents: 'auto',
        }}
      >
        <GlassSurface
          width="100%"
          height={60}
          borderRadius={999}
          distortionScale={-160}
          displace={0.45}
          backgroundOpacity={0.28}
          saturation={1.2}
          style={{ colorScheme: 'dark' }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              gap: 16,
              padding: '0 14px',
            }}
          >
            {/* Left Navigation Links */}
            <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((item) => {
                const isActive =
                  (item.href === '/ventures/' && pathname?.startsWith('/ventures')) ||
                  (item.href === '/tree/' && pathname?.startsWith('/tree'));
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    prefetch={false}
                    onClick={(e) => handleNavClick(e, item.href)}
                    aria-current={isActive ? 'page' : undefined}
                    style={{
                      color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.88)',
                      fontSize: 15,
                      fontWeight: isActive ? 600 : 500,
                      textDecoration: isActive ? 'underline' : 'none',
                      textUnderlineOffset: 6,
                      transition: 'opacity 0.2s ease',
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center">
              <button
                type="button"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                aria-controls="air-mobile-drawer"
                onClick={() => setMobileOpen((prev) => !prev)}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.24)',
                  borderRadius: 8,
                  color: '#ffffff',
                  width: 44,
                  height: 44,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>

            {/* Center Script Wordmark */}
            <Link
              href="/"
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="air-cursive"
              aria-label="Pranay Gajbhiye — Home"
              style={{
                fontSize: 28,
                color: '#ffffff',
                textDecoration: 'none',
                letterSpacing: '-0.02em',
                opacity: scrolled || !isHome ? 1 : 0.9,
                transform: scrolled || !isHome ? 'translateY(0)' : 'translateY(-1px)',
                transition: 'opacity 0.3s ease, transform 0.3s ease',
              }}
            >
              Pranay
            </Link>

            {/* Right Actions */}
            <div className="flex items-center justify-end gap-3">
              <a
                href="https://github.com/Pusparaj99op"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex"
                style={{
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: 15,
                  fontWeight: 500,
                  textDecoration: 'none',
                  padding: '0 8px',
                }}
              >
                GitHub
              </a>
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, '/#contact')}
                className="air-btn-primary"
                style={{ minHeight: 38, padding: '0 16px', fontSize: 14 }}
              >
                Start a project
              </Link>
            </div>
          </div>
        </GlassSurface>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          id="air-mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="md:hidden"
          style={{
            marginTop: 8,
            borderRadius: 16,
            background: 'rgba(7, 20, 42, 0.97)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            padding: '18px 22px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            pointerEvents: 'auto',
          }}
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              style={{
                color: '#ffffff',
                fontSize: 18,
                fontWeight: 500,
                textDecoration: 'none',
                padding: '8px 0',
              }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/Pusparaj99op"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'rgba(255,255,255,0.84)',
              fontSize: 16,
              textDecoration: 'none',
              padding: '8px 0',
            }}
          >
            GitHub ↗
          </a>
        </nav>
      )}
    </header>
  );
}
