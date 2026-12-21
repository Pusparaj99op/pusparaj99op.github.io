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
      setTimeout(() => setCopied(false), 2200);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const mailtoSubject = encodeURIComponent(`[Portfolio] ${topic} — ${name || 'New Inquiry'}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 3000);
    }, 500);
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
        <div style={{ textAlign: 'center', maxWidth: 660, margin: '0 auto 44px' }}>
          <h2
            className="air-tnt"
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
              color: '#ffffff',
              margin: '0 0 14px',
            }}
          >
            Give your next idea
            <br />
            space to{' '}
            <span className="air-cursive" style={{ fontSize: '1.14em' }}>
              breathe.
            </span>
          </h2>
          <p className="air-body" style={{ fontSize: 16, color: 'var(--air-text-dim)', margin: 0 }}>
            Nagpur, India · Meydan Freezone, Dubai · Usually responds within 24 hours.
          </p>
        </div>

        {/* High-Contrast Solid White Floating Form Card (signature air.inc #Book a Demo card) */}
        <div
          style={{
            maxWidth: 740,
            margin: '0 auto',
            borderRadius: 12,
            background: '#ffffff',
            color: '#1b1b1b',
            padding: 'clamp(28px, 5vw, 56px)',
            boxShadow: '0 28px 80px rgba(6, 18, 42, 0.34)',
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="air-name"
                  style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}
                >
                  Your name
                </label>
                <input
                  id="air-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="air-input"
                />
              </div>

              <div>
                <label
                  htmlFor="air-email"
                  style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}
                >
                  Email address
                </label>
                <input
                  id="air-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="air-input"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="air-topic"
                style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}
              >
                What are we building?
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
                <option value="Venture / Partnership">Venture / Partnership</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="air-message"
                style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}
              >
                Project brief
              </label>
              <textarea
                id="air-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the system, timeline, or problem you want to solve..."
                className="air-input"
                style={{ resize: 'vertical' }}
              />
            </div>

            <button
              type="submit"
              style={{
                marginTop: 6,
                width: '100%',
                height: 48,
                borderRadius: 8,
                border: 'none',
                background: '#1b1b1b',
                color: '#ffffff',
                fontSize: 15,
                fontWeight: 500,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                transition: 'opacity 0.2s ease',
              }}
            >
              <Send size={15} />
              {status === 'sent'
                ? 'Opening email client...'
                : status === 'sending'
                  ? 'Preparing message...'
                  : 'Send message'}
            </button>
          </form>

          {/* Direct Email Copy Row */}
          <div
            style={{
              marginTop: 24,
              paddingTop: 20,
              borderTop: '1px solid rgba(27, 27, 27, 0.08)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              fontSize: 13.5,
              color: 'rgba(27, 27, 27, 0.65)',
            }}
          >
            <span>
              Prefer direct email?{' '}
              <a
                href={`mailto:${EMAIL}`}
                style={{ color: '#1b1b1b', fontWeight: 500, textDecoration: 'underline' }}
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
                padding: '6px 12px',
                borderRadius: 6,
                border: '1px solid rgba(27, 27, 27, 0.14)',
                background: '#f5f5f5',
                color: '#1b1b1b',
                fontSize: 12.5,
                fontWeight: 500,
              }}
            >
              {copied ? <Check size={14} color="#1095ed" /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
