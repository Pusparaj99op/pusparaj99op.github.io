'use client';

import { useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';

const EMAIL = 'pranaygajbhiyeofficial@gmail.com';

export default function AirContactForm() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Algorithmic Trading System');
  const [message, setMessage] = useState('');

  const handleCopy = () => {
    navigator.clipboard?.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const mailtoSubject = encodeURIComponent(`[Inquiry] ${topic} — ${name || 'New Brief'}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 3500);
    }, 450);
  };

  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        padding: '96px 0 120px',
      }}
    >
      <div className="air-container">
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 44px' }}>
          <h2
            className="air-tnt"
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
              color: '#ffffff',
              margin: '0 0 14px',
            }}
          >
            Scope your next{' '}
            <br />
            systematic{' '}
            <span className="air-cursive" style={{ fontSize: '1.14em' }}>
              edge.
            </span>
          </h2>
          <p className="air-body" style={{ fontSize: 16, color: 'var(--air-text-dim)', margin: 0 }}>
            Nagpur, India · Meydan Freezone, Dubai · Typically responds within 24 hours.
          </p>
        </div>

        {/* High-Contrast Solid White Floating Brief Card */}
        <div
          className="air-light-surface"
          style={{
            maxWidth: 740,
            margin: '0 auto',
            borderRadius: 12,
            background: '#ffffff',
            color: '#14161a',
            padding: 'clamp(28px, 5vw, 56px)',
            boxShadow: '0 28px 80px rgba(6, 18, 42, 0.34)',
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="air-name"
                  style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 6, color: '#14161a' }}
                >
                  Your name
                </label>
                <input
                  id="air-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="air-input"
                />
              </div>

              <div>
                <label
                  htmlFor="air-email"
                  style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 6, color: '#14161a' }}
                >
                  Email address
                </label>
                <input
                  id="air-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aarav@fund.com"
                  className="air-input"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="air-topic"
                style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 6, color: '#14161a' }}
              >
                Engagement type
              </label>
              <select
                id="air-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="air-input"
              >
                <option value="Algorithmic Trading System">Algorithmic Trading System</option>
                <option value="Full-Stack Web Product">Full-Stack Web Product</option>
                <option value="Quant Research / Advisory">Quant Research / Advisory</option>
                <option value="Venture / AMC Partnership">Venture / AMC Partnership</option>
                <option value="Engineering Role / Recruiting">Engineering Role / Recruiting</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="air-message"
                style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 6, color: '#14161a' }}
              >
                Project brief
              </label>
              <textarea
                id="air-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share the system architecture, market, timeline, or problem you want to solve..."
                className="air-input"
                style={{ resize: 'vertical' }}
              />
            </div>

            <button
              type="submit"
              style={{
                marginTop: 6,
                width: '100%',
                minHeight: 48,
                borderRadius: 8,
                border: 'none',
                background: '#14161a',
                color: '#ffffff',
                fontSize: 15,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                transition: 'opacity 0.2s ease',
              }}
            >
              <Send size={15} aria-hidden="true" />
              {status === 'sent'
                ? 'Opening email client...'
                : status === 'sending'
                  ? 'Preparing brief...'
                  : 'Send project brief'}
            </button>

            <div aria-live="polite" className="sr-only">
              {status === 'sent' ? 'Email client opened with your project brief.' : ''}
              {copied ? 'Email address copied to clipboard.' : ''}
            </div>
          </form>

          {/* Direct Email Copy Row */}
          <div
            style={{
              marginTop: 24,
              paddingTop: 20,
              borderTop: '1px solid rgba(20, 22, 26, 0.12)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              fontSize: 13.5,
              color: '#4a505c',
            }}
          >
            <span>
              Prefer direct email?{' '}
              <a
                href={`mailto:${EMAIL}`}
                style={{ color: '#0a4ca8', fontWeight: 600, textDecoration: 'underline' }}
              >
                {EMAIL}
              </a>
            </span>

            <button
              type="button"
              onClick={handleCopy}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                minHeight: 38,
                padding: '6px 14px',
                borderRadius: 6,
                border: '1px solid rgba(20, 22, 26, 0.18)',
                background: '#f4f6f9',
                color: '#14161a',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {copied ? <Check size={14} color="#0a4ca8" /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
