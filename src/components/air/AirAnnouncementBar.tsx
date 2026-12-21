'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';

export default function AirAnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Ventures update"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 65,
        background: 'rgba(7, 20, 42, 0.95)',
        borderTop: '1px solid rgba(255, 255, 255, 0.18)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        color: '#ffffff',
        padding: '10px 52px 10px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        fontSize: 13.5,
        fontWeight: 500,
        boxShadow: '0 -8px 28px rgba(5, 16, 36, 0.38)',
      }}
    >
      <span className="truncate" style={{ color: 'rgba(255, 255, 255, 0.92)' }}>
        Operating Zorvain Street &amp; BlackObsidian (AMC) · Nagpur &amp; Dubai
      </span>
      <Link
        href="/ventures/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4,
          color: '#7cc4fa',
          textDecoration: 'underline',
          textUnderlineOffset: 3,
          whiteSpace: 'nowrap',
          fontWeight: 600,
        }}
      >
        Explore ventures <ArrowRight size={14} />
      </Link>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => setDismissed(true)}
        style={{
          position: 'absolute',
          right: 8,
          width: 36,
          height: 36,
          borderRadius: 8,
          background: 'transparent',
          border: 'none',
          color: 'rgba(255, 255, 255, 0.88)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <X size={16} />
      </button>
    </div>
  );
}
