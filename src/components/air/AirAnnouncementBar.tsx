'use client';

import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

export default function AirAnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 65,
        background: '#1095ed',
        color: '#ffffff',
        padding: '10px 44px 10px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        fontSize: 13.5,
        fontWeight: 500,
        boxShadow: '0 -6px 24px rgba(5, 24, 58, 0.25)',
      }}
    >
      <span className="truncate">
        Building autonomous derivatives engines at Zorvain Street &amp; BlackObsidian (AMC) · Nagpur &amp; Dubai
      </span>
      <a
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
        }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4,
          color: '#ffffff',
          textDecoration: 'underline',
          textUnderlineOffset: 3,
          whiteSpace: 'nowrap',
          fontWeight: 600,
        }}
      >
        Start a project <ArrowRight size={14} />
      </a>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => setDismissed(true)}
        style={{
          position: 'absolute',
          right: 14,
          background: 'transparent',
          border: 'none',
          color: 'rgba(255, 255, 255, 0.85)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 4,
        }}
      >
        <X size={15} />
      </button>
    </div>
  );
}
