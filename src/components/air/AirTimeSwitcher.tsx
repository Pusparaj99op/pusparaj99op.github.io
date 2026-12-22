'use client';

import { Sunrise, Sun, Sunset, Moon } from 'lucide-react';
import type { SkyMode } from './types';

interface AirTimeSwitcherProps {
  skyMode: SkyMode;
  onChange: (mode: SkyMode, pointerY?: number) => void;
}

const MODES: { id: SkyMode; label: string; icon: typeof Sun }[] = [
  { id: 'sunrise', label: 'Sunrise', icon: Sunrise },
  { id: 'day', label: 'Day', icon: Sun },
  { id: 'sunset', label: 'Sunset', icon: Sunset },
  { id: 'night', label: 'Night', icon: Moon },
];

export default function AirTimeSwitcher({ skyMode, onChange }: AirTimeSwitcherProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      const next = MODES[(idx + 1) % MODES.length];
      onChange(next.id);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = MODES[(idx - 1 + MODES.length) % MODES.length];
      onChange(prev.id);
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Atmosphere time of day"
      style={{
        position: 'fixed',
        right: 'clamp(12px, 1.8vw, 24px)',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 60,
        flexDirection: 'column',
        gap: 4,
        padding: 4,
        borderRadius: 12,
        background: 'rgba(7, 20, 42, 0.72)',
        border: '1px solid rgba(255, 255, 255, 0.24)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        boxShadow: '0 8px 28px rgba(6, 18, 42, 0.32)',
      }}
      className="air-time-switcher"
    >
      {MODES.map(({ id, label, icon: Icon }, idx) => {
        const active = skyMode === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`Switch sky to ${label}`}
            title={`Sky: ${label}`}
            tabIndex={active ? 0 : -1}
            onClick={(e) => {
              const pointerY =
                typeof window !== 'undefined' && window.innerHeight > 0 && e.clientY > 0
                  ? e.clientY / window.innerHeight
                  : 0.5;
              onChange(id, pointerY);
            }}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              border: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: active ? '#ffffff' : 'transparent',
              color: active ? '#14161a' : 'rgba(255, 255, 255, 0.86)',
              transition: 'background-color 0.2s ease, color 0.2s ease, transform 0.2s ease',
            }}
          >
            <Icon size={16} strokeWidth={1.85} />
          </button>
        );
      })}
    </div>
  );
}
