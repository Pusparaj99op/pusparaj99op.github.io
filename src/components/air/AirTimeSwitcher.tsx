'use client';

import { Sunrise, Sun, Sunset, Moon } from 'lucide-react';
import type { SkyMode } from './types';

interface AirTimeSwitcherProps {
  skyMode: SkyMode;
  onChange: (mode: SkyMode) => void;
}

const MODES: { id: SkyMode; label: string; icon: typeof Sun }[] = [
  { id: 'sunrise', label: 'Sunrise', icon: Sunrise },
  { id: 'day', label: 'Day', icon: Sun },
  { id: 'sunset', label: 'Sunset', icon: Sunset },
  { id: 'night', label: 'Night', icon: Moon },
];

export default function AirTimeSwitcher({ skyMode, onChange }: AirTimeSwitcherProps) {
  return (
    <div
      role="tablist"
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
        background: 'rgba(9, 25, 52, 0.56)',
        border: '1px solid rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        boxShadow: '0 8px 28px rgba(6, 18, 42, 0.28)',
      }}
      className="hidden md:flex"
    >
      {MODES.map(({ id, label, icon: Icon }) => {
        const active = skyMode === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={`Switch sky to ${label}`}
            title={label}
            onClick={() => onChange(id)}
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              border: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: active ? '#ffffff' : 'transparent',
              color: active ? '#1b1b1b' : 'rgba(255, 255, 255, 0.78)',
              transition: 'background-color 0.2s ease, color 0.2s ease, transform 0.2s ease',
            }}
          >
            <Icon size={16} strokeWidth={1.8} />
          </button>
        );
      })}
    </div>
  );
}
