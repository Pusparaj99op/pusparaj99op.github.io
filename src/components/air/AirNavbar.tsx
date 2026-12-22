'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import GlassSurface from './GlassSurface';
import StaggeredMenu from './StaggeredMenu';
import StarBorder from './StarBorder';
import { useSky } from './SkyContext';
import { SOCIAL_LINKS } from '@/data/social';
import type { SkyMode } from './types';

const NAV_LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Ventures', href: '/ventures/' },
  { label: 'Stack', href: '/#stack' },
  { label: 'Resume', href: '/tree/' },
];

const STAGGERED_MENU_ITEMS = [
  { label: 'Work', ariaLabel: 'Go to selected work', link: '/#work' },
  { label: 'Ventures', ariaLabel: 'Explore ventures', link: '/ventures/' },
  { label: 'Stack', ariaLabel: 'View tech stack', link: '/#stack' },
  { label: 'Resume', ariaLabel: 'View resume and credentials', link: '/tree/' },
  { label: 'Contact', ariaLabel: 'Start a project', link: '/#contact' },
];

const STAGGERED_SOCIAL_ITEMS = [
  { label: 'GitHub', link: SOCIAL_LINKS.github },
  { label: 'X (Twitter)', link: SOCIAL_LINKS.x },
  { label: 'LinkedIn', link: SOCIAL_LINKS.linkedin },
];

const MENU_THEME_BY_SKY: Record<
  SkyMode,
  {
    colors: string[];
    accentColor: string;
    panelBackground: string;
    panelColor: string;
    panelBorder: string;
  }
> = {
  sunrise: {
    colors: ['#21345c', '#b67a84'],
    accentColor: '#fbbf24',
    panelBackground: 'linear-gradient(165deg, rgba(28, 34, 64, 0.96) 0%, rgba(74, 52, 82, 0.96) 100%)',
    panelColor: '#fff7ed',
    panelBorder: 'rgba(255, 226, 208, 0.22)',
  },
  day: {
    colors: ['#0b5ec9', '#48a7f0'],
    accentColor: '#7dd3fc',
    panelBackground: 'linear-gradient(165deg, rgba(8, 52, 120, 0.96) 0%, rgba(16, 94, 178, 0.96) 100%)',
    panelColor: '#ffffff',
    panelBorder: 'rgba(214, 241, 255, 0.24)',
  },
  sunset: {
    colors: ['#482e63', '#e08354'],
    accentColor: '#fb923c',
    panelBackground: 'linear-gradient(165deg, rgba(24, 18, 48, 0.96) 0%, rgba(76, 36, 68, 0.96) 100%)',
    panelColor: '#fff7ed',
    panelBorder: 'rgba(255, 196, 164, 0.22)',
  },
  night: {
    colors: ['#050c1d', '#143a6d'],
    accentColor: '#60a5fa',
    panelBackground: 'linear-gradient(165deg, rgba(4, 12, 28, 0.97) 0%, rgba(12, 32, 68, 0.97) 100%)',
    panelColor: '#f0f7ff',
    panelBorder: 'rgba(148, 197, 255, 0.2)',
  },
};

export default function AirNavbar() {
  const pathname = usePathname();
  const { skyMode } = useSky();
  const menuTheme = MENU_THEME_BY_SKY[skyMode];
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
                aria-controls="staggered-menu-panel"
                onMouseDown={(e) => e.stopPropagation()}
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
              <StarBorder
                as={Link}
                href="/#contact"
                onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, '/#contact')}
                color={menuTheme.accentColor}
                trailColor="#ffffff"
                backgroundColor="#ffffff"
                textColor="#14161a"
                borderColor="rgba(255, 255, 255, 0.25)"
                theme="dark"
                radius={10}
                thickness={1.5}
                duration={3.5}
                glow={0.75}
                hover="lap"
                sparkle
                clickPulse
                style={{
                  minHeight: 38,
                  padding: '0 16px',
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                Start a project
              </StarBorder>
            </div>
          </div>
        </GlassSurface>
      </div>

      {/* StaggeredMenu Slide-out Drawer */}
      <StaggeredMenu
        position="left"
        isFixed
        hideHeader
        isOpen={mobileOpen}
        items={STAGGERED_MENU_ITEMS}
        socialItems={STAGGERED_SOCIAL_ITEMS}
        displaySocials
        displayItemNumbering
        colors={menuTheme.colors}
        accentColor={menuTheme.accentColor}
        panelBackground={menuTheme.panelBackground}
        panelColor={menuTheme.panelColor}
        panelBorder={menuTheme.panelBorder}
        onMenuClose={() => setMobileOpen(false)}
        onItemClick={(e: React.MouseEvent<HTMLAnchorElement>, item: { link: string }) =>
          handleNavClick(e, item.link)
        }
      />
    </header>
  );
}
